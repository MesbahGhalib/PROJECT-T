import {
  productStatusConfig,
  type ProductStatus,
} from "@/config/product-status";

export const UNRESOLVED_VALUE_TOKENS = [
  "TO_BE_CONFIRMED",
  "MANUAL_ACTION_REQUIRED",
] as const;

export type UnresolvedValue = (typeof UNRESOLVED_VALUE_TOKENS)[number];

type MaybeUnresolved = string | UnresolvedValue;
type MaybeUnresolvedBoolean = boolean | UnresolvedValue;

export interface CompanyConfig {
  startupName: string;
  productName: string;
  canonicalDomain: string;
  websiteUrl: string;
  founderPublicName: string;
  founderTitle: string;
  founderLegalName: MaybeUnresolved;
  founderPortfolioUrl: string;
  founderFacebookUrl: string;
  founderPhone: string;
  founderContactEmail: string;
  founderGitHubUrl: MaybeUnresolved;
  founderLinkedInUrl: MaybeUnresolved;
  foundingDate: MaybeUnresolved;
  country: string;
  legalStatus: MaybeUnresolved;
  registeredStartupName: MaybeUnresolved;
  registeredBusinessAddress: MaybeUnresolved;
  businessEmail: string;
  publicEmail: string;
  businessModel: string;
  industry: string;
  startupStage: string;
  fundingStatus: string;
  amountRaised: number;
  institutionalFunding: boolean;
  vcBacked: boolean;
  teamSize: number;
  productStatus: ProductStatus;
  plansToSeekVentureFunding: MaybeUnresolvedBoolean;
  privacyLastUpdated: string;
  termsLastUpdated: string;
  securityLastUpdated: string;
  dataHandlingLastUpdated: string;
  demoRetentionHours: number;
}

export const companyConfig: CompanyConfig = {
  startupName: "WebMayestro",
  productName: "AI Front Desk Automation System",
  canonicalDomain: "webmayestro.tech",
  websiteUrl: "https://webmayestro.tech",
  founderPublicName: "Mesbah Ghalib",
  founderTitle: "Founder and CTO",
  founderLegalName: "MANUAL_ACTION_REQUIRED",
  founderPortfolioUrl: "https://mesbahghalib.me",
  founderFacebookUrl: "https://www.facebook.com/devMesbahGhalib/",
  founderPhone: "+8801717136140",
  founderContactEmail: "mesbah.ghalib@gmail.com",
  founderGitHubUrl: "MANUAL_ACTION_REQUIRED",
  founderLinkedInUrl: "MANUAL_ACTION_REQUIRED",
  foundingDate: "MANUAL_ACTION_REQUIRED",
  country: "Bangladesh",
  legalStatus: "MANUAL_ACTION_REQUIRED",
  registeredStartupName: "MANUAL_ACTION_REQUIRED",
  registeredBusinessAddress: "MANUAL_ACTION_REQUIRED",
  businessEmail: "founder@webmayestro.tech",
  publicEmail: "hello@webmayestro.tech",
  businessModel: "B2B SaaS",
  industry:
    "AI automation, business productivity, lead management, appointment scheduling, and customer communication software",
  startupStage: "Bootstrapped, self-funded, pre-seed MVP",
  fundingStatus: "Bootstrapped, self-funded, pre-seed",
  amountRaised: 0,
  institutionalFunding: false,
  vcBacked: false,
  teamSize: 1,
  productStatus: productStatusConfig.overall,
  plansToSeekVentureFunding: "MANUAL_ACTION_REQUIRED",
  privacyLastUpdated: "2026-06-19",
  termsLastUpdated: "2026-06-19",
  securityLastUpdated: "2026-06-19",
  dataHandlingLastUpdated: "2026-06-19",
  demoRetentionHours: 24,
};

const unresolvedTokenSet = new Set<string>(UNRESOLVED_VALUE_TOKENS);

export function isResolvedValue(value: MaybeUnresolved): value is string {
  return !unresolvedTokenSet.has(value);
}

export function getPublicValue(value: MaybeUnresolved): string | null {
  return isResolvedValue(value) ? value : null;
}

export const publicCompanyProfile = {
  startupName: companyConfig.startupName,
  productName: companyConfig.productName,
  canonicalDomain: companyConfig.canonicalDomain,
  websiteUrl: companyConfig.websiteUrl,
  founderPublicName: companyConfig.founderPublicName,
  founderTitle: companyConfig.founderTitle,
  founderPortfolioUrl: companyConfig.founderPortfolioUrl,
  founderFacebookUrl: companyConfig.founderFacebookUrl,
  founderPhone: companyConfig.founderPhone,
  founderContactEmail: companyConfig.founderContactEmail,
  founderGitHubUrl: getPublicValue(companyConfig.founderGitHubUrl),
  founderLinkedInUrl: getPublicValue(companyConfig.founderLinkedInUrl),
  country: companyConfig.country,
  businessEmail: companyConfig.businessEmail,
  publicEmail: companyConfig.publicEmail,
  businessModel: companyConfig.businessModel,
  industry: companyConfig.industry,
  startupStage: companyConfig.startupStage,
  fundingStatus: companyConfig.fundingStatus,
  amountRaised: companyConfig.amountRaised,
  institutionalFunding: companyConfig.institutionalFunding,
  vcBacked: companyConfig.vcBacked,
  teamSize: companyConfig.teamSize,
  productStatus: companyConfig.productStatus,
  demoRetentionHours: companyConfig.demoRetentionHours,
};
