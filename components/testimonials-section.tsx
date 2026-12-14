import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import {
  businessEmail,
  businessPhone,
  businessPhoneDisplay,
  businessWhatsAppUrl,
} from "@/lib/seo/config";

const feedbackChannels = [
  {
    label: "Email",
    detail: businessEmail,
    href: `mailto:${businessEmail}?subject=Patient%20feedback`,
    Icon: Mail,
  },
  {
    label: "WhatsApp",
    detail: businessPhoneDisplay,
    href: businessWhatsAppUrl,
    Icon: MessageCircle,
  },
  {
    label: "Call",
    detail: businessPhoneDisplay,
    href: `tel:${businessPhone}`,
    Icon: Phone,
  },
];

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="feedback-heading"
      className="bg-[#f1f4fa] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="relative mx-auto grid max-w-[1320px] overflow-hidden rounded-3xl bg-[#07152e] shadow-[0_24px_70px_rgba(29,52,92,0.12)] lg:grid-cols-[1.1fr_0.9fr]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 -top-36 h-80 w-80 rounded-full border-[48px] border-white/[0.035]"
        />

        <div className="relative flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b6c9ff]">
            Patient feedback
          </p>
          <h2
            id="feedback-heading"
            className="mt-4 max-w-[580px] text-[32px] font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-[42px] lg:text-[48px]"
          >
            Your experience matters.
          </h2>
          <p className="mt-4 max-w-[510px] text-[14px] leading-7 text-white/70 sm:text-[15px]">
            Tell us about your visit, share a suggestion, or let us know how we can improve your experience with Inova Diagnostics.
          </p>
          <p className="mt-6 text-[12px] font-medium text-white/50">
            We welcome your feedback directly. Patient quotes are not published on this site.
          </p>
        </div>

        <div className="relative p-4 pt-0 sm:p-6 sm:pt-0 lg:p-8 lg:pl-0">
          <div className="h-full rounded-2xl bg-white p-5 sm:p-7 lg:p-8">
            <h3 className="text-[17px] font-semibold text-[#101b2a] sm:text-[19px]">
              Get in touch
            </h3>
            <p className="mt-1.5 text-[12px] leading-5 text-[#667085] sm:text-[13px]">
              Choose the channel that works best for you.
            </p>

            <ul className="mt-5 divide-y divide-[#edf0f5]">
              {feedbackChannels.map(({ label, detail, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={label === "WhatsApp" ? "_blank" : undefined}
                    rel={label === "WhatsApp" ? "noreferrer" : undefined}
                    className="group flex min-h-[68px] items-center gap-3 py-3 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#536ba2]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eef2ff] text-[#273d75] transition-colors group-hover:bg-[#e2e9ff]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12px] font-semibold text-[#172e5b]">{label}</span>
                      <span className="mt-0.5 block break-words text-[12px] text-[#667085]">{detail}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#77839a] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#176f5e]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
