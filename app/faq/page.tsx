import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { faqContent } from "@/lib/faq-content";
import { createPageMetadata } from "@/lib/seo/metadata";
import { generateFaqJsonLd } from "@/lib/seo/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Laboratory FAQs in Garki, Abuja | Inova Diagnostics",
  description:
    "Read answers about Inova Diagnostics' Garki II address, 24-hour opening, test availability, pricing, preparation and appointments. Call or WhatsApp for help.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-[#f6f8f7] px-5 py-10 text-[#10233d] sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-4xl">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "FAQs", path: "/faq" }]} />
        <p className="text-xs font-semibold uppercase tracking-[.14em] text-[#16836e]">Patient information</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Laboratory FAQs for Garki II, Abuja</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[#667085]">
          These answers use the information supplied for Inova Diagnostics. The current test catalogue, prices, result times and home collection arrangements still need direct confirmation.
        </p>
        <JsonLd data={generateFaqJsonLd([...faqContent])} />
        <div className="mt-9 divide-y divide-[#dfe7e3] rounded-2xl bg-white px-5 shadow-sm sm:px-8">
          {faqContent.map(({ question, answer }) => (
            <details key={question} className="group py-5">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-[#172d36] marker:hidden">
                {question}<span aria-hidden="true" className="text-xl text-[#147aa8] group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-3xl pb-2 pr-8 text-sm leading-7 text-[#667085]">{answer}</p>
            </details>
          ))}
        </div>
        <section className="mt-10 rounded-2xl bg-[#071b35] p-6 text-white sm:p-8" aria-labelledby="faq-visit-heading">
          <h2 id="faq-visit-heading" className="text-2xl font-semibold">Plan your visit</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-white/80">
            Before travelling, note the name of the requested test and ask whether it is available, what the current price is, whether preparation is needed and when the result is expected. If a clinician gave you a request, use its exact test name when you enquire. Do not change medicines or delay urgent care based on a website article; ask your clinician for advice suited to your situation.
          </p>
          <a href="tel:+2349035261055" className="mt-5 inline-flex min-h-12 items-center rounded-lg bg-[#c4dd72] px-5 text-sm font-semibold text-[#142b36]">Call 0903 526 1055</a>
        </section>
      </div>
    </main>
  );
}
