import type { BusinessInformation } from "@/lib/seo/types";

function optionalValue(value: string | undefined): string | undefined {
  const normalized = value?.trim();
  return normalized && !/^TODO\b/i.test(normalized) ? normalized : undefined;
}

function parseSiteUrl(value: string | undefined): URL | undefined {
  if (!value) return undefined;

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url : undefined;
  } catch {
    return undefined;
  }
}

const parsedSiteUrl = parseSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "https://inovadiagnosticsng.com",
);
if (parsedSiteUrl?.hostname === "www.inovadiagnosticsng.com") {
  parsedSiteUrl.hostname = "inovadiagnosticsng.com";
}
const isPlaceholderHost =
  !parsedSiteUrl ||
  parsedSiteUrl.hostname === "example.com" ||
  parsedSiteUrl.hostname.endsWith(".example") ||
  parsedSiteUrl.hostname.endsWith(".invalid");
export const businessName = "Inova Diagnostics";
export const businessEmail = "info@inovadiagnosticsng.com";
export const businessPhone = "+2349035261055";
export const businessPhoneDisplay = "0903 526 1055";
export const businessWhatsAppUrl = "https://wa.me/2349035261055";
export const businessAddressText =
  "No 29 Port Harcourt Crescent, Off Gimbiya Street, Opposite FIRS, Garki II Abuja";
export const businessHoursText = "Open 24 hours, every day";
export const businessCoordinates = {
  latitude: 9.03931152070714,
  longitude: 7.501784199999999,
};
export const businessMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=9.03931152070714%2C7.501784199999999";

export const siteConfig = {
  url: parsedSiteUrl?.origin ?? "https://inovadiagnosticsng.com",
  urlIsConfigured: Boolean(parsedSiteUrl && !isPlaceholderHost),
  name: businessName,
  nameIsConfigured: true,
  description:
    "Medical laboratory and diagnostic information for patients in Garki II, Abuja. Contact Inova Diagnostics to confirm test availability and preparation.",
  descriptionIsConfigured: true,
  defaultOgImage:
    optionalValue(process.env.NEXT_PUBLIC_DEFAULT_OG_IMAGE) ??
    "/images/blog-laboratory.jpg",
  faviconPath: optionalValue(process.env.NEXT_PUBLIC_FAVICON_PATH),
  appleIconPath: optionalValue(process.env.NEXT_PUBLIC_APPLE_ICON_PATH),
  indexingEnabled:
    process.env.NODE_ENV === "production" &&
    Boolean(parsedSiteUrl && !isPlaceholderHost) &&
    process.env.SEO_INDEXING_ENABLED?.trim().toLowerCase() !== "false",
};

export const businessConfig: BusinessInformation = {
  name: businessName,
  description:
    "Medical laboratory and diagnostics centre at No 29 Port Harcourt Crescent, Garki II, Abuja.",
  category: "Medical laboratory",
  schemaType: "MedicalLaboratory",
  address: {
    streetAddress: "No 29 Port Harcourt Crescent, Off Gimbiya Street, Opposite FIRS",
    addressLocality: "Garki II Abuja",
    addressRegion: "FCT",
    addressCountry: "NG",
  },
  phone: businessPhone,
  email: businessEmail,
  hours: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ].map((dayOfWeek) => ({
    dayOfWeek,
    opens: "00:00",
    closes: "23:59",
  })),
  coordinates: businessCoordinates,
  googleMapsUrl: businessMapsUrl,
  logoUrl: "https://inovadiagnosticsng.com/inova-logo.svg",
};
