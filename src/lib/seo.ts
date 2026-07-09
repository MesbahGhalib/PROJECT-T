import { companyConfig, publicCompanyProfile } from "@/config/company";

const siteUrl = companyConfig.websiteUrl;
const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const softwareId = `${siteUrl}/#software`;

function compactArray<T>(items: Array<T | null | undefined>): T[] {
  return items.filter((item): item is T => item !== null && item !== undefined);
}

export function createGlobalStructuredData() {
  const sameAs = compactArray([
    publicCompanyProfile.founderPortfolioUrl,
    publicCompanyProfile.founderGitHubUrl,
    publicCompanyProfile.founderLinkedInUrl,
  ]);

  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": organizationId,
      name: publicCompanyProfile.startupName,
      url: siteUrl,
      email: publicCompanyProfile.publicEmail,
      founder: {
        "@type": "Person",
        name: publicCompanyProfile.founderPublicName,
        url: publicCompanyProfile.founderPortfolioUrl,
      },
      sameAs,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": websiteId,
      name: publicCompanyProfile.startupName,
      url: siteUrl,
      inLanguage: "en-US",
      publisher: {
        "@id": organizationId,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": softwareId,
      name: publicCompanyProfile.productName,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: siteUrl,
      description:
        "AI front desk automation for service businesses to capture leads, book appointments, and automate customer follow-ups.",
      publisher: {
        "@id": organizationId,
      },
    },
  ];
}
