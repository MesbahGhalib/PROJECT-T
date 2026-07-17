export type WordPressPortfolioCategory = "ecommerce" | "service";

export interface WordPressPortfolioItem {
  id: string;
  title: string;
  category: WordPressPortfolioCategory;
  industry: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
}

export interface LivePortfolioLink {
  title: string;
  url: string;
  focus: string;
  summary: string;
}

export const wordpressPortfolioItems: WordPressPortfolioItem[] = [
  {
    id: "luxury-accessories-store",
    title: "Luxury Accessories Store",
    category: "ecommerce",
    industry: "Fashion commerce",
    summary:
      "A premium WooCommerce-style storefront with strong hero merchandising and category-led shopping paths.",
    imageSrc:
      "/webmayestro-visuals/wordpress-portfolio/ecommerce-luxury-accessories.webp",
    imageAlt: "Luxury accessories ecommerce homepage preview",
  },
  {
    id: "sports-products-store",
    title: "Sports Products Store",
    category: "ecommerce",
    industry: "Sports retail",
    summary:
      "A product-focused shop layout built around seasonal promotion, best sellers, and fast product discovery.",
    imageSrc:
      "/webmayestro-visuals/wordpress-portfolio/ecommerce-sports-products.webp",
    imageAlt: "Sports products ecommerce homepage preview",
  },
  {
    id: "organic-grocery-store",
    title: "Organic Grocery Store",
    category: "ecommerce",
    industry: "Grocery commerce",
    summary:
      "A fresh grocery storefront with visual product categories, offer sections, and a clean purchase journey.",
    imageSrc:
      "/webmayestro-visuals/wordpress-portfolio/ecommerce-organic-grocery.webp",
    imageAlt: "Organic grocery ecommerce homepage preview",
  },
  {
    id: "modern-furniture-store",
    title: "Modern Furniture Store",
    category: "ecommerce",
    industry: "Home goods",
    summary:
      "A minimal furniture shop concept with product storytelling and spacious catalog presentation.",
    imageSrc:
      "/webmayestro-visuals/wordpress-portfolio/ecommerce-modern-furniture.webp",
    imageAlt: "Modern furniture ecommerce homepage preview",
  },
  {
    id: "builder-group-service",
    title: "Builder Group Website",
    category: "service",
    industry: "Construction",
    summary:
      "A service-business landing page with a strong hero, trust sections, and lead-generation structure.",
    imageSrc:
      "/webmayestro-visuals/wordpress-portfolio/service-builder-group.webp",
    imageAlt: "Builder group WordPress service website preview",
  },
  {
    id: "ebus-travel-service",
    title: "Ebus Travel Website",
    category: "service",
    industry: "Transport service",
    summary:
      "A transport-service layout designed to present routes, service details, gallery content, and contact paths.",
    imageSrc:
      "/webmayestro-visuals/wordpress-portfolio/service-ebus-travel.webp",
    imageAlt: "Ebus travel WordPress service website preview",
  },
  {
    id: "gym-studio-service",
    title: "Gym Studio Website",
    category: "service",
    industry: "Fitness service",
    summary:
      "A bold fitness website concept with high-contrast visuals, service positioning, and conversion-focused CTAs.",
    imageSrc:
      "/webmayestro-visuals/wordpress-portfolio/service-gym-studio.webp",
    imageAlt: "Gym studio WordPress service website preview",
  },
  {
    id: "plumber-service",
    title: "Plumber Service Website",
    category: "service",
    industry: "Home service",
    summary:
      "A practical service page for plumbing requests with clear problem framing and appointment-oriented CTAs.",
    imageSrc:
      "/webmayestro-visuals/wordpress-portfolio/service-plumber-template.webp",
    imageAlt: "Plumber service WordPress website preview",
  },
];

export const livePortfolioLinks: LivePortfolioLink[] = [
  {
    title: "Vital Guard Pharma",
    url: "https://vitalguardpharma.com/",
    focus: "Healthcare commerce",
    summary:
      "A live pharmacy-focused website with product and brand presentation for a healthcare audience.",
  },
  {
    title: "MOTIFLUX",
    url: "https://www.motiflux.music/",
    focus: "Music platform",
    summary:
      "A live music-focused website with a branded digital experience and direct audience entry point.",
  },
  {
    title: "DXB Industries",
    url: "https://dxb-industries.com/",
    focus: "Industrial business",
    summary:
      "A live corporate website for presenting industrial services, credibility, and business information.",
  },
  {
    title: "Udrive 242",
    url: "https://udrive242.com/",
    focus: "Mobility service",
    summary:
      "A live service website structured around vehicle-related customer intent and clear browsing paths.",
  },
  {
    title: "Truxio",
    url: "https://truxio.com/",
    focus: "Logistics product",
    summary:
      "A live logistics-oriented website with product positioning and direct business-facing communication.",
  },
];
