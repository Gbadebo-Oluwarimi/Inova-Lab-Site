import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/metadata";
import {
  businessAddressText,
  businessEmail,
  businessHoursText,
  businessPhone,
  businessPhoneDisplay,
  businessWhatsAppUrl,
} from "@/lib/seo/config";
import HealthDashboard from "./checklab-demo";

export const metadata: Metadata = createPageMetadata({
  title: "CheckLab Patient Portal | Inova Diagnostics",
  description:
    "CheckLab portal interface demonstration. Contact Inova Diagnostics for help accessing the intended patient results service.",
  path: "/checklab",
  noIndex: true,
});

export default function CheckLabPage() {
  return (
    <>
      <HealthDashboard />
      <footer className="border-t border-slate-200 bg-white px-5 py-7 text-sm text-slate-700 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold">Inova Diagnostics</p>
            <p className="mt-1 max-w-2xl">{businessAddressText}</p>
            <p className="mt-1">{businessHoursText} · {businessEmail}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a className="inline-flex min-h-12 items-center underline underline-offset-2" href={`tel:${businessPhone}`}>{businessPhoneDisplay} · Call</a>
            <a className="inline-flex min-h-12 items-center underline underline-offset-2" href={businessWhatsAppUrl} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
      </footer>
    </>
  );
}
