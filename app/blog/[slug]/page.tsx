import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";
import { patientGuides } from "@/lib/blog-content";
import { siteConfig } from "@/lib/seo/config";
import { generateArticleJsonLd, generateFaqJsonLd } from "@/lib/seo/structured-data";

const lastUpdated = "2026-12-14";

function getGuide(slug: string) {
  const guide = patientGuides.find((item) => item.slug === slug);
  if (!guide) notFound();
  return guide;
}

function renderLinkedText(text: string) {
  const parts = text.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\))/g);
  return parts.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    return link ? (
      <a key={`${link[2]}-${index}`} href={link[2]} target="_blank" rel="noreferrer" className="font-medium text-[#147aa8] underline underline-offset-2">{link[1]}</a>
    ) : <span key={index}>{part}</span>;
  });
}

export function generateStaticParams() {
  return patientGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  return createPageMetadata({
    title: guide.title,
    description: guide.description,
    path: `/blog/${guide.slug}`,
    noIndex: true,
  });
}

export default async function PatientGuidePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const guide = getGuide(slug);
  const articleSchema = generateArticleJsonLd({
    title: guide.title,
    slug: `blog/${guide.slug}`,
    excerpt: guide.excerpt,
    description: guide.description,
    updatedAt: lastUpdated,
    image: siteConfig.defaultOgImage,
  });

  return (
    <main className="min-h-screen bg-[#f6f8f7] px-5 py-10 text-[#10233d] sm:px-8 sm:py-14 lg:px-12">
      <article className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Patient guides", path: "/blog" }, { name: guide.title, path: `/blog/${guide.slug}` }]} />
        <p className="text-xs font-semibold uppercase tracking-[.14em] text-[#16836e]">Patient guide · clinical review pending</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{guide.title}</h1>
        <p className="mt-5 text-base leading-7 text-[#667085]">{guide.excerpt}</p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-y border-[#e7ece9] py-4 text-xs text-[#667085]">
          <span>Author: TODO — named author not supplied</span>
          <span>Medical review: {guide.reviewedBy}</span>
          <time dateTime={lastUpdated}>Last updated: 14 December 2026</time>
        </div>
        <JsonLd data={articleSchema} />

        <div className="mt-8 space-y-8">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-semibold leading-snug text-[#172d36]">{section.heading}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index} className="mt-3 text-[15px] leading-7 text-[#475467]">{renderLinkedText(paragraph)}</p>
              ))}
            </section>
          ))}
        </div>

        <section className="mt-10 border-t border-[#e7ece9] pt-8" aria-labelledby="guide-faq-heading">
          <h2 id="guide-faq-heading" className="text-2xl font-semibold">Frequently asked questions</h2>
          <JsonLd data={generateFaqJsonLd(guide.faqs)} />
          <div className="mt-4 divide-y divide-[#e7ece9]">
            {guide.faqs.map(({ question, answer }) => (
              <details key={question} className="group py-4">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 font-semibold text-[#172d36]">{question}<span aria-hidden="true" className="text-xl text-[#147aa8] group-open:rotate-45">+</span></summary>
                <p className="pb-2 text-sm leading-7 text-[#667085]">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl bg-[#071b35] p-6 text-white sm:p-8" aria-labelledby="guide-cta-heading">
          <h2 id="guide-cta-heading" className="text-2xl font-semibold">Ask Inova Diagnostics</h2>
          <p className="mt-3 text-sm leading-7 text-white/80">Confirm that the test is available, its current price, preparation and result timing before travelling to Garki II, Abuja.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="tel:+2349035261055" className="inline-flex min-h-12 items-center rounded-lg bg-[#c4dd72] px-5 text-sm font-semibold text-[#142b36]">Call 0903 526 1055</a>
            <a href="https://wa.me/2349035261055" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center rounded-lg border border-white/40 px-5 text-sm font-semibold text-white">WhatsApp Inova</a>
            <Link href={guide.relatedPath} className="inline-flex min-h-12 items-center rounded-lg border border-white/40 px-5 text-sm font-semibold text-white">{guide.relatedLabel}</Link>
          </div>
        </section>
        <p className="mt-8 border-t border-[#e7ece9] pt-5 text-sm leading-6 text-[#667085]">
          Medical disclaimer: this guide is general information, is pending review by a qualified medical professional, and is not a diagnosis or treatment recommendation. Follow your clinician’s instructions and seek professional advice for personal health questions.
        </p>
      </article>
    </main>
  );
}
