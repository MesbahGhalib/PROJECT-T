export interface UseCaseContent {
  slug:
    | "clinics"
    | "salons"
    | "coaching-centers"
    | "repair-shops"
    | "real-estate";
  title: string;
  shortLabel: string;
  audience: string;
  problem: string;
  exampleInquiry: string;
  workflow: string[];
  benefit: string;
  limitation: string;
}

export const homepageProblems = [
  "Missed calls outside business hours",
  "Slow replies to leads",
  "Manual appointment scheduling",
  "Lost follow-ups",
  "Customer information scattered across inboxes, calls, and spreadsheets",
] as const;

export const homepageSolutions = [
  "Lead Capture",
  "Appointment Booking",
  "Follow-up Automation",
  "Customer Dashboard",
  "Analytics",
] as const;

export const workflowSteps = [
  "Capture a customer inquiry through the website or outreach channel.",
  "Turn the inquiry into a lead with a clear business context.",
  "Guide the customer toward an appointment or next-step response.",
  "Track the follow-up status in one founder-friendly workflow.",
] as const;

export const useCases: UseCaseContent[] = [
  {
    slug: "clinics",
    title: "Clinics",
    shortLabel: "Clinics",
    audience: "Private clinics and appointment-based healthcare front desks",
    problem:
      "Clinic teams often lose general appointment requests when staff are away from the phone or managing in-person visitors.",
    exampleInquiry:
      "Hi, I need to book a general consultation for next week. What appointment times are available?",
    workflow: [
      "Collect the visitor name, contact information, and general appointment intent.",
      "Offer available appointment windows for non-sensitive inquiries.",
      "Confirm the selected time and store a follow-up reminder.",
    ],
    benefit:
      "Fewer missed inquiries and a cleaner front-desk workflow for non-sensitive appointment requests.",
    limitation:
      "The MVP handles general inquiries and appointment requests only. It does not request or store diagnoses, medical records, prescriptions, test results, health history, or protected medical information.",
  },
  {
    slug: "salons",
    title: "Salons",
    shortLabel: "Salons",
    audience:
      "Beauty salons and personal-care teams with appointment-driven revenue",
    problem:
      "Salon teams lose bookings when social messages, calls, and recurring customer requests arrive faster than staff can reply.",
    exampleInquiry:
      "Can I book a hair color appointment this Friday afternoon, and how long should I expect it to take?",
    workflow: [
      "Turn the inquiry into a lead with a requested service.",
      "Offer appointment options that match the requested service type.",
      "Queue an automated reminder and follow-up after the booking.",
    ],
    benefit:
      "Faster booking responses and fewer gaps between inquiry, appointment, and reminder.",
    limitation:
      "The MVP does not yet support live calendar sync, staff assignment, or payment collection.",
  },
  {
    slug: "coaching-centers",
    title: "Coaching Centers",
    shortLabel: "Coaching Centers",
    audience:
      "Education and coaching businesses managing discovery calls and enrollment inquiries",
    problem:
      "Coaching operators often juggle class questions, callback requests, and lead follow-ups across fragmented channels.",
    exampleInquiry:
      "I want to know if your IELTS coaching program has weekend sessions and how I can book a consultation.",
    workflow: [
      "Capture the inquiry with the requested program interest.",
      "Share the next available consultation or callback slot.",
      "Store the lead and follow-up status for later outreach.",
    ],
    benefit:
      "A more consistent intake workflow for discovery calls and enrollment conversations.",
    limitation:
      "The MVP does not yet include student portals, recurring schedules, or payment workflows.",
  },
  {
    slug: "repair-shops",
    title: "Repair Shops",
    shortLabel: "Repair Shops",
    audience:
      "Local repair shops handling intake requests and diagnostic bookings",
    problem:
      "Repair shops lose potential jobs when incoming service requests sit unanswered or never become scheduled appointments.",
    exampleInquiry:
      "My laptop screen is flickering. Can I bring it in tomorrow for an inspection?",
    workflow: [
      "Capture the repair inquiry with device or service category details.",
      "Offer intake or diagnostic appointment slots.",
      "Track the lead through booking and follow-up.",
    ],
    benefit:
      "More organized service intake and clearer next-step communication for local customers.",
    limitation:
      "The MVP does not yet estimate pricing, parts availability, or technician workloads.",
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    shortLabel: "Real Estate",
    audience:
      "Real-estate agents and brokers coordinating lead follow-up and viewing requests",
    problem:
      "Real-estate teams often miss viewing requests and lead follow-ups when inquiries arrive after hours or through scattered channels.",
    exampleInquiry:
      "I want to schedule a viewing for the two-bedroom apartment you listed this weekend. Is Saturday available?",
    workflow: [
      "Capture the inquiry with the property interest.",
      "Offer a viewing slot or callback option.",
      "Keep the lead and follow-up queue visible in one workflow.",
    ],
    benefit:
      "A clearer path from property inquiry to scheduled viewing and follow-up.",
    limitation:
      "The MVP does not yet include MLS integrations, document handling, or offer management.",
  },
];

export const betaHighlights = [
  "WebMayestro is in MVP/beta.",
  "Early access is free.",
  "Pilot access is limited by support capacity.",
  "Users may request a demo.",
  "Feedback is welcomed.",
  "Features may change.",
  "No sensitive information should be entered.",
] as const;

export const currentSupportedWorkflows = [
  "Waitlist, demo-request, and contact forms",
  "Interactive front-desk demo with sample inquiry and appointment flow",
  "Demo dashboard with lead, appointment, and follow-up records",
  "Public product, roadmap, security, legal, and application-support pages",
] as const;

export const currentLimitations = [
  "Production form submissions require configured Supabase and Cloudflare Turnstile credentials",
  "Demo records are sample data and are not production customer accounts",
  "No real email automation yet",
  "No production CRM dashboard yet",
] as const;

export interface UpdateRecord {
  slug: string;
  title: string;
  summary: string;
  status: "draft" | "published";
  publishedAt: string | null;
}

export const updateRecords: UpdateRecord[] = [
  {
    slug: "mvp-planning-started",
    title: "WebMayestro MVP planning started",
    summary:
      "Initial execution planning, repository audit, and product scope definition were prepared for the founder-built MVP.",
    status: "draft",
    publishedAt: null,
  },
  {
    slug: "product-website-launched",
    title: "Product website launched",
    summary:
      "The public website includes product, pricing, roadmap, architecture, legal, and status pages for the current MVP.",
    status: "draft",
    publishedAt: null,
  },
  {
    slug: "waitlist-and-demo-request-workflow-added",
    title: "Waitlist and demo-request workflow added",
    summary:
      "Waitlist, demo-request, and contact workflows are implemented with validation and server-side handling.",
    status: "draft",
    publishedAt: null,
  },
  {
    slug: "interactive-front-desk-demo-added",
    title: "Interactive front-desk demo added",
    summary:
      "The interactive demo walks visitors through inquiry capture, appointment booking, follow-up generation, and dashboard review.",
    status: "draft",
    publishedAt: null,
  },
  {
    slug: "security-architecture-and-cloud-planning-docs-added",
    title: "Security, architecture, and cloud-planning documentation added",
    summary:
      "The website documents the current zero-cost architecture, public security posture, and future cloud-evaluation plan.",
    status: "draft",
    publishedAt: null,
  },
];
