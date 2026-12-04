export type GtagCommand = "config" | "event" | "js" | "set" | "consent";

export type GtagEventParams = Record<
  string,
  string | number | boolean | undefined
>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (
      command: GtagCommand,
      targetOrEventName: string | Date,
      params?: GtagEventParams
    ) => void;
  }
}

/**
 * Sends a custom Google Analytics 4 (gtag.js) event from client interactions.
 */
export function trackEvent(eventName: string, params?: GtagEventParams): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  if (params) {
    window.gtag("event", eventName, params);
    return;
  }

  window.gtag("event", eventName);
}
