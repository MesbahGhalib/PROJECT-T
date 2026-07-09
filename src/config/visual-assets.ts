export const visualAssets = {
  refinedLogo: {
    src: "/webmayestro-visuals/refined-logo.png",
    alt: "WebMayestro refined logo",
    width: 1200,
    height: 400,
  },
  premiumLogo: {
    src: "/webmayestro-visuals/premium-saas-logo.png",
    alt: "WebMayestro premium SaaS logo",
    width: 1200,
    height: 400,
  },
  heroDashboard: {
    src: "/webmayestro-visuals/hero-dashboard.png",
    alt: "WebMayestro premium AI front desk dashboard visual",
    width: 1376,
    height: 768,
  },
  automationBanner: {
    src: "/webmayestro-visuals/ai-automation-banner.png",
    alt: "WebMayestro AI automation brand banner",
    width: 1376,
    height: 768,
  },
  dashboardPreview: {
    src: "/webmayestro-visuals/dashboard-preview.png",
    alt: "WebMayestro dashboard preview with leads appointments and follow-up metrics",
    width: 1376,
    height: 768,
  },
  leadCaptureForm: {
    src: "/webmayestro-visuals/lead-capture-form.png",
    alt: "Lead capture form turning a visitor inquiry into a business lead",
    width: 1376,
    height: 768,
  },
  leadCaptureFunnel: {
    src: "/webmayestro-visuals/lead-capture-funnel.png",
    alt: "Digital funnel illustration for AI lead capture",
    width: 1024,
    height: 1024,
  },
  appointmentBooking: {
    src: "/webmayestro-visuals/appointment-booking.png",
    alt: "AI powered appointment booking calendar interface",
    width: 1376,
    height: 768,
  },
  followUpAutomation: {
    src: "/webmayestro-visuals/follow-up-automation.png",
    alt: "Follow-up automation dashboard with reminders and re-engagement signals",
    width: 1376,
    height: 768,
  },
  workflowJourney: {
    src: "/webmayestro-visuals/workflow-journey.png",
    alt: "Customer journey from inquiry to AI response appointment booking and dashboard record",
    width: 1376,
    height: 768,
  },
  serviceUseCases: {
    src: "/webmayestro-visuals/service-use-cases.png",
    alt: "Service business use cases for clinics salons coaching centers repair shops and real estate",
    width: 1376,
    height: 768,
  },
  clinicAutomation: {
    src: "/webmayestro-visuals/clinic-ai-automation.png",
    alt: "Clinic AI automation dashboard streamlining patient care and appointments",
    width: 1024,
    height: 1024,
  },
  salonAutomation: {
    src: "/webmayestro-visuals/salon-ai-automation.png",
    alt: "Salon AI automation dashboard for guest bookings and follow-up workflows",
    width: 1024,
    height: 1024,
  },
  coachingAutomation: {
    src: "/webmayestro-visuals/coaching-ai-automation.png",
    alt: "Coaching center AI automation dashboard for student inquiries and enrollment",
    width: 1024,
    height: 1024,
  },
  repairAutomation: {
    src: "/webmayestro-visuals/repair-ai-automation.png",
    alt: "Repair shop AI automation dashboard for service intake and diagnostics",
    width: 1024,
    height: 1024,
  },
  realEstateAutomation: {
    src: "/webmayestro-visuals/real-estate-ai-automation.png",
    alt: "Real estate AI automation dashboard for property lead qualification and viewings",
    width: 1024,
    height: 1024,
  },
  pricingEarlyAccess: {
    src: "/webmayestro-visuals/pricing-early-access.png",
    alt: "Early access and pricing visual for WebMayestro",
    width: 1376,
    height: 768,
  },
  trustSecurity: {
    src: "/webmayestro-visuals/trust-security.png",
    alt: "Trust and security visual for responsible SaaS data handling",
    width: 1376,
    height: 768,
  },
  founderWorkstation: {
    src: "/webmayestro-visuals/founder-workstation.png",
    alt: "Founder built SaaS MVP workstation visual",
    width: 1376,
    height: 768,
  },
} as const;

export type VisualAssetKey = keyof typeof visualAssets;
