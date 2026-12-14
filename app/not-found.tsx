import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SvgActionButton } from "@/components/svg-action-button";

export const metadata: Metadata = {
  title: "Page not found | Inova Diagnostics",
  alternates: { canonical: "https://inovadiagnosticsng.com/404" },
  robots: { index: false, follow: true },
  description: "The page you’re looking for could not be found.",
};

export default function NotFound() {
  return (
    <>
      <main className="relative isolate overflow-hidden bg-[#eaf0ff]">
        <section className="relative mx-auto flex min-h-[68svh] items-center overflow-hidden px-5 py-16 sm:min-h-[68svh] sm:px-8 sm:py-20 lg:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full border-[52px] border-white/50 sm:h-[620px] sm:w-[620px] sm:border-[72px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#cbd3ff]/35 blur-2xl sm:h-80 sm:w-80"
          />
          <div className="relative mx-auto w-full max-w-[1440px]">
          <div className="max-w-[680px]">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[2px] text-[#536ba2]">
              INOVA DIAGNOSTICS
            </p>
            <p className="text-[clamp(88px,20vw,190px)] font-semibold leading-[0.78] tracking-[-0.09em] text-[#10234b]">
              404
            </p>
            <h1 className="mt-8 text-[28px] font-semibold leading-tight tracking-[-0.04em] text-[#101b2a] sm:text-[38px]">
              We can&apos;t find that page.
            </h1>
            <p className="mt-3 max-w-[480px] text-[13px] leading-[1.8] text-[#566273] sm:text-[14px]">
              The link may be out of date, or the page may have moved. Let&apos;s
              help you get back to the information you need.
            </p>
            <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <SvgActionButton href="/" label="Back to Home" />
              <a
                href="mailto:info@inovadiagnosticsng.com"
                className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#273d75] transition-colors hover:text-[#536ba2] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#536ba2]"
              >
                Contact our team
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          </div>
        </section>
      </main>
    </>
  );
}
