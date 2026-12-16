import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  ClipboardCheck,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Clock3,
} from "lucide-react";
import {
  businessAddressText,
  businessEmail,
  businessName,
  businessPhone,
  businessPhoneDisplay,
  businessWhatsAppUrl,
} from "@/lib/seo/config";

const footerGroups = [
  {
    heading: "Services",
    links: [
      { label: "Laboratory testing", href: "/services" },
      { label: "Diagnostic services", href: "/services/diagnostics" },
      { label: "CheckLab", href: "/checklab" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Inova", href: "/about" },
      { label: "Our team", href: "/about/our-team" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    heading: "Patient support",
    links: [
      { label: "Book an appointment", href: "/appointment" },
      { label: "Frequently asked questions", href: "/faq" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t-2 border-[#2b9a7b] bg-[#f3f7fa] text-[#101b2a]">
      <div className="mx-auto max-w-[1440px] px-5 pb-6 pt-10 sm:px-8 sm:pb-8 sm:pt-12 lg:px-12">
        <div className="grid grid-cols-2 gap-x-7 gap-y-9 md:grid-cols-[0.8fr_0.8fr_1fr_1.55fr] md:gap-8">
          {footerGroups.map((group) => (
            <div key={group.heading}>
              <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#172e5b]">{group.heading}</h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="group inline-flex items-center gap-1.5 text-[13px] leading-5 text-[#596675] transition-colors hover:text-[#176f5e]">
                      <span className="h-1 w-1 rounded-full bg-[#9bb5c2] transition-colors group-hover:bg-[#2b9a7b]" aria-hidden="true" />{link.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 rounded-2xl bg-[#102b46] p-5 text-white shadow-[0_12px_28px_rgba(16,43,70,0.12)] sm:p-6 md:col-span-1">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9adbc8]">Get in touch</h2>
            <ul className="mt-4 space-y-3 text-[12px] leading-5 text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-[#9adbc8]" aria-hidden="true" />
                <span>{businessAddressText}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock3 className="mt-1 h-3.5 w-3.5 shrink-0 text-[#9adbc8]" aria-hidden="true" />
                <span>Open daily, 8:00 AM–9:00 PM</span>
              </li>
              <li>
                <a className="flex min-h-8 items-center gap-2.5 transition-colors hover:text-white" href={`mailto:${businessEmail}`}><Mail className="h-3.5 w-3.5 shrink-0 text-[#9adbc8]" aria-hidden="true" />{businessEmail}</a>
              </li>
              <li>
                <a className="flex min-h-8 items-center gap-2.5 transition-colors hover:text-white" href={`tel:${businessPhone}`}><Phone className="h-3.5 w-3.5 shrink-0 text-[#9adbc8]" aria-hidden="true" />{businessPhoneDisplay} (Calls)</a>
              </li>
              <li>
                <a className="flex min-h-8 items-center gap-2.5 transition-colors hover:text-white" href={businessWhatsAppUrl} target="_blank" rel="noreferrer"><MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#9adbc8]" aria-hidden="true" />{businessPhoneDisplay} (WhatsApp)</a>
              </li>
            </ul>
          </div>
        </div>

        <nav aria-label="Quick links" className="mt-9 grid gap-3 border-y border-[#dfe7ec] py-5 sm:mt-10 sm:grid-cols-3">
          <Link href="/appointment" className="group flex min-h-14 items-center justify-between gap-3 rounded-xl border border-[#e0e8ed] bg-white px-4 text-[13px] font-semibold text-[#172e5b] transition-all hover:border-[#a8d7c8] hover:shadow-sm">
            <span className="flex items-center gap-3"><CalendarDays className="h-4 w-4 text-[#2b9a7b]" aria-hidden="true" />Book an appointment</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7e8d9a] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
          <Link href="/checklab" className="group flex min-h-14 items-center justify-between gap-3 rounded-xl border border-[#e0e8ed] bg-white px-4 text-[13px] font-semibold text-[#172e5b] transition-all hover:border-[#a8d7c8] hover:shadow-sm">
            <span className="flex items-center gap-3"><ClipboardCheck className="h-4 w-4 text-[#2b9a7b]" aria-hidden="true" />Open CheckLab</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7e8d9a] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
          <Link href="/contact" className="group flex min-h-14 items-center justify-between gap-3 rounded-xl border border-[#e0e8ed] bg-white px-4 text-[13px] font-semibold text-[#172e5b] transition-all hover:border-[#a8d7c8] hover:shadow-sm">
            <span className="flex items-center gap-3"><MessageCircle className="h-4 w-4 text-[#2b9a7b]" aria-hidden="true" />Contact our team</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7e8d9a] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
        </nav>

        <div className="mt-2 flex flex-col gap-3 border-t border-[#dfe2e6] pt-5 text-xs text-[#777e87] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {businessName}. All rights reserved.</p>
          <nav aria-label="Legal information" className="flex gap-5">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#172e5b]">Privacy</Link>
            <Link href="/terms" className="transition-colors hover:text-[#172e5b]">Terms</Link>
          </nav>
          <p>Abuja, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
