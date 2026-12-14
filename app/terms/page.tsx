import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Website Terms Draft | Inova Diagnostics",
  description:
    "Draft website terms for Inova Diagnostics. Legal entity, governing law and other approval details remain marked TODO for review.",
  path: "/terms",
  noIndex: true,
});

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#f6f8f7] px-5 py-10 text-[#10233d] sm:px-8 sm:py-14 lg:px-12">
      <article className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Website terms", path: "/terms" }]} />
        <p className="text-xs font-semibold uppercase tracking-[.14em] text-amber-800">Draft · legal review required</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight">Website terms</h1>
        <p className="mt-3 text-sm text-[#667085]">Last updated: 14 December 2026 · Legal reviewer: TODO</p>
        <p className="mt-6 text-sm leading-7 text-[#475467]">These draft terms describe the intended use of the Inova Diagnostics website. They have not been approved by the business or legal counsel and should not be treated as final terms until the TODO items below have been completed.</p>

        <div className="mt-7 space-y-7 text-sm leading-7 text-[#475467]">
          <section>
            <h2 className="text-xl font-semibold text-[#172d36]">Website information</h2>
            <p className="mt-2">The website provides contact information and general information for visitors. It is not a substitute for medical advice, diagnosis, or treatment from a qualified healthcare professional. Do not delay urgent care or change treatment based on content on this website. Ask your clinician to explain a test request and any result in the context of your health.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-[#172d36]">Availability and appointment enquiries</h2>
            <p className="mt-2">The tests/services list, prices, preparation instructions and turnaround times have not been supplied for this website. A page or article mentioning a test is not confirmation that Inova Diagnostics offers it. Contact the laboratory to confirm availability and current details before travelling.</p>
            <p className="mt-2">The appointment form prepares an email draft in the visitor’s browser. Submitting the form does not send an enquiry or reserve a time. The visitor must review and send the draft. A visit is not an appointment until it has been confirmed with Inova Diagnostics.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-[#172d36]">External services and demonstration content</h2>
            <p className="mt-2">Map directions, WhatsApp, and email links open services provided by third parties and are subject to their terms. The CheckLab screen contains fictional demonstration data and is not a live patient account. Do not enter real personal or health information into that screen.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-[#172d36]">TODO items for approval</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Confirm the contracting legal entity, official registered address, and governing law.</li>
              <li>Have counsel review any limitation, liability, intellectual-property, and dispute-resolution language.</li>
              <li>Confirm how service terms, booking confirmations, cancellations, payments, and refunds operate before describing them here.</li>
              <li>Confirm whether third-party service links need additional notices.</li>
              <li>Approve the final effective date and the process for notifying visitors about changes.</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-[#172d36]">Contact</h2>
            <p className="mt-2">For website questions, email <a className="font-semibold underline underline-offset-2" href="mailto:info@inovadiagnosticsng.com">info@inovadiagnosticsng.com</a> or call 0903 526 1055. These contact details do not replace the missing legal identity and notice details listed above.</p>
          </section>
        </div>
      </article>
    </main>
  );
}
