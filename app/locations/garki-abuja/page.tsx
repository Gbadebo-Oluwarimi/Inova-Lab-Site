import type { Metadata } from "next";
import Link from "next/link";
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
  title: "Inova Diagnostics Location in Garki II, Abuja",
  description:
    "Find Inova Diagnostics opposite FIRS on Port Harcourt Crescent, Garki II, Abuja. View map and hours, then call or WhatsApp to confirm your test before visiting.",
  path: "/locations/garki-abuja",
});

export default function GarkiLocationPage() {
  const mapUrl = `https://maps.google.com/maps?q=${businessCoordinates.latitude},${businessCoordinates.longitude}&z=15&output=embed`;

  return (
    <main className="min-h-screen bg-[#f6f8f7] px-5 py-10 text-[#10233d] sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Location", path: "/locations/garki-abuja" }]} />
        <p className="text-xs font-semibold uppercase tracking-[.14em] text-[#16836e]">One confirmed address</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Inova Diagnostics in Garki II, Abuja</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[#667085]">
          Inova Diagnostics is located at No 29 Port Harcourt Crescent, Off Gimbiya Street, Opposite FIRS, Garki II Abuja. The map below uses the coordinates supplied for this location. Call or WhatsApp before setting out to confirm the investigation you need and any instructions for your visit.
        </p>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <div className="min-h-[330px] overflow-hidden rounded-2xl border border-[#dfe7e3] bg-[#eaf0ff] shadow-sm sm:min-h-[420px]">
            <iframe title="Map to Inova Diagnostics in Garki II, Abuja" src={mapUrl} className="h-full min-h-[330px] w-full border-0 sm:min-h-[420px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8" aria-labelledby="location-details-heading">
            <h2 id="location-details-heading" className="text-2xl font-semibold">Address and contact</h2>
            <address className="mt-4 not-italic text-sm leading-7 text-[#344054]">{businessAddressText}</address>
            <p className="mt-4 text-sm"><strong>Hours:</strong> {businessHoursText}</p>
            <div className="mt-5 flex flex-col gap-2">
              <a className="inline-flex min-h-12 items-center font-semibold text-[#147aa8] underline underline-offset-2" href={`tel:${businessPhone}`}>{businessPhoneDisplay} · Call</a>
              <a className="inline-flex min-h-12 items-center font-semibold text-[#147aa8] underline underline-offset-2" href={businessWhatsAppUrl} target="_blank" rel="noreferrer">{businessPhoneDisplay} · WhatsApp</a>
              <a className="inline-flex min-h-12 items-center font-semibold text-[#147aa8] underline underline-offset-2" href={`mailto:${businessEmail}`}>{businessEmail}</a>
            </div>
            <a href={businessMapsUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-12 items-center rounded-lg bg-[#071b35] px-5 text-sm font-semibold text-white hover:bg-[#123653]">Open directions in Maps</a>
          </section>
        </div>

        <div className="mt-12 grid gap-8 border-t border-[#dfe7e3] pt-9 md:grid-cols-2">
          <section>
            <h2 className="text-2xl font-semibold">Before you travel</h2>
            <p className="mt-3 text-sm leading-7 text-[#667085]">
              The business information provided for this website confirms one address in Garki II, Abuja. It does not confirm other branches or laboratory coverage in Apo, Maitama, or other parts of Abuja. If you are travelling from another area, use the map link to plan a route and contact the laboratory if you need to confirm that this is the right location for your request.
            </p>
            <p className="mt-3 text-sm leading-7 text-[#667085]">
              The opening hours supplied are 24 hours every day. Opening hours do not confirm that every test, sample type, or collection service is available at all times. Before travelling at night or arranging a visit for a particular investigation, call or message Inova to check current service availability and whether any advance arrangement is needed.
            </p>
            <p className="mt-3 text-sm leading-7 text-[#667085]">
              If a clinician requested the test, keep the request available and use the exact test name when you contact the laboratory. Ask for the current price, any preparation instructions, and the estimated result turnaround for that specific investigation. These details were not provided for publication and can differ between tests, so this page does not estimate or guarantee them.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">How to confirm a visit</h2>
            <p className="mt-3 text-sm leading-7 text-[#667085]">
              Call 0903 526 1055 or use WhatsApp on the same number. Tell the person responding which investigation you are asking about, whether you have a clinician’s request, and when you hope to visit. You can also email info@inovadiagnosticsng.com. Please avoid sending sensitive medical information over channels you do not consider appropriate; share only what is needed to ask about availability.
            </p>
            <p className="mt-3 text-sm leading-7 text-[#667085]">
              The website appointment enquiry prepares an email draft on your device. It does not send the form automatically: review the draft and choose Send in your email application if you want to submit it. A request is not a confirmed appointment until the details have been confirmed with the laboratory.
            </p>
            <p className="mt-3 text-sm leading-7 text-[#667085]">
              The current test list, prices, credentials, and service areas beyond this address remain to be confirmed by Inova. This location page is about the verified Garki II address; it is not a claim that a particular medical test or home sample collection service is available.
            </p>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 border-t border-[#dfe7e3] pt-7">
          <Link href="/appointment" className="inline-flex min-h-12 items-center rounded-lg bg-[#071b35] px-5 text-sm font-semibold text-white hover:bg-[#123653]">Ask about a test</Link>
          <Link href="/contact" className="inline-flex min-h-12 items-center rounded-lg border border-[#b8c4d6] px-5 text-sm font-semibold text-[#172e5b] hover:bg-white">Contact details</Link>
        </div>
        <p className="mt-8 border-t border-[#dfe7e3] pt-5 text-sm leading-6 text-[#667085]">
          Medical information on this website is general and does not replace advice from your clinician. Confirm preparation and service availability directly with the laboratory.
        </p>
      </div>
    </main>
  );
}
