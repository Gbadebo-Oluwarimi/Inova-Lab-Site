
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Heart,
  Clock3,
  CalendarDays,
 
  Link2,
  Mail,
  ChevronRight,
} from "lucide-react";

import { blogPosts } from "@/lib/blog-posts";
import { createPageMetadata } from "@/lib/seo/metadata";

type ArticleSection = {
  heading: string;
  content?: string;
  bullets?: string[];
};

type ExtendedPost = (typeof blogPosts)[number] & {
  author?: string;
  authorImage?: string;
  date?: string;
  readTime?: string;
  tags?: string[];
  sections?: ArticleSection[];
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return createPageMetadata({
      title: "Article Not Found",
      description: "The requested article could not be found.",
      path: "/blog",
    });
  }

  return createPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

function ShareButton({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex h-7 w-7 items-center justify-center rounded-full text-[#333] transition-colors hover:bg-[#f0f5e9] hover:text-[#80a927]"
    >
      {children}
    </button>
  );
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = blogPosts.find(
    (item) => item.slug === slug
  ) as ExtendedPost | undefined;

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  const tags = post.tags?.length
    ? post.tags
    : [post.category, "Healthcare", "Diagnostics"];

  return (
    <main className="min-h-screen bg-white text-[#171717]">
      <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-9 sm:px-8 sm:pt-12 lg:px-10">

        {/* ARTICLE AND SIDEBAR */}

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,2fr)_minmax(220px,0.72fr)] lg:gap-7 xl:gap-9">

          {/* LEFT: ARTICLE */}

          <article className="min-w-0">

            {/* BREADCRUMB */}

            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-[#777]">
              <Link href="/" className="hover:text-[#80a927]">
                Home
              </Link>

              <ChevronRight size={10} />

              <Link href="/blog" className="hover:text-[#80a927]">
                Our Blogs
              </Link>

              <ChevronRight size={10} />

              <span className="text-[#222]">{post.category}</span>
            </div>

            {/* TITLE */}

            <h1 className="max-w-[760px] text-[32px] font-semibold leading-[1.12] tracking-[-0.045em] text-[#111] sm:text-[42px]">
              {post.title}
            </h1>

            {/* ARTICLE META */}

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#f0f0f0] pb-3">

              <div className="flex items-center gap-1.5">
                {post.authorImage ? (
                  <Image
                    src={post.authorImage}
                    alt={post.author || "Article author"}
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px] rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eaf1df] text-[10px] font-semibold text-[#648c25]">
                    IL
                  </span>
                )}

                <span className="text-xs text-[#333]">
                  {post.author || "Inova Labs"}
                </span>
              </div>

              <span className="text-xs text-[#333]">
                {post.category}
              </span>

              <span className="flex items-center gap-1.5 text-xs text-[#666]">
                <Clock3 size={13} />
                {post.readTime || "5 min read"}
              </span>

              <span className="flex items-center gap-1.5 text-xs text-[#666]">
                <CalendarDays size={13} />
                {post.date || "Latest Article"}
              </span>

              <button
                aria-label="Save article"
                className="ml-auto text-[#333] hover:text-[#80a927]"
              >
                <Heart size={16} strokeWidth={1.7} />
              </button>
            </div>

            {/* FEATURED IMAGE */}

            <div className="relative mt-5 aspect-[16/8.5] w-full overflow-hidden rounded-xl bg-[#edf0ed]">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 70vw"
                className="object-cover"
              />
            </div>

            {/* ARTICLE CONTENT */}

            <div className="mt-7 max-w-[760px]">

              <h2 className="text-xl font-semibold tracking-tight text-[#171717]">
                {post.sections?.[0]?.heading || post.title}
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#4c4c4c]">
                {post.excerpt}
              </p>

              {/* STRUCTURED ARTICLE SECTIONS */}

              {post.sections?.map((section, index) => (
                <section key={index} className="mt-7">

                  <h3 className="text-base font-semibold text-[#171717]">
                    {section.heading}
                  </h3>

                  {section.content && (
                    <p className="mt-2 text-sm leading-7 text-[#4c4c4c]">
                      {section.content}
                    </p>
                  )}

                  {section.bullets && (
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#414141]">
                      {section.bullets.map((bullet, index) => (
                        <li key={index}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                </section>
              ))}

              {/* EXISTING ARTICLE PARAGRAPHS */}

              {post.paragraphs?.map((paragraph, index) => (
                <p
                  key={index}
                  className="mt-5 text-sm leading-7 text-[#4c4c4c]"
                >
                  {paragraph}
                </p>
              ))}

            </div>

            {/* ARTICLE TAGS */}

            <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-[#eeeeee] pt-4">
              <span className="mr-1 text-xs font-semibold">
                Tags:
              </span>

              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#f4f6f0] px-3 py-1.5 text-[11px] text-[#58664a]"
                >
                  {tag}
                </span>
              ))}
            </div>

          </article>

          {/* RIGHT: SIDEBAR */}

          <aside className="min-w-0 space-y-5 lg:sticky lg:top-5">

            {/* SOCIAL MEDIA */}

            <section className="border-b border-[#eeeeee] pb-4">
              <h3 className="mb-3 text-sm font-medium text-[#333]">
                Share on Social Media
              </h3>

              <div className="flex items-center gap-3">
                <ShareButton label="Instagram">
                    <span className="text-[12px] font-semibold">IG</span>
                </ShareButton>

                <ShareButton label="X">
                  <span className="text-[12px] font-semibold">𝕏</span>
                </ShareButton>

                <ShareButton label="Facebook">
                    <span className="text-[12px] font-semibold">F</span>
                </ShareButton>

                <ShareButton label="LinkedIn">
                    <span className="text-[12px] font-semibold">in</span>
                </ShareButton>

                <ShareButton label="Copy link">
                  <Link2 size={13} />
                </ShareButton>
              </div>
            </section>

            {/* ALL TAGS */}

            <section className="border-b border-[#eeeeee] pb-4">
              <h3 className="mb-3 text-xs font-medium text-[#777]">
                All Tags
              </h3>

              <div className="flex flex-wrap gap-x-5 gap-y-3">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-[#333]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            {/* RELATED BLOGS */}

            <section className="border-b border-[#eeeeee] pb-4">
              <h3 className="mb-3 text-sm font-medium text-[#333]">
                Related Blogs
              </h3>

              <div className="space-y-3">
                {relatedPosts.map((related) => (
                  <Link
                    href={`/blog/${related.slug}`}
                    key={related.slug}
                    className="group flex items-start gap-2.5"
                  >
                    <div className="relative h-14 w-[72px] shrink-0 overflow-hidden rounded-md bg-[#eeeeee]">
                      <Image
                        src={related.image}
                        alt={related.imageAlt}
                        fill
                        sizes="57px"
                        className="object-cover transition-transform group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="flex items-center gap-1 text-[10px] text-[#777]">
                        <CalendarDays size={11} />
                        {related.category}
                      </p>

                      <h4 className="mt-1 line-clamp-2 text-xs font-semibold leading-5 text-[#252525] group-hover:text-[#80a927]">
                        {related.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* SECOND TAG GROUP */}

            <section className="border-b border-[#eeeeee] pb-4">
              <h3 className="mb-3 text-xs font-medium text-[#777]">
                All Tags
              </h3>

              <div className="flex flex-wrap gap-x-5 gap-y-3">
                {[
                  "Growth Strategy",
                  "Finance",
                  "Innovation",
                  "Marketing",
                  "Productivity",
                  "Business",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-[#333]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            {/* NEWSLETTER */}

            <section className="pt-1">
              <h2 className="text-xl font-semibold tracking-tight text-[#111]">
                Join Our Newsletter
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#777]">
                Get expert insights on healthcare, diagnostic
                services and practical information delivered
                directly to your inbox.
              </p>

              <form className="mt-4">
                <label
                  htmlFor="newsletter-email"
                  className="mb-2 block text-xs font-medium text-[#333]"
                >
                  Email
                </label>

                <div className="flex items-center gap-2 rounded-md border border-[#eeeeee] px-3 py-2.5">
                  <Mail size={12} className="text-gray-500" />

                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    placeholder="example@yourmail.com"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-[#aaa]"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-md border border-[#eeeeee] bg-white py-3 text-xs font-medium text-[#222] transition-colors hover:border-[#80a927] hover:bg-[#80a927] hover:text-white"
                >
                  Subscribe
                </button>
              </form>
            </section>

          </aside>

        </div>
      </div>
    </main>
  );
}
