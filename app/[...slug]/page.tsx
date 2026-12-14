import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, FlaskConical } from "lucide-react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AppointmentWizard } from "@/components/appointment-wizard";
import { createPageMetadata } from "@/lib/seo/metadata";

type InformationPage = {
  title: string;
  h1: string;
  description: string;
  details: string[];
  noIndex?: boolean;
};

const known: Record<string, InformationPage> = {
  services: {
    title: "Laboratory Services in Abuja | Inova Diagnostics",
    h1: "Laboratory services in Abuja",
    description:
      "Explore laboratory service enquiries, then contact Inova Diagnostics in Garki II to confirm test availability, current pricing, preparation and expected turnaround.",
    details: [
      "Ask the team whether the investigation you need is currently available.",
      "Request preparation and sample collection instructions for your specific test.",
      "Confirm the current price and expected result time before visiting.",
      "Speak with your clinician if you are unsure which investigation is appropriate.",
    ],
    noIndex: true,
  },
  "services/laboratory-testing": {
    title: "Laboratory Testing in Abuja | Inova Diagnostics",
    h1: "Laboratory testing enquiries in Abuja",
    description:
      "Ask Inova Diagnostics in Garki II whether a requested laboratory test is available. Confirm the current price, preparation instructions and expected result time before travelling.",
    details: [
      "Contact Inova to check whether the test you need is currently available.",
      "Ask your clinician and the laboratory for test-specific preparation instructions.",
      "Confirm the current price and expected result time when you enquire.",
    ],
    noIndex: true,
  },
  "services/diagnostics": {
    title: "Diagnostic Services in Abuja | Inova Diagnostics",
    h1: "Diagnostic service enquiries in Abuja",
    description:
      "Contact Inova Diagnostics at its Garki II, Abuja address to confirm whether a particular diagnostic investigation is available and ask about price and preparation.",
    details: [
      "Share the name of the investigation and confirm whether it is available.",
      "Ask your clinician which investigation is appropriate for your situation.",
      "Confirm preparation, current price and expected timing before travelling.",
    ],
    noIndex: true,
  },
  "services/health-screening": {
    title: "Health Screening Enquiries in Abuja | Inova Diagnostics",
    h1: "Health screening enquiries in Abuja",
    description:
      "Ask Inova Diagnostics which screening investigations are currently available in Garki II, Abuja. Confirm the price, preparation and result timing before booking.",
    details: [
      "Discuss suitable screening choices with a qualified healthcare professional.",
      "Contact Inova to confirm which screening investigations are currently available.",
      "Request test-specific preparation, pricing and turnaround information.",
    ],
    noIndex: true,
  },
  "services/full-blood-count": {
    title: "Full Blood Count Test in Abuja | Inova Diagnostics",
    h1: "Full blood count test enquiry in Abuja",
    description:
      "Ask Inova Diagnostics in Garki II whether a full blood count is currently available. Confirm the current price, preparation instructions and expected result time before visiting.",
    details: [
      "Ask Inova whether a full blood count is currently available.",
      "Follow the instructions from the clinician who requested your test.",
      "Confirm the current price, preparation and expected result time before visiting.",
    ],
    noIndex: true,
  },
  "services/malaria-test": {
    title: "Malaria Test Enquiry in Abuja | Inova Diagnostics",
    h1: "Malaria test enquiry in Abuja",
    description:
      "Contact Inova Diagnostics in Garki II to confirm malaria test availability, current pricing, sample preparation and result timing. A clinician can advise on testing and care.",
    details: [
      "Contact Inova to confirm whether malaria testing is currently available.",
      "A qualified healthcare professional can advise on symptoms, testing and care.",
      "Ask the laboratory about current pricing, preparation and result timing.",
    ],
    noIndex: true,
  },
  "services/hormonal-tests": {
    title: "Hormone Test Enquiry in Abuja | Inova Diagnostics",
    h1: "Hormone test enquiry in Abuja",
    description:
      "Ask Inova Diagnostics in Garki II whether the hormone investigation requested by your clinician is available, and confirm any preparation and current price.",
    details: [
      "Ask Inova whether the hormone investigation requested by your clinician is available.",
      "Check with your clinician about the right timing and any preparation needed.",
      "Confirm current pricing and expected turnaround before visiting.",
    ],
    noIndex: true,
  },
  "services/urinalysis": {
    title: "Urinalysis Enquiry in Abuja | Inova Diagnostics",
    h1: "Urinalysis enquiry in Abuja",
    description:
      "Contact Inova Diagnostics in Garki II to confirm urinalysis availability and request the laboratory's current sample collection, preparation, price and result instructions.",
    details: [
      "Contact Inova to confirm urinalysis availability.",
      "Ask which sample container and collection instructions apply to your test.",
      "Request the current price and expected result turnaround.",
    ],
    noIndex: true,
  },
  "services/home-collection": {
    title: "Home Sample Collection Enquiry | Inova Diagnostics",
    h1: "Home sample collection enquiry in Abuja",
    description:
      "Ask Inova Diagnostics whether home sample collection is available for your location and requested test. Confirm service coverage, any fees, preparation and timing before making plans.",
    details: [
      "Contact Inova to ask whether home sample collection is available.",
      "Confirm service areas, booking lead time and any fees before making plans.",
      "Check that your requested test is available and ask about preparation.",
    ],
    noIndex: true,
  },
  about: {
    title: "About Inova Diagnostics | Abuja Laboratory",
    h1: "About Inova Diagnostics in Abuja",
    description:
      "Inova Diagnostics is located in Garki II, Abuja. The company story, team biographies, professional qualifications and accreditation details are pending confirmation.",
    details: [
      "Company story and years of operation: TODO — supply approved details.",
      "Team names and qualifications: TODO — provide verified biographies.",
      "Accreditations and licences: TODO — confirm details or state none.",
    ],
    noIndex: true,
  },
  "about/quality": {
    title: "Quality Information | Inova Diagnostics Abuja",
    h1: "Quality and accreditation information",
    description:
      "Inova Diagnostics' accreditation and licence information has not yet been supplied for publication. Contact the laboratory directly for current quality credentials.",
    details: [
      "Accreditations and licences: TODO — confirm current status.",
      "Quality policy: TODO — provide the approved public statement.",
      "This page does not claim certification or regulatory approval.",
    ],
    noIndex: true,
  },
  "about/our-team": {
    title: "Our Team | Inova Diagnostics Abuja",
    h1: "Meet the Inova Diagnostics team",
    description:
      "Verified staff names, roles, registrations and qualifications have not been supplied. Contact Inova Diagnostics in Garki II for official team information.",
    details: [
      "Staff names and approved biographies: TODO — provide verified information.",
      "Professional registrations and qualifications: TODO — confirm before publication.",
      "No staff or reviewer names are invented on this page.",
    ],
    noIndex: true,
  },
  "about/our-laboratory": {
    title: "Our Laboratory in Abuja | Inova Diagnostics",
    h1: "Inova Diagnostics in Garki II, Abuja",
    description:
      "Visit Inova Diagnostics at No 29 Port Harcourt Crescent, Off Gimbiya Street, Opposite FIRS, Garki II Abuja. Ask about the current test list before travelling.",
    details: [
      "Address: No 29 Port Harcourt Crescent, Off Gimbiya Street, Opposite FIRS, Garki II Abuja.",
      "Hours supplied: open 24 hours, every day.",
      "Test availability, prices and turnaround times must be confirmed directly.",
    ],
    noIndex: true,
  },
  appointment: {
    title: "Book a Laboratory Appointment in Abuja | Inova",
    h1: "Request a laboratory appointment in Abuja",
    description:
      "Ask Inova about an appointment in Garki II, Abuja. Confirm test availability, price, preparation and result timing before travelling to the laboratory.",
    details: [
      "Tell us the name of the investigation you need or have been asked to take.",
      "Confirm availability, price, preparation, and timing before visiting.",
      "For the appointment enquiry, the website prepares an email draft for you to review and send.",
    ],
  },
  "patient-care": {
    title: "Patient Information in Garki, Abuja | Inova Diagnostics",
    h1: "Patient information for Garki II, Abuja",
    description:
      "Find Inova Diagnostics in Garki II, Abuja. Call or WhatsApp 0903 526 1055 and confirm a test's availability, price, preparation and timing before visiting.",
    details: [
      "Use the address and map on the Contact page to plan your visit.",
      "Ask for current, test-specific preparation instructions.",
      "A qualified healthcare professional should explain medical results and decisions.",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(known).map((path) => ({ slug: path.split("/") }));
}

function getPage(path: string) {
  const page = known[path];
  if (!page) notFound();
  return page;
}

export default async function InformationPage({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const path = slug.join("/");
  const page = getPage(path);
  const isServicePage = path === "services" || path.startsWith("services/");
  const directory = path === "services" || path === "about";
  const prefix = `${path}/`;
  const directoryItems = directory
    ? Object.entries(known).filter(([key]) => key.startsWith(prefix) && !key.slice(prefix.length).includes("/"))
    : [];
  const relatedItems = directoryItems.length > 0
    ? directoryItems
    : isServicePage
      ? Object.entries(known).filter(([key]) => key.startsWith("services/") && key !== path).slice(0, 3)
      : [];

  return (
    <main className="min-h-screen bg-[#f6f8f7] text-[#10233d]">
      <section className="relative isolate overflow-hidden bg-[#071b35] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,#071b35_0%,#0b2b43_57%,#16463f_100%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-9 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.02fr_.98fr] lg:gap-14 lg:px-12 lg:py-20">
          <div>
            <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: page.h1, path: `/${path}` }]} className="text-white/70 [&_[aria-current=page]]:text-white" />
            <p className="mt-8 text-xs font-semibold uppercase tracking-[.16em] text-[#b8d86a]">{isServicePage ? "Services · Inova Diagnostics" : "Inova Diagnostics"}</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[56px]">{page.h1}</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">{page.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/appointment" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#c4dd72] px-5 text-sm font-semibold text-[#142b36] transition-colors hover:bg-[#d3e890]">
                {isServicePage ? "Ask about this service" : "Make an enquiry"} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/30 px-5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10">Contact Inova</Link>
            </div>
          </div>
          <div className="relative min-h-65 overflow-hidden rounded-lg bg-[#173b50] sm:min-h-90 lg:min-h-102.5">
            <Image src="/images/medical-team.avif" alt="Illustrative image of healthcare professionals" fill priority sizes="(max-width: 1024px) 100vw, 48vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-[#071b35]/75 via-transparent to-transparent" />
            <p className="absolute inset-x-5 bottom-5 text-sm font-semibold text-white sm:inset-x-7 sm:bottom-7 sm:text-base">{isServicePage ? "Service enquiries · Garki II, Abuja" : "Inova Diagnostics · Garki II, Abuja"}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,.65fr)] lg:gap-16 lg:px-12 lg:py-20">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[.14em] text-[#16836e]">{isServicePage ? "Service information" : path.startsWith("about/") ? "About Inova" : "Patient information"}</p>
          <h2 className="mt-3 text-2xl font-semibold text-[#152b36] sm:text-3xl">{isServicePage ? "Plan your next step" : directory ? "Information to confirm before you visit" : "What to know before your visit"}</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {page.details.map((detail) => (
              <li key={detail} className="flex items-start gap-3 border-l-2 border-[#b8d86a] bg-white p-4 text-sm leading-6 text-[#344054] sm:p-5">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#16836e]" aria-hidden="true" />{detail}
              </li>
            ))}
          </ul>
          {path === "appointment" ? (
            <div className="mt-10 rounded-2xl bg-white p-5 shadow-sm sm:p-8">
              <AppointmentWizard />
            </div>
          ) : null}
          {relatedItems.length > 0 ? (
            <div className="mt-12 border-t border-[#dfe7e3] pt-8">
              <h2 className="text-xl font-semibold text-[#152b36]">{isServicePage ? path === "services" ? "Explore service enquiries" : "Related service enquiries" : "Related information"}</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {relatedItems.map(([key, item]) => (
                  <Link key={key} href={`/${key}`} className="group flex min-h-[148px] flex-col justify-between rounded-xl border border-[#e1e8e5] bg-white p-5 text-[#344054] shadow-[0_3px_18px_rgba(16,42,67,0.035)] transition-all hover:-translate-y-0.5 hover:border-[#bdd8cc] hover:shadow-[0_12px_30px_rgba(16,42,67,0.08)]">
                    <span>
                      <span className="text-[10px] font-semibold uppercase tracking-[.12em] text-[#16836e]">{isServicePage ? "Service enquiry" : "Inova information"}</span>
                      <span className="mt-2 block text-[15px] font-semibold leading-snug text-[#152b36]">{item.h1}</span>
                      <span className="mt-2 block text-[12px] leading-5 text-[#667085] line-clamp-2">{item.description}</span>
                    </span>
                    <span className="mt-4 inline-flex items-center gap-2 text-[12px] font-semibold text-[#176f5e]">
                      {isServicePage ? "Learn more" : "View information"}
                      <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
              {isServicePage && path !== "services" ? (
                <Link href="/services" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#176f5e] transition-colors hover:text-[#105541]">
                  Browse all services <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          ) : null}
          <p className="mt-10 border-t border-[#dfe7e3] pt-6 text-sm leading-6 text-[#667085]">
            Medical information on this website is general and does not replace advice from your clinician. Confirm test preparation and availability with the laboratory before visiting.
          </p>
        </div>

        <aside className="h-fit border-t-2 border-[#b8d86a] bg-white p-6 sm:p-7 lg:sticky lg:top-8">
          <FlaskConical className="h-7 w-7 text-[#147aa8]" aria-hidden="true" />
          <h2 className="mt-5 text-xl font-semibold text-[#152b36]">{isServicePage ? "Ask about a test" : "Ask Inova Diagnostics"}</h2>
          <p className="mt-3 text-sm leading-6 text-[#667085]">Confirm the investigation, current price, preparation requirements and expected turnaround before travelling.</p>
          <Link href="/appointment" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-md bg-[#071b35] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#123653]">Make an enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link href="/checklab" className="mt-4 flex min-h-12 items-center justify-between border-t border-[#e4e9e6] pt-4 text-sm font-semibold text-[#176f5e] hover:text-[#105541]">Open CheckLab <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </aside>
      </section>
    </main>
  );
}

export async function generateMetadata({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const path = slug.join("/");
  const page = getPage(path);
  return createPageMetadata({
    title: page.title,
    description: page.description,
    path: `/${path}`,
    noIndex: page.noIndex,
  });
}
