import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/seo/canonical";
import { siteConfig } from "@/lib/seo/config";
import type { PageSeoMetadata } from "@/lib/seo/types";

export const defaultRobots: Metadata["robots"] = {
  index: siteConfig.indexingEnabled,
  follow: siteConfig.indexingEnabled,
  googleBot: {
    index: siteConfig.indexingEnabled,
    follow: siteConfig.indexingEnabled,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

export const noIndexMetadata: Metadata = {
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
};

function getSocialImage(image?: string): string | undefined {
  const selectedImage = image ?? siteConfig.defaultOgImage;
  if (!selectedImage) return undefined;

  try {
    return new URL(selectedImage, siteConfig.url).toString();
  } catch {
    return undefined;
  }
}

function fitMetaDescription(value: string): string {
  let description = value.replace(/\s+/g, " ").trim();
  if (description.length < 150) {
    description = `${description} Call or WhatsApp 0903 526 1055 to confirm your test before visiting.`;
  }
  if (description.length <= 160) return description;

  const shortened = description.slice(0, 157);
  const lastWordBoundary = shortened.lastIndexOf(" ");
  return `${shortened.slice(0, lastWordBoundary > 145 ? lastWordBoundary : 157).trimEnd()}…`;
}

export function createPageMetadata(page: PageSeoMetadata): Metadata {
  const canonical = getCanonicalUrl(page.canonical ?? page.path);
  const description = fitMetaDescription(page.description ?? siteConfig.description);
  const image = getSocialImage(page.image);
  const robots = page.noIndex ? noIndexMetadata.robots : defaultRobots;

  return {
    title: page.title,
    description,
    keywords: page.keywords,
    alternates: { canonical },
    robots,
    openGraph: {
      type: "website",
      title: page.title,
      description,
      url: canonical,
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: page.title,
      description,
      ...(image ? { images: [image] } : {}),
    },
    ...(validVerificationToken(process.env.NEXT_PUBLIC_GSC_TOKEN)
      ? {
          verification: {
            google: process.env.NEXT_PUBLIC_GSC_TOKEN.trim(),
          },
        }
      : {}),
  };
}

function validVerificationToken(value: string | undefined): value is string {
  return Boolean(value && /^[a-zA-Z0-9_=-]{10,}$/.test(value.trim()));
}

export function createDefaultMetadata(): Metadata {
  const image = getSocialImage();

  return {
    metadataBase: new URL(siteConfig.url),
    applicationName: siteConfig.name,
    title: "Medical Laboratory in Garki, Abuja | Inova Diagnostics",
    description: siteConfig.description,
    alternates: { canonical: getCanonicalUrl("/") },
    robots: defaultRobots,
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: siteConfig.name,
      description: siteConfig.description,
      url: getCanonicalUrl("/"),
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: siteConfig.name,
      description: siteConfig.description,
      ...(image ? { images: [image] } : {}),
    },
    icons: {
      icon: siteConfig.faviconPath ?? "/icon.svg",
      apple: siteConfig.appleIconPath,
    },
    ...(validVerificationToken(process.env.NEXT_PUBLIC_GSC_TOKEN)
      ? {
          verification: {
            google: process.env.NEXT_PUBLIC_GSC_TOKEN.trim(),
          },
        }
      : {}),
  };
}
