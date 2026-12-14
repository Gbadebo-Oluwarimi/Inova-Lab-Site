import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { SvgActionButton } from "@/components/svg-action-button";
import {
  businessAddressText,
  businessEmail,
  businessHoursText,
  businessPhoneDisplay,
  businessWhatsAppUrl,
} from "@/lib/seo/config";

const mapQuery = encodeURIComponent("9.03931152070714,7.501784199999999");

export function LocationSection() {
  return (
    <section
      aria-labelledby="location-heading"
      className="relative isolate overflow-hidden bg-[#eaf0ff] py-14 sm:py-18 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[32px] border-white/40 sm:h-96 sm:w-96"
      />
      <div className="relative mx-auto grid max-w-[1440px] gap-5 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-7 lg:px-12">
        <div className="relative min-h-[300px] overflow-hidden rounded-2xl border border-white/80 bg-[#d8e2f4] shadow-[0_20px_55px_rgba(29,52,92,0.12)] sm:min-h-[380px] lg:min-h-[430px]">
          <iframe
            title="Map to Inova Diagnostics in Garki II, Abuja"
            src={`https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`}
            className="absolute inset-0 h-full w-full border-0 grayscale-[0.15]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
            target="_blank"
            rel="noreferrer"
            className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2.5 text-[11px] font-semibold text-[#172e5b] shadow-md transition-colors hover:bg-[#f5f7ff] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#536ba2]"
          >
            Open in Maps <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="relative flex min-h-[330px] flex-col justify-center overflow-hidden rounded-2xl bg-[#10234b] p-6 text-white shadow-[0_20px_55px_rgba(29,52,92,0.14)] sm:p-9 lg:min-h-[430px] lg:p-11">
          <div aria-hidden="true" className="absolute -right-14 -top-14 h-40 w-40 rounded-full border-[20px] border-[#cbd3ff]/10" />
          <div className="relative">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[2px] text-[#cbd3ff]">
              FIND INOVA
            </p>
            <h2
              id="location-heading"
              className="max-w-[440px] text-[30px] font-semibold leading-[1.08] tracking-[-0.04em] sm:text-[38px]"
            >
              Visit Inova Diagnostics in Garki II, Abuja.
            </h2>
            <p className="mt-5 flex items-start gap-2.5 text-[12px] leading-[1.75] text-white/75 sm:text-[13px]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#cbd3ff]" aria-hidden="true" />
              <span>{businessAddressText}</span>
            </p>
            <p className="mt-3 max-w-[370px] text-[12px] leading-[1.75] text-white/65 sm:text-[13px]">
              <span className="block">Call or WhatsApp us for directions, service information, or help planning your visit.</span>
            </p>
            <a
              href={`mailto:${businessEmail}`}
              className="mt-5 inline-flex items-center gap-2 text-[12px] font-medium text-[#dce4ff] underline decoration-[#8297d0] underline-offset-4 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {businessEmail}
            </a>
            <a href="tel:+2349035261055" className="flex min-h-10 items-center gap-2 text-[12px] font-medium text-[#dce4ff] hover:text-white">
              <Phone className="h-4 w-4" aria-hidden="true" />{businessPhoneDisplay} (Calls)
            </a>
            <a href={businessWhatsAppUrl} target="_blank" rel="noreferrer" className=" flex min-h-10 items-center gap-2 text-[12px] font-medium text-[#dce4ff] hover:text-white">
              <Phone className="h-4 w-4" aria-hidden="true" />{businessPhoneDisplay} (WhatsApp)
            </a>
            <p className="min-h-10 flex items-start gap-2 text-[12px] leading-[1.7] text-white/75">
              <Clock3 className=" font-bold h-4 w-4 shrink-0 text-[#cbd3ff]" aria-hidden="true" />
              <span>{businessHoursText}</span>
            </p>
            <div className="mt-7">
              <SvgActionButton
                href="/appointment"
                label="Book an Appointment"
                ariaLabel="Book an appointment"
                className="max-w-[240px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
