"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, ChevronDown, Mail } from "lucide-react";
import Link from "next/link";
import { businessEmail } from "@/lib/seo/config";

const services = [
  "Laboratory investigation (availability to confirm)",
  "Ask about a specific test and price",
  "General appointment enquiry",
  "I’m not sure yet",
];

export function AppointmentWizard() {
  const [emailHref, setEmailHref] = useState<string | null>(null);

  const prepareEmailRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("firstName") ?? "").trim();
    const lastName = String(formData.get("lastName") ?? "").trim();
    const service = String(formData.get("service") ?? "");
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const additionalDetails = String(formData.get("additionalDetails") ?? "").trim();
    const body = [
      "APPOINTMENT / ENQUIRY REQUEST",
      "============================",
      "",
      "CONTACT DETAILS",
      `Name: ${firstName} ${lastName}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      "",
      "REQUEST DETAILS",
      `Enquiry type: ${service}`,
      "",
      "ADDITIONAL INFORMATION",
      additionalDetails || "None provided",
    ].join("\n");

    setEmailHref(
      `mailto:${businessEmail}?subject=${encodeURIComponent(`Appointment enquiry: ${service}`)}&body=${encodeURIComponent(body)}`,
    );
  };

  if (emailHref) {
    return (
      <div className="flex min-h-[360px] flex-col justify-center py-8 md:min-h-[500px]">
        <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#eef2ff] text-[#14274e]">
          <Check className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="text-[27px] font-semibold tracking-[-0.04em] text-[#111827] sm:text-[34px]">Your enquiry is ready.</h3>
        <p className="mt-3 max-w-[440px] text-[14px] leading-relaxed text-[#667085]">
          Your request is only sent after you open the email draft and choose to send it. Inova can then confirm availability and next steps.
        </p>
        <a href={emailHref} className="mt-7 inline-flex min-h-12 w-fit items-center gap-8 rounded-lg bg-[#111827] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[#26354f] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14274e]">
          Open email draft <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <button type="button" onClick={() => setEmailHref(null)} className="mt-4 w-fit text-[11px] text-[#667085] underline underline-offset-4">Edit enquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={prepareEmailRequest} data-analytics-form="appointment_enquiry" className="flex flex-1 flex-col">
      <div>
        <h3 className="text-[23px] font-semibold tracking-[-0.04em] text-[#111827] sm:text-[27px] md:text-[30px]">How can we help you?</h3>
        <p className="mt-2 text-[13px] leading-relaxed text-[#667085] sm:text-[14px]">Tell us a little about yourself and the appointment you need.</p>

        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 sm:mt-7 sm:gap-x-5 sm:gap-y-5">
          <label className="block text-[13px] font-semibold text-[#303b4d] sm:text-sm">First name
            <input name="firstName" autoComplete="given-name" required placeholder="Your first name" className="mt-2 h-[52px] w-full rounded-lg border border-[#d5dbe5] bg-[#fbfcfe] px-3.5 text-sm font-normal text-[#111827] outline-none transition-colors placeholder:text-[#9aa2af] focus:border-[#14274e] focus:bg-white focus:ring-4 focus:ring-[#14274e]/[0.08]" />
          </label>
          <label className="block text-[13px] font-semibold text-[#303b4d] sm:text-sm">Last name
            <input name="lastName" autoComplete="family-name" required placeholder="Your last name" className="mt-2 h-[52px] w-full rounded-lg border border-[#d5dbe5] bg-[#fbfcfe] px-3.5 text-sm font-normal text-[#111827] outline-none transition-colors placeholder:text-[#9aa2af] focus:border-[#14274e] focus:bg-white focus:ring-4 focus:ring-[#14274e]/[0.08]" />
          </label>
          <label className="col-span-2 block text-[13px] font-semibold text-[#303b4d] sm:text-sm">Enquiry type
            <span className="relative mt-1.5 flex items-center">
              <select name="service" required defaultValue="" className="h-[52px] w-full appearance-none rounded-lg border border-[#d5dbe5] bg-[#fbfcfe] px-3.5 pr-10 text-sm font-normal text-[#111827] outline-none transition-colors focus:border-[#14274e] focus:bg-white focus:ring-4 focus:ring-[#14274e]/[0.08]">
                <option value="" disabled>Select an enquiry type</option>
                {services.map((service) => <option key={service} value={service}>{service}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-[#687386]" aria-hidden="true" />
            </span>
          </label>
          <label className="col-span-2 block text-[13px] font-semibold text-[#303b4d] sm:text-sm">Email address
            <span className="relative mt-1.5 flex items-center">
              <Mail className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#687386]" aria-hidden="true" />
              <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" className="h-[52px] w-full rounded-lg border border-[#d5dbe5] bg-[#fbfcfe] pl-10 pr-3.5 text-sm font-normal text-[#111827] outline-none transition-colors placeholder:text-[#9aa2af] focus:border-[#14274e] focus:bg-white focus:ring-4 focus:ring-[#14274e]/[0.08]" />
            </span>
          </label>
          <label className="col-span-2 block text-[13px] font-semibold text-[#303b4d] sm:text-sm">Phone number <span className="font-normal text-[#8a93a1]">(optional)</span>
            <input name="phone" type="tel" autoComplete="tel" placeholder="+234" className="mt-2 h-[52px] w-full rounded-lg border border-[#d5dbe5] bg-[#fbfcfe] px-3.5 text-sm font-normal text-[#111827] outline-none transition-colors placeholder:text-[#9aa2af] focus:border-[#14274e] focus:bg-white focus:ring-4 focus:ring-[#14274e]/[0.08]" />
          </label>
          <label className="col-span-2 block text-[13px] font-semibold text-[#303b4d] sm:text-sm">Additional information <span className="font-normal text-[#8a93a1]">(optional)</span>
            <textarea name="additionalDetails" rows={4} maxLength={2000} placeholder="Share any details that will help us respond to your enquiry." className="mt-2 w-full resize-y rounded-lg border border-[#d5dbe5] bg-[#fbfcfe] px-3.5 py-3 text-sm font-normal text-[#111827] outline-none transition-colors placeholder:text-[#9aa2af] focus:border-[#14274e] focus:bg-white focus:ring-4 focus:ring-[#14274e]/[0.08]" />
          </label>
        </div>

        <label className="mt-5 flex cursor-pointer items-start gap-2.5 text-[13px] leading-relaxed text-[#667085]">
          <input name="consent" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#14274e]" />
          <span>I agree to be contacted by Inova about this appointment request.</span>
        </label>
        <p className="mt-2 text-[12px] text-[#667085]">Read our <Link href="/privacy-policy" className="font-medium text-[#14274e] underline underline-offset-2">privacy notice</Link>.</p>

        <button type="submit" className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-[#14274e] px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(20,39,78,0.16)] transition-all hover:bg-[#203a6d] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14274e]">
          Request an appointment <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-[#818a99]">Our team will follow up to confirm a suitable time.</p>
      </div>
    </form>
  );
}
