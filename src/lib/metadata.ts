import type { Metadata } from "next";

import { companyConfig, publicCompanyProfile } from "@/config/company";

const canonicalBase = new URL(companyConfig.websiteUrl);
const defaultKeywords = [
  "AI front desk automation",
  "front desk automation",
  "service business automation",
  "appointment booking automation",
  "lead capture software",
  "customer follow-up automation",
  "AI appointment scheduling",
  "salon booking automation",
  "clinic appointment requests",
  "repair shop lead management",
  "real estate lead follow-up",
  "coaching center enrollment automation",
];

export function createPageMetadata({
  title,
  description,
  path = "/",
  noIndex = false,
  keywords = [],
}: {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
  keywords?: string[];
}): Metadata {
  const canonicalUrl = new URL(path, canonicalBase).toString();
  const imageUrl = new URL("/opengraph-image", canonicalBase).toString();
  const robots = noIndex
    ? {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large" as const,
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      };

  return {
    title,
    description,
    keywords: [...defaultKeywords, ...keywords],
    metadataBase: canonicalBase,
    applicationName: publicCompanyProfile.productName,
    authors: [
      {
        name: publicCompanyProfile.founderPublicName,
        url: publicCompanyProfile.founderPortfolioUrl,
      },
    ],
    creator: publicCompanyProfile.founderPublicName,
    publisher: publicCompanyProfile.startupName,
    category: "technology",
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title,
      description,
      siteName: publicCompanyProfile.startupName,
      locale: "en_US",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: "WebMayestro AI Front Desk Automation",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "WebMayestro",
      images: [imageUrl],
    },
    robots,
    formatDetection: {
      address: false,
      email: false,
      telephone: false,
    },
    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: "/icon.svg", type: "image/svg+xml" },
      ],
      shortcut: "/favicon.ico",
    },
  };
}
