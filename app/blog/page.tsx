
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import { blogCategories } from "@/lib/blog-categories";
import { blogPosts } from "@/lib/blog-posts";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Health and Diagnostic Insights",
  description:
    "Patient-friendly information about laboratory testing, diagnostic reports, and preparation for a visit to Inova Labs Diagnostic.",
  path: "/blog",
});

export default function BlogPage() {
  const featuredPost = blogPosts[0];
  const remainingPosts = blogPosts.slice(1);

  return (
    <main className="relative min-h-screen bg-[#f7f8f6] pt-28 text-[#18332f]">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-28 bg-[#071b35]" />

      {/* PAGE INTRODUCTION */}

      <section className="border-b border-[#e1e7e2] bg-white">
       <div className="mx-auto max-w-[1240px] px-5 pb-8 pt-8 sm:px-8 sm:pt-11 lg:px-12">
        <div className="mb-5 flex items-center gap-2 text-[10px] text-[#777e89]">
          <Link href="/" className="hover:text-[#80b918]">Home</Link>
          <span>•</span>
          <span>Latest Articles</span>
        </div>

        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[1.7px] text-[#31806c]">
          THE INOVA JOURNAL
        </p>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="max-w-[650px] text-[32px] font-semibold leading-[1.05] tracking-[-0.045em] sm:text-[42px]">
            Health and diagnostic insights
          </h1>

          <p className="max-w-[420px] text-[13px] leading-6 text-[#65716d]">
            Clear information about laboratory tests, result reports, and what to discuss with your healthcare team.
          </p>
        </div>
        <nav aria-label="Article categories" className="mt-7 flex flex-wrap gap-2">
          {Object.entries(blogCategories).map(([slug, category]) => (
            <Link key={slug} href={`/blog/category/${slug}`} className="rounded-full border border-[#cbd9d1] px-3 py-1.5 text-[11px] font-medium text-[#315d51] transition-colors hover:border-[#16836e] hover:bg-[#eff7f2] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16836e]">
              {category.title}
            </Link>
          ))}
        </nav>
       </div>
      </section>

      {/* FEATURED ARTICLE */}

      {featuredPost && (
        <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="group grid overflow-hidden rounded-lg border border-[#e1e7e2] bg-white md:grid-cols-2"
          >
            <div className="relative min-h-[240px] overflow-hidden bg-[#edf0f2] sm:min-h-[330px]">
              <Image
                src={featuredPost.image}
                alt={featuredPost.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
              <span className="w-fit rounded-full bg-[#edf6f1] px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#176f5e]">
                Featured Article
              </span>

              <p className="mt-5 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#31806c]">
                {featuredPost.category}
              </p>

              <h2 className="mt-2 max-w-[500px] text-[25px] font-semibold leading-tight tracking-[-0.035em] text-[#111827] sm:text-[32px]">
                {featuredPost.title}
              </h2>

              <p className="mt-3 text-[12px] leading-[1.8] text-[#737985]">
                {featuredPost.excerpt}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-[10px] text-[#777e89]">
                <span className="flex items-center gap-1.5">
                  <CalendarDays size={12} />
                  Latest Article
                </span>

                <span className="flex items-center gap-1.5">
                  <Clock3 size={12} />
                  {featuredPost.readTime}
                </span>
              </div>

              <span className="mt-7 flex w-fit items-center gap-2 text-[11px] font-semibold text-[#176f5e]">
                Read Article
                <ArrowUpRight size={15} />
              </span>
            </div>
          </Link>
        </section>
      )}

      {/* ALL ARTICLES */}

      <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">

        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="mb-2 text-[9px] font-semibold uppercase tracking-[1.5px] text-[#31806c]">
              EXPLORE OUR ARTICLES
            </p>

            <h2 className="text-[23px] font-semibold tracking-tight text-[#101b2a]">
              Latest Articles
            </h2>
          </div>

          <span className="text-[10px] text-[#8b929d]">
            {blogPosts.length} Articles
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {remainingPosts.map((post) => (
            <article
              key={post.slug}
              className="group overflow-hidden rounded-lg border border-[#e1e7e2] bg-white transition-colors hover:border-[#afc8ba]"
            >
              <Link href={`/blog/${post.slug}`}>

                <div className="relative aspect-[16/10] overflow-hidden bg-[#edf0f2]">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-5 sm:p-6">

                  <p className="text-[9px] font-semibold uppercase tracking-[1.5px] text-[#31806c]">
                    {post.category}
                  </p>

                  <h3 className="mt-3 text-[19px] font-semibold leading-snug tracking-tight text-[#101b2a]">
                    {post.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-[12px] leading-[1.8] text-[#747b85]">
                    {post.excerpt}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#eeeeee] pt-4">
                    <span className="text-[10px] font-medium text-[#176f5e]">
                      Read Article
                    </span>

                    <ArrowUpRight
                      size={16}
                      className="text-[#176f5e] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>

                </div>
              </Link>
            </article>
          ))}
        </div>

        {blogPosts.length === 1 && (
          <p className="mt-5 text-xs text-gray-400">
            More articles will appear here as they are published.
          </p>
        )}

      </section>

    </main>
  );
}
