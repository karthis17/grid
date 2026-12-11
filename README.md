This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Contact form and Google Sheets

1. Open the private destination spreadsheet and choose **Extensions → Apps Script**. Copy in `scripts/contact-leads.gs`.
2. Under **Project Settings → Script properties**, set `CONTACT_SPREADSHEET_ID` to the ID between `/d/` and the next slash in the spreadsheet URL.
3. Deploy as a **Web app**, executing as the deploying account with **Anyone** access, and authorize Sheets and Mail. Keep the spreadsheet private. The script creates a **Website Leads** tab and emails `info@luciddream.co.in`.
4. The contact page defaults to the configured Lucid Dream deployment. To replace it, set `NEXT_PUBLIC_CONTACT_SCRIPT_URL` to the new URL ending in `/exec` in the website's build environment, then rebuild and deploy.
5. Submit a test from the deployed contact page. Check the confirmation, the new row, the **Alert** column, and the arrival of the email.

After changing the Apps Script code, use **Deploy → Manage deployments → Edit → New version** to update the existing `/exec` URL. In **Script properties**, the property name is `CONTACT_SPREADSHEET_ID` and its value is the actual spreadsheet ID.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
