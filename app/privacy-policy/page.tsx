import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Notice Draft | Inova Diagnostics",
  description:
    "Draft privacy notice for the Inova Diagnostics website. Details requiring confirmation by the business and legal reviewer are marked as TODO.",
  path: "/privacy-policy",
  noIndex: true,
});

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#f6f8f7] px-5 py-10 text-[#10233d] sm:px-8 sm:py-14 lg:px-12">
      <article className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Privacy notice", path: "/privacy-policy" }]} />
        <p className="text-xs font-semibold uppercase tracking-[.14em] text-amber-800">Draft · not approved for publication</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight">Privacy notice</h1>
        <p className="mt-3 text-sm text-[#667085]">Last updated: 14 December 2026 · Business and legal review: TODO</p>
        <p className="mt-6 text-sm leading-7 text-[#475467]">
          This draft describes the website functions present in the current code. It is not a legal compliance statement. Inova Diagnostics should review and complete the TODO items below before treating this as its final privacy notice.
        </p>

        <div className="mt-7 space-y-7 text-sm leading-7 text-[#475467]">
          <section>
            <h2 className="text-xl font-semibold text-[#172d36]">Information entered in the appointment enquiry</h2>
            <p className="mt-2">The appointment enquiry currently runs in the visitor’s browser. It collects a first name, last name, enquiry type, email address, and optional phone number to prepare an email draft addressed to info@inovadiagnosticsng.com. The website does not transmit that draft when the form is submitted; the visitor must open their email application, review the draft, and send it. If sent, the information will be handled by the visitor’s email provider and Inova’s email service.</p>
            <p className="mt-2">Do not include test results, diagnoses, identity documents, or other sensitive health details in an enquiry unless Inova has confirmed a suitable secure channel. The appointment flow is not a secure patient-record system.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-[#172d36]">Analytics and technical data</h2>
            <p className="mt-2">Google Analytics 4 is loaded only when the deployment has a valid NEXT_PUBLIC_GA4_ID value. When enabled, the website records call-link clicks, WhatsApp-link clicks, and appointment form submissions as event types; it does not add the form field values to those events. Google may process technical information under its own terms. The use of cookies, retention settings, consent controls, and the analytics account configuration must be reviewed before enabling analytics.</p>
            <p className="mt-2">TODO: confirm whether server, CDN, security, or hosting logs collect IP addresses or other technical data, who can access those logs, and how long they are retained. Hosting-provider details were not supplied.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-[#172d36]">CheckLab demonstration</h2>
            <p className="mt-2">The CheckLab screen currently contains fictional demonstration records. It is not connected to a live patient account or records system. Do not enter or rely on real personal or health information in that demonstration screen.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-[#172d36]">TODO items for the business and legal reviewer</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Confirm the legal entity acting as data controller and its registered contact details.</li>
              <li>Document the lawful basis and purposes for any personal information handled after an email enquiry is sent.</li>
              <li>Identify email, analytics, hosting, map, and messaging providers; confirm their processing locations and any international transfers.</li>
              <li>Set and publish retention periods, access controls, security contacts, and a process for privacy requests or complaints.</li>
              <li>Confirm cookie and analytics consent requirements and configure analytics only after approval.</li>
              <li>Have Nigerian privacy counsel review this text against the actual operational practices and applicable law.</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-[#172d36]">Contact</h2>
            <p className="mt-2">For questions about this draft, contact Inova Diagnostics at <a className="font-semibold underline underline-offset-2" href="mailto:info@inovadiagnosticsng.com">info@inovadiagnosticsng.com</a>. The final privacy contact and escalation process remain TODO until approved.</p>
          </section>
        </div>
      </article>
    </main>
  );
}
