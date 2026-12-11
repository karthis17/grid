const ALERT_EMAIL = "info@luciddream.co.in";
const LEADS_TAB = "Website Leads";

function doPost(event) {
  const fields = event && event.parameter;
  if (!fields) {
    return leadResponse({ ok: false, code: "INVALID_REQUEST", error: "Send the contact fields in a form-encoded POST request." });
  }
  const { submissionId, name, email, phone, message, website } = fields;
  const invalidFields = [];
  if (!/^[0-9a-f-]{36}$/i.test(submissionId || "")) invalidFields.push("submissionId");
  if (!name || !name.trim() || name.length > 120) invalidFields.push("name");
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) invalidFields.push("email");
  if ((phone || "").length > 40) invalidFields.push("phone");
  if (!message || !message.trim() || message.length > 1500) invalidFields.push("message");
  if (website || invalidFields.length) {
    return leadResponse({ ok: false, code: "INVALID_FIELDS", error: "Check the submitted contact fields.", fields: invalidFields });
  }

  const spreadsheetId = PropertiesService.getScriptProperties().getProperty("CONTACT_SPREADSHEET_ID");
  if (!spreadsheetId || !spreadsheetId.trim()) {
    return leadResponse({
      ok: false,
      code: "SHEET_NOT_CONFIGURED",
      error: "Set the CONTACT_SPREADSHEET_ID script property to the destination spreadsheet ID.",
    });
  }

  const lock = LockService.getScriptLock();
  let sheet;
  let row;
  try {
    if (!lock.tryLock(10000)) {
      return leadResponse({ ok: false, code: "BUSY", error: "The contact form is busy. Please retry." });
    }
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId.trim());
    sheet = spreadsheet.getSheetByName(LEADS_TAB) || spreadsheet.insertSheet(LEADS_TAB);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Received", "Name", "Email", "Phone", "Message", "Submission ID", "Alert"]);
    }
    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      const existing = sheet.getRange(2, 6, lastRow - 1, 1)
        .createTextFinder(submissionId).matchEntireCell(true).findNext();
      if (existing) {
        const alert = sheet.getRange(existing.getRow(), 7).getDisplayValue().toLowerCase();
        return leadResponse({ ok: true, alert: alert || "unknown" });
      }
    }
    // Store visitor input as literal text, including international phone numbers.
    const details = [name, email, phone || "", message].map(value => value ? "'" + value : "");
    sheet.appendRow([new Date(), ...details, submissionId, "Pending"]);
    row = lastRow + 1;
    SpreadsheetApp.flush();
  } catch (error) {
    console.error("Could not save website lead", error);
    return leadResponse({
      ok: false,
      code: "SHEET_WRITE_FAILED",
      error: "Could not save the lead. Check the spreadsheet ID and the deploying account’s edit access, then see Apps Script Executions for details.",
    });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }

  let alertStatus = "Sent";
  try {
    MailApp.sendEmail({
      to: ALERT_EMAIL,
      replyTo: email,
      subject: "New lead from Lucid Dream",
      body: ["Name: " + name, "Email: " + email, "Phone: " + (phone || ""), "", message].join("\n"),
    });
  } catch (error) {
    alertStatus = "Failed";
    console.error("Could not send website lead alert", error);
  }
  try {
    sheet.getRange(row, 7).setValue(alertStatus);
  } catch (error) {
    console.error("Could not update website lead alert status", error);
  }
  return leadResponse({
    ok: true,
    alert: alertStatus.toLowerCase(),
    ...(alertStatus === "Failed" && {
      warning: "The lead was saved, but the email alert failed. See Apps Script Executions for details.",
    }),
  });
}

function leadResponse(result) {
  return ContentService.createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}
