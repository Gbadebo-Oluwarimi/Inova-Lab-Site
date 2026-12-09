import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, FlaskConical, MapPin } from "lucide-react";
import { createPageMetadata } from "@/lib/seo/metadata";
import { blogPosts } from "@/lib/blog-posts";

const known: Record<string, { title: string; intro: string; details: string[] }> = {
  services: { title: "Our Services", intro: "Explore laboratory investigations, diagnostic services and preventive screening from Inova Diagnostics.", details: ["Laboratory testing", "Diagnostic services", "Health screening", "Home sample collection"] },
  "services/laboratory-testing": { title: "Laboratory Testing", intro: "Accurate laboratory investigations support informed decisions for you and your care team.", details: ["Routine and specialist investigations", "Professional sample handling", "Results shared through CheckLab"] },
  "services/diagnostics": { title: "Diagnostic Services", intro: "Modern diagnostic solutions delivered by a multidisciplinary laboratory team.", details: ["Clinical chemistry and pathology", "Microbiology and infectious disease testing", "Specialist consultation and result support"] },
  "services/health-screening": { title: "Health Screening", intro: "Preventive health checks help you and your clinician understand your health over time.", details: ["Individual screening options", "Clear preparation guidance", "Results for discussion with your clinician"] },
  "services/full-blood-count": { title: "Full Blood Count", intro: "A full blood count measures key blood cell types and can help clinicians investigate a range of conditions.", details: ["Red blood cell measurements", "White blood cell count", "Platelet count"] },
  "services/malaria-test": { title: "Malaria Test", intro: "Laboratory testing can help detect malaria parasites. Your clinician can advise on the right test and next steps.", details: ["Sample collection guidance", "Microscopy and appropriate laboratory methods", "Prompt result access through CheckLab"] },
  "services/hormonal-tests": { title: "Hormonal Tests", intro: "Hormone investigations support clinical assessment of endocrine health.", details: ["Thyroid function", "Reproductive hormones", "Other tests as requested by your clinician"] },
  "services/urinalysis": { title: "Urinalysis", intro: "Urine testing can provide useful information about several aspects of health.", details: ["Routine urine examination", "Microscopy where indicated", "Collection instructions from our team"] },
  "services/home-collection": { title: "Home Sample Collection", intro: "Ask our team about arranging sample collection at home and preparing for your test.", details: ["Confirm test availability", "Discuss location and timing", "Receive preparation instructions"] },
  departments: { title: "Laboratory Departments", intro: "Our laboratory teams work across specialist disciplines to support accurate testing and reliable results.", details: ["Haematology", "Microbiology", "Chemical Pathology", "Histopathology", "Immunology", "Serology", "Parasitology"] },
  "departments/haematology": { title: "Haematology", intro: "Haematology investigates blood cells, clotting and related disorders.", details: ["Blood counts and morphology", "Coagulation investigations", "Specialist testing on clinician request"] },
  "departments/microbiology": { title: "Microbiology", intro: "Microbiology investigates microorganisms that may cause infection.", details: ["Culture and organism identification", "Antimicrobial susceptibility testing", "Specimen collection guidance"] },
  "departments/chemical-pathology": { title: "Chemical Pathology", intro: "Chemical pathology measures substances in blood and other samples to support clinical care.", details: ["Clinical chemistry", "Metabolic and organ function markers", "Hormone investigations"] },
  "departments/histopathology": { title: "Histopathology", intro: "Histopathology examines tissue samples to support diagnosis.", details: ["Tissue processing", "Microscopic examination", "Clinician-coordinated reporting"] },
  "departments/immunology": { title: "Immunology", intro: "Immunology tests support the assessment of immune system function and related conditions.", details: ["Immune marker testing", "Allergy and autoimmune investigations", "Test selection with your clinician"] },
  "departments/serology": { title: "Serology", intro: "Serology uses blood testing to detect antibodies or antigens associated with infections and other conditions.", details: ["Serological screening", "Infectious disease testing", "Results interpreted by your clinician"] },
  "departments/parasitology": { title: "Parasitology", intro: "Parasitology investigates parasites in appropriate patient samples.", details: ["Microscopic examination", "Stool and blood investigations", "Specimen preparation guidance"] },
  "about": { title: "About Inova", intro: "Inova Diagnostics is a Nigerian medical laboratory and diagnostic centre focused on dependable, patient-centred testing.", details: ["Quality-focused laboratory practice", "A multidisciplinary diagnostics team", "Accessible patient support"] },
  "about/quality": { title: "Our Commitment to Quality", intro: "Reliable results begin with careful processes, trained professionals and attention to quality at every stage.", details: ["Standardised laboratory processes", "Professional review and quality practices", "Clear support for patients and clinicians"] },
  "about/our-team": { title: "Our Team", intro: "Our laboratory and patient support teams work together to make diagnostic services clear and dependable.", details: ["Laboratory professionals", "Patient service coordinators", "Clinical and operational teams"] },
  "about/our-laboratory": { title: "Our Laboratory", intro: "Inova’s laboratory brings specialist teams and diagnostic workflows together in Gwarinpa, Abuja.", details: ["Sample reception and processing", "Specialist testing departments", "Patient result support"] },
  appointment: { title: "Book an Appointment", intro: "Tell our team what test or service you need and we’ll help with availability and preparation.", details: ["Choose the test or service", "Contact our team to confirm timing", "Bring any clinician request and preparation notes"] },
  contact: { title: "Contact Us", intro: "Our team can help with appointments, test preparation, home collection and accessing results.", details: ["Email: info@inovamedlab.com", "Location: 1 Petrosyn Drive, Gwarinpa, Abuja, Nigeria", "Use the appointment enquiry to tell us how we can help"] },
  "blog/category/health-education": { title: "Health Education", intro: "Clear explanations to help patients understand diagnostic testing and prepare for informed conversations with clinicians.", details: ["Understanding common investigations", "Preparing for a laboratory visit", "Discussing results with your clinician"] },
  "blog/category/laboratory-tests": { title: "Laboratory Tests", intro: "Learn what common laboratory investigations measure and how to prepare for testing.", details: ["Blood tests", "Urine investigations", "Specialist laboratory testing"] },
  "blog/category/health-tips": { title: "Health Tips", intro: "Practical patient education for navigating preventive care and diagnostic services.", details: ["Know your test instructions", "Keep a record of your results", "Ask a clinician when you need advice"] },
};

export function generateStaticParams() {
  return Object.keys(known).map((path) => ({ slug: path.split("/") }));
}

export default async function InformationPage({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const path = slug.join("/");
  const page = known[path] ?? { title: slug.at(-1)?.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase()) ?? "Inova", intro: "Learn more about this Inova service and how our team can support your diagnostic needs.", details: ["Speak with our team about availability", "Ask for preparation instructions before your visit", "Access released results through CheckLab"] };
  const isContact = path === "contact";
  const anchors = path === "about";
  const directoryPrefix = path === "services" || path === "departments" || path === "about" ? `${path}/` : path === "blog/category/health-education" || path === "blog/category/laboratory-tests" || path === "blog/category/health-tips" ? "blog/category/" : null;
  const directoryItems = directoryPrefix ? Object.entries(known).filter(([key]) => key.startsWith(directoryPrefix) && !key.slice(directoryPrefix.length).includes("/")) : [];
  const isDirectory = path === "services" || path === "departments" || path === "about";
  const relatedItems = directoryPrefix && !isDirectory ? directoryItems.filter(([key]) => key !== path).slice(0, 4) : [];
  const categorySlug = path.split("/").at(-1)?.toLowerCase() ?? "";
  const categoryPosts = path.startsWith("blog/category/")
    ? blogPosts.filter(
        (post) =>
          post.category
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "") === categorySlug,
      )
    : [];
  const serviceSteps = path === "appointment" ? ["Tell us which test or service you need", "Our team confirms availability and preparation", "Visit Inova for your appointment"] : ["Confirm the right test with your clinician", "Follow the sample preparation guidance", "Review released results with your care team"];
  return (
    <main className="min-h-screen bg-[#f6f8f7] text-[#10233d]">
      <section className="relative isolate overflow-hidden bg-[#071b35] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,#071b35_0%,#0b2b43_57%,#16463f_100%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-9 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.02fr_.98fr] lg:gap-14 lg:px-12 lg:py-20">
          <div>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/65">
              <Link href="/" className="transition-colors hover:text-white">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-white/90">{page.title}</span>
            </nav>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[.16em] text-[#b8d86a]">
              Inova Diagnostics
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[56px]">
              {page.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
              {page.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/appointment"
                className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#c4dd72] px-5 text-sm font-semibold text-[#142b36] transition-colors hover:bg-[#d3e890]"
              >
                Make an enquiry <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/checklab"
                className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/30 px-5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Patient portal
              </Link>
            </div>
          </div>

          <div className="relative min-h-65 overflow-hidden rounded-lg bg-[#173b50] sm:min-h-90 lg:min-h-102.5">
            <Image
              src="/images/medical-team.avif"
              alt="Inova medical professionals supporting patient care"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#071b35]/75 via-transparent to-transparent" />
            <p className="absolute inset-x-5 bottom-5 text-sm font-semibold text-white sm:inset-x-7 sm:bottom-7 sm:text-base">
              Clear guidance. Dependable diagnostics.
            </p>
          </div>
        </div>
      </section>

      {isDirectory ? (
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-[#16836e]">Browse Inova</p>
            <h2 className="mt-3 text-2xl font-semibold text-[#152b36] sm:text-3xl">
              {path === "services" ? "Find the service you need" : path === "departments" ? "Explore our laboratory departments" : "Get to know Inova"}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#667085] sm:text-base">
              Choose an area to learn more about the work our team does and how to get started.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {directoryItems.map(([key, item], index) => (
              <Link
                key={key}
                href={`/${key}`}
                className="group flex min-h-56 flex-col border-t-2 border-[#dce7e1] bg-white p-5 transition-colors hover:border-[#176f5e] sm:p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#edf6f1] text-[#176f5e]">
                  <span className="text-xs font-semibold">{String(index + 1).padStart(2, "0")}</span>
                </span>
                <h3 className="mt-5 text-lg font-semibold text-[#172d36] transition-colors group-hover:text-[#176f5e]">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#667085]">{item.intro}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#176f5e]">
                  Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
          {anchors && (
            <div className="mt-14 grid gap-5 border-t border-[#dfe7e3] pt-10 sm:grid-cols-2">
              <article id="mission" className="scroll-mt-32 pr-5">
                <h3 className="text-xl font-semibold text-[#152b36]">Our mission</h3>
                <p className="mt-3 text-sm leading-6 text-[#667085]">To provide dependable diagnostic services that help patients and clinicians make informed healthcare decisions.</p>
              </article>
              <article id="vision" className="scroll-mt-32 border-t border-[#dfe7e3] pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
                <h3 className="text-xl font-semibold text-[#152b36]">Our vision</h3>
                <p className="mt-3 text-sm leading-6 text-[#667085]">To make quality laboratory diagnostics accessible, trusted and centred on the people we serve.</p>
              </article>
            </div>
          )}
        </section>
      ) : (
        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,.65fr)] lg:gap-16 lg:px-12 lg:py-20">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-[#16836e]">
              {path.startsWith("services/") ? "Service overview" : path.startsWith("departments/") ? "Specialist department" : path.startsWith("blog/category/") ? "Explore articles" : path.startsWith("about/") ? "About Inova" : path === "appointment" ? "Plan your visit" : "Patient information"}
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-[#152b36] sm:text-3xl">
              {path.startsWith("blog/category/") ? "Topics in this collection" : path === "appointment" ? "What happens next" : path === "contact" ? "Talk to our team" : "What to expect"}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#667085] sm:text-base">
              {path.startsWith("blog/category/") ? "Explore patient-friendly information and practical guidance from Inova." : path === "appointment" ? "We’ll help you confirm the service, timing and any preparation you need before your visit." : path === "contact" ? "Reach out for help with appointments, test preparation, home collection or result access." : "Our team supports patients and clinicians with clear information at each step of the diagnostic process."}
            </p>

            {path === "appointment" ? (
              <ol className="mt-8 grid gap-4 sm:grid-cols-3">
                {serviceSteps.map((step, index) => (
                  <li key={step} className="border-t-2 border-[#b8d86a] bg-white p-5">
                    <span className="text-xs font-semibold text-[#16836e]">STEP 0{index + 1}</span>
                    <p className="mt-3 text-sm leading-6 text-[#344054]">{step}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {page.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-3 border-l-2 border-[#b8d86a] bg-white p-4 text-sm leading-6 text-[#344054] sm:p-5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#16836e]" />
                    {detail}
                  </li>
                ))}
              </ul>
            )}

            {relatedItems.length > 0 && (
              <div className="mt-12 border-t border-[#dfe7e3] pt-8">
                <h3 className="text-lg font-semibold text-[#344054]">You may also be interested in</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {relatedItems.map(([key, item]) => (
                    <Link key={key} href={`/${key}`} className="group flex items-center justify-between gap-3 border-b border-[#dfe7e3] py-4 text-sm font-medium text-[#344054] transition-colors hover:text-[#176f5e]">
                      <span>{item.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {anchors && (
              <div className="mt-12 grid gap-5 border-t border-[#dfe7e3] pt-8 sm:grid-cols-2">
                <article id="mission" className="scroll-mt-32">
                  <h3 className="text-lg font-semibold">Our mission</h3>
                  <p className="mt-2 text-sm leading-6 text-[#667085]">To provide dependable diagnostic services that help patients and clinicians make informed healthcare decisions.</p>
                </article>
                <article id="vision" className="scroll-mt-32 border-t border-[#dfe7e3] pt-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                  <h3 className="text-lg font-semibold">Our vision</h3>
                  <p className="mt-2 text-sm leading-6 text-[#667085]">To make quality laboratory diagnostics accessible, trusted and centred on the people we serve.</p>
                </article>
              </div>
            )}

            {isContact && (
              <div id="location" className="mt-12 border-t border-[#dfe7e3] pt-8 scroll-mt-32">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-[#152b36]"><MapPin className="h-5 w-5 text-[#147aa8]" />Visit our centre</h2>
                <p className="mt-3 text-sm leading-6 text-[#667085]">1 Petrosyn Drive, Gwarinpa, Abuja, Nigeria</p>
                <a className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#147aa8] hover:text-[#0d607f]" href="https://www.google.com/maps/search/?api=1&query=1+Petrosyn+Drive%2C+Gwarinpa%2C+Abuja">Open directions <ArrowRight className="h-4 w-4" /></a>
                <p className="mt-4 text-sm text-[#344054]">Email <a className="font-semibold text-[#147aa8]" href="mailto:info@inovamedlab.com">info@inovamedlab.com</a></p>
              </div>
            )}
          </div>

          <aside className="h-fit border-t-2 border-[#b8d86a] bg-white p-6 sm:p-7 lg:sticky lg:top-8">
            <FlaskConical className="h-7 w-7 text-[#147aa8]" />
            <h2 className="mt-5 text-xl font-semibold text-[#152b36]">Ready to get started?</h2>
            <p className="mt-3 text-sm leading-6 text-[#667085]">Our team can help you choose a service and understand what to expect.</p>
            <Link href="/appointment" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md bg-[#071b35] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#123653]">Make an enquiry <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/checklab" className="mt-4 flex items-center justify-between border-t border-[#e4e9e6] pt-4 text-sm font-semibold text-[#176f5e] hover:text-[#105541]">Open Patient Portal <ArrowRight className="h-4 w-4" /></Link>
          </aside>
        </section>
      )}

      {categoryPosts.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-12 lg:pb-20">
          <div className="mb-7 border-t border-[#dfe7e3] pt-8">
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-[#16836e]">From the journal</p>
            <h2 className="mt-2 text-2xl font-semibold text-[#152b36]">More in {page.title}</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categoryPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group overflow-hidden border border-[#e0e7e3] bg-white transition-colors hover:border-[#9bc7b4]">
                <div className="relative aspect-video overflow-hidden bg-[#e7eeea]">
                  <Image src={post.image} alt={post.imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#31806c]">{post.category} · {post.readTime}</p>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-[#172d36]">{post.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#667085]">{post.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#176f5e]">Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export async function generateMetadata({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const path = slug.join("/");
  const page = known[path];
  return createPageMetadata({ title: page?.title ?? "Inova Diagnostics", description: page?.intro ?? "Explore diagnostic services from Inova Diagnostics.", path: `/${path}` });
}
