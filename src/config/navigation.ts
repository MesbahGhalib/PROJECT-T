import { publicCompanyProfile } from "@/config/company";

export interface NavItem {
  label: string;
  href: string;
}

export const mainNavItems: NavItem[] = [
  { label: "Product", href: "/product" },
  { label: "Demo", href: "/demo" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Pricing", href: "/pricing" },
  { label: "Updates", href: "/updates" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

export const footerNavItems: NavItem[] = [
  { label: "Product", href: "/product" },
  { label: "Demo", href: "/demo" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Pricing", href: "/pricing" },
  { label: "Beta", href: "/beta" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Architecture", href: "/architecture" },
  { label: "Security", href: "/security" },
  { label: "Data Handling", href: "/data-handling" },
  { label: "Status", href: "/status" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
  {
    label: "Founder Portfolio",
    href: publicCompanyProfile.founderPortfolioUrl,
  },
];

export const primaryCta = {
  label: "Request Early Access",
  href: "/beta#early-access-form",
};

export const signedOutAuthCta = {
  label: "Login",
  href: "/login",
};

export const signedInAuthCta = {
  label: "Dashboard",
  href: "/app",
};
