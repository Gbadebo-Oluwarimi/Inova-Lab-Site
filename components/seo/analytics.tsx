"use client";

import Script from "next/script";
import { useEffect } from "react";

const measurementId = process.env.NEXT_PUBLIC_GA4_ID?.trim();
const validMeasurementId = measurementId && /^G-[A-Z0-9]+$/i.test(measurementId)
  ? measurementId
  : undefined;

declare global {
  interface Window {
    gtag?: (...arguments_: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function Analytics() {
  useEffect(() => {
    if (!validMeasurementId) return;

    const track = (eventName: string, linkType: string) => {
      window.gtag?.("event", eventName, { link_type: linkType });
    };
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const href = link.href.toLowerCase();
      if (href.startsWith("tel:")) track("contact_click", "call");
      if (href.startsWith("https://wa.me/")) track("contact_click", "whatsapp");
    };
    const handleSubmit = (event: SubmitEvent) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      track("form_submission", form.dataset.analyticsForm || "website_form");
    };

    document.addEventListener("click", handleClick);
    document.addEventListener("submit", handleSubmit);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("submit", handleSubmit);
    };
  }, []);

  if (!validMeasurementId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${validMeasurementId}`}
        strategy="afterInteractive"
      />
      <Script id="inova-ga4" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} window.gtag = gtag; gtag('js', new Date()); gtag('config', '${validMeasurementId}', { anonymize_ip: true });`}
      </Script>
    </>
  );
}
