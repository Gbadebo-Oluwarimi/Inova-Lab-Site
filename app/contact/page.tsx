import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { createPageMetadata } from "@/lib/seo/metadata";
import {
  businessAddressText,
  businessEmail,
  businessHoursText,
  businessMapsUrl,
  businessPhone,
  businessPhoneDisplay,
  businessWhatsAppUrl,
  businessCoordinates,
} from "@/lib/seo/config";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Inova Diagnostics in Garki, Abuja",
  description:
    "Visit Inova Diagnostics at Port Harcourt Crescent, Garki II, Abuja. Call or WhatsApp 0903 526 1055 to confirm a test, price, preparation and visit details.",
  path: "/contact",
});

export default function ContactPage() {
  const mapUrl = `https://maps.google.com/maps?q=${businessCoordinates.latitude},${businessCoordinates.longitude}&z=15&output=embed`;

  return (
    <main className="min-h-screen bg-[#f6f8f7] px-5 py-10 text-[#10233d] sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
          <section>
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-[#16836e]">Contact Inova Diagnostics</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Contact our laboratory in Garki II, Abuja</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#667085]">
              Call or WhatsApp before travelling to confirm the investigation you need, its current price, preparation instructions and expected result time.
            </p>
            <dl className="mt-8 space-y-5 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#667085]">Address</dt>
                <dd className="mt-1 text-sm leading-6">{businessAddressText}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#667085]">Phone and WhatsApp</dt>
                <dd className="mt-2 flex flex-col gap-2 sm:flex-row sm:gap-4">
                  <a className="inline-flex min-h-12 items-center font-semibold text-[#147aa8] underline underline-offset-2" href={`tel:${businessPhone}`}>{businessPhoneDisplay} · Call</a>
                  <a className="inline-flex min-h-12 items-center font-semibold text-[#147aa8] underline underline-offset-2" href={businessWhatsAppUrl} target="_blank" rel="noreferrer">{businessPhoneDisplay} · WhatsApp</a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#667085]">Email</dt>
                <dd className="mt-1"><a className="inline-flex min-h-12 items-center font-semibold text-[#147aa8] underline underline-offset-2" href={`mailto:${businessEmail}`}>{businessEmail}</a></dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#667085]">Opening hours</dt>
                <dd className="mt-1 text-sm">{businessHoursText}</dd>
              </div>
            </dl>
            <a href={businessMapsUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-12 items-center rounded-lg bg-[#071b35] px-5 text-sm font-semibold text-white hover:bg-[#123653]">Open directions in Google Maps</a>
          </section>

          <section id="location" aria-labelledby="map-heading" className="min-h-[360px] overflow-hidden rounded-2xl border border-[#dfe7e3] bg-[#eaf0ff] shadow-sm sm:min-h-[480px]">
            <h2 id="map-heading" className="sr-only">Map to Inova Diagnostics in Garki II, Abuja</h2>
            <iframe
              title="Google Map showing Inova Diagnostics in Garki II, Abuja"
              src={mapUrl}
              className="h-full min-h-[360px] w-full border-0 sm:min-h-[480px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </section>
        </div>
        <p className="mt-10 border-t border-[#dfe7e3] pt-6 text-sm leading-6 text-[#667085]">
          Medical information on this website is general and is not a substitute for a clinician’s advice. Test availability, current prices, preparation instructions and turnaround times should be confirmed directly with Inova Diagnostics.
        </p>
      </div>
    </main>
  );
}
