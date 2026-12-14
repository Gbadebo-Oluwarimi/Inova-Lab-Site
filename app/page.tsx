import { HomeHero } from "@/components/home-hero";
import { BusinessSolutions } from "@/components/business-solutions";
import { InsuranceLogoCarousel } from "@/components/insurance-logo-carousel";
import ImpactSection from "@/components/impact-section";
import InteractiveGallery from "@/components/interactive-gallery";
import { FaqSection } from "@/components/faq-section";
import { LocationSection } from "@/components/location-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { Mail, MapPin, Phone } from "lucide-react";
import { createPageMetadata } from "@/lib/seo/metadata";
import {
  businessAddressText,
  businessEmail,
  businessPhone,
  businessPhoneDisplay,
} from "@/lib/seo/config";

export const metadata = createPageMetadata({
  title: "Medical Laboratory in Garki, Abuja | Inova Diagnostics",
  description:
    "Find Inova Diagnostics at No 29 Port Harcourt Crescent, Garki II, Abuja. Call or WhatsApp to confirm test availability, preparation and current pricing.",
  path: "/",
  keywords: ["medical laboratory in Garki Abuja", "diagnostic centre Abuja", "Inova Diagnostics Nigeria"],
});

export default function Home() {
  return (
    <>
      <div className="relative z-[60] border-b border-white/10 bg-[#07152e] text-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-center gap-x-2 gap-y-1 px-3 py-2 text-[9px] sm:h-10 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-2 sm:px-8 sm:py-0 sm:text-[11px] lg:px-12">
          <a
            href={`mailto:${businessEmail}`}
            className="col-start-1 row-start-1 flex min-w-0 items-center gap-1.5 whitespace-nowrap transition-colors hover:text-[#daddff] sm:gap-2.5"
          >
            <Mail className="h-3 w-3 shrink-0 text-[#cbd3ff] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            {businessEmail}
          </a>
          <a href={`tel:${businessPhone}`} className="col-start-2 row-start-1 flex min-h-8 items-center justify-end gap-1 whitespace-nowrap text-[8px] font-semibold text-[#dce4ff] sm:col-start-2 sm:justify-center sm:text-[10px]">
            <Phone className="h-3 w-3" aria-hidden="true" />{businessPhoneDisplay} (Calls)
          </a>
          <span className="col-span-2 row-start-2 flex items-center justify-center gap-1.5 whitespace-nowrap text-[8px] text-white/75 sm:col-span-1 sm:col-start-3 sm:row-start-1 sm:justify-self-end sm:gap-2 sm:text-[11px]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#cbd3ff]" aria-hidden="true" />
            <span className="sm:hidden">Garki II Abuja</span>
            <span className="hidden sm:inline">{businessAddressText}</span>
          </span>
        </div>
      </div>

      <main>
        <HomeHero />
        <InsuranceLogoCarousel />
        <BusinessSolutions />
        <ImpactSection />
        <InteractiveGallery />
        <FaqSection />
        <TestimonialsSection />
        <LocationSection />
      </main>
    </>
  );
}
