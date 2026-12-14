import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { createPageMetadata } from "@/lib/seo/metadata";
import { patientGuides } from "@/lib/blog-content";

export const metadata: Metadata = createPageMetadata({
  title: "Laboratory Test Guides | Inova Diagnostics Abuja",
  description:
    "Read patient guides about test prices, preparation, result timing and laboratory visits. Clinical review and service availability need confirmation before use.",
  path: "/blog",
  noIndex: true,
});

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen bg-[#f6f8f7] px-5 py-10 text-[#10233d] sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Patient guides", path: "/blog" }]} />
        <p className="text-xs font-semibold uppercase tracking-[.14em] text-[#16836e]">Patient guides · draft content</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Laboratory test guides for Abuja</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[#667085]">
          These guides explain practical questions to ask before arranging a laboratory test. Test availability, prices, preparation and turnaround must be confirmed directly. Every medical guide is marked for review by a qualified clinician and remains excluded from Google indexing until that review is complete.
        </p>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {patientGuides.map((guide) => (
            <article key={guide.slug} className="flex flex-col rounded-2xl border border-[#dfe7e3] bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold leading-snug text-[#172d36]">
                <Link href={`/blog/${guide.slug}`} className="underline-offset-4 hover:underline">{guide.title}</Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-[#667085]">{guide.excerpt}</p>
              <Link href={`/blog/${guide.slug}`} className="mt-5 inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-[#147aa8]">
                Read guide <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-9 border-t border-[#dfe7e3] pt-5 text-sm leading-6 text-[#667085]">
          Medical information on this website is general and does not replace advice from your clinician. Do not use a guide to diagnose, treat, or delay care.
        </p>
      </div>
    </main>
  );
}
