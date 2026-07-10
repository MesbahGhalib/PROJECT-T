You are acting as:

* Senior full-stack engineer
* SaaS product architect
* Product designer
* Application security engineer
* Technical SEO specialist
* Accessibility auditor
* Startup-credit application readiness auditor
* CTO responsible for final production quality

Build a production-quality startup website and functional MVP for WebMayestro.

Do not merely produce a plan. Inspect the repository, create the required files, build the application, run tests, fix errors, and prepare it for deployment.

If the repository already contains code:

1. Audit the existing implementation.
2. Preserve useful work.
3. Refactor weak architecture.
4. Remove broken or misleading content.
5. Complete all missing requirements.

If the repository is empty, scaffold the project from scratch.

Do not require an AWS, Azure, Google Cloud, or paid AI account to build, run, test, or deploy the current MVP.

---

# 1. STARTUP IDENTITY

Brand:

WebMayestro

Canonical website:

https://webmayestro.tech

Product:

AI Front Desk Automation System

Product category:

B2B SaaS / AI automation software

Stage:

Bootstrapped, self-funded, pre-seed MVP

Founder public name:

Mesbah Ghalib

Founder legal name:

Do not invent it. Keep it as a configuration value marked MANUAL_ACTION_REQUIRED until confirmed.

Founder portfolio:

https://mesbahghalib.me

Primary business and application email:

[founder@webmayestro.tech](mailto:founder@webmayestro.tech)

Public contact email:

[hello@webmayestro.tech](mailto:hello@webmayestro.tech)

Country:

Bangladesh

Business model:

B2B SaaS

Industry:

AI automation, business productivity, lead management, appointment scheduling, and customer communication software

Funding status:

* Bootstrapped
* Self-funded
* Pre-seed
* Amount raised: $0
* Institutional funding: No
* VC-backed: No
* Team size: 1 founder/developer

Core product positioning:

“WebMayestro helps service businesses capture leads, book appointments, and automate customer follow-ups from one simple dashboard.”

Target users:

* Clinics
* Salons
* Coaching centers
* Repair shops
* Real estate agents
* Local service businesses

Do not invent:

* Legal entity
* Registration number
* Incorporation status
* Business address
* Customer
* Revenue
* Funding
* Investor
* Employee
* Partner
* Office
* Certification
* Testimonial

---

# 2. PRIMARY OBJECTIVE

Build a professional, customer-first, interactive startup website and functional MVP that maximizes WebMayestro’s honest readiness for these programs in this sequence:

1. Kiro AI Startup Credits
2. Microsoft for Startups
3. AWS Activate Founders
4. Google for Startups Cloud Program — Start Tier

The current project must run without accounts from any of those platforms.

AWS, Azure, Google Cloud, and Kiro are future application and migration targets, not current runtime dependencies.

The website must prove:

1. WebMayestro is a real product startup.
2. It owns and develops a software product.
3. The product solves a clear business problem.
4. A working MVP exists.
5. The product has an understandable business model.
6. The founder is identifiable.
7. The website, domain, product, founder, and email are consistent.
8. The MVP has a real end-to-end workflow.
9. Data handling is responsible.
10. The roadmap is honest.
11. Cloud credits would have a legitimate technical purpose.
12. Development is active and credible.

The website must serve customers first. It must not appear to exist mainly to obtain startup credits.

---

# 3. ZERO-COST BUILD REQUIREMENT

The entire current MVP must run using free tiers and open-source tools.

Use:

* Next.js App Router
* TypeScript
* Tailwind CSS
* shadcn/ui
* Supabase free tier
* Vercel free tier
* Cloudflare free DNS and SSL
* Free custom-domain email routing or free mailbox where available
* Deterministic simulated AI responses
* Open-source libraries
* Environment variables

Do not require:

* AWS account
* Azure account
* Google Cloud billing account
* Kiro paid account
* Paid AI API
* Stripe
* Paid email service
* Paid analytics
* Paid monitoring
* Paid database
* Paid image assets
* Paid scheduling service
* Paid hosting
* Payment card during the website-development phase

Do not install AWS, Azure, or Google Cloud SDKs unless they are completely optional, disabled by default, and unnecessary for the MVP.

The project must be fully functional before any cloud-credit application account exists.

Current architecture:

User
→ Vercel-hosted Next.js application
→ Secure server actions or route handlers
→ Supabase free-tier database
→ Isolated demo workflow
→ Demo dashboard

Potential future architecture:

Current application
→ Cloud abstraction layer
→ AWS, Azure, or Google Cloud services after credits are approved and the migration is technically justified

Never claim:

* Powered by AWS
* Built on Azure
* Hosted on Google Cloud
* Kiro-powered product

unless those claims later become factually true.

Use honest language:

* Current MVP stack
* Planned infrastructure evaluation
* Potential future migration
* Subject to approval and technical review

---

# 4. HONESTY RULES

Do not make unsupported claims.

Never claim that WebMayestro is:

* VC-backed
* Funded
* Incorporated
* Registered as a company
* A Microsoft partner
* An AWS partner
* A Google partner
* A Kiro partner
* SOC 2 certified
* ISO certified
* HIPAA compliant
* GDPR certified
* Trusted by named businesses
* Used by a specific number of users
* Revenue-generating
* Operating from a physical office
* Employing a team
* Production-ready for medical records or financial information

Do not use:

* Fake client logos
* Fake testimonials
* Fake reviews
* Fake user counts
* Fake revenue
* Fake funding announcements
* Fake partner badges
* Fake compliance badges
* Fake press mentions
* Fake build dates
* Fake office address
* Fake phone number
* Fake registration number
* Fake countdown timers
* Fake scarcity

Use honest labels:

* Bootstrapped MVP
* Early access
* Beta
* Pilot program
* Demo environment
* Sample data
* Founder-built
* Under development
* Planned

If information is unknown, record it as MANUAL_ACTION_REQUIRED.

---

# 5. CRITICAL POSITIONING RULE

WebMayestro.tech is a product startup website.

It must not look like:

* A freelance portfolio
* A web development agency
* A WordPress agency
* A consultancy
* An outsourcing company
* A mobile app development service
* A generic AI agency
* A client-services business

The founder portfolio is:

https://mesbahghalib.me

Link to it only as the founder’s personal portfolio.

Do not prominently advertise:

* Website-building services
* Client development
* WordPress development
* Freelance services
* Outsourcing
* Consulting packages
* Custom development agency services

WebMayestro must clearly own and develop its AI Front Desk Automation product.

---

# 6. CENTRAL SOURCE OF TRUTH

Create:

`src/config/company.ts`

Use strict TypeScript types.

Include:

* startupName
* productName
* canonicalDomain
* websiteUrl
* founderPublicName
* founderLegalName
* founderPortfolioUrl
* founderGitHubUrl
* founderLinkedInUrl
* foundingDate
* country
* legalStatus
* registeredStartupName
* registeredBusinessAddress
* businessEmail
* publicEmail
* businessModel
* industry
* startupStage
* fundingStatus
* amountRaised
* institutionalFunding
* vcBacked
* teamSize
* productStatus
* plansToSeekVentureFunding
* privacyLastUpdated
* termsLastUpdated
* securityLastUpdated
* dataHandlingLastUpdated
* demoRetentionHours

Unknown information must use:

* TO_BE_CONFIRMED
* MANUAL_ACTION_REQUIRED

Do not display these placeholders publicly.

If a value is unresolved:

1. Omit the unsupported public claim.
2. Add it to `BLOCKERS.md`.
3. Mark the relevant application checklist as MANUAL ACTION REQUIRED or BLOCKER.

Create:

`src/config/product-status.ts`

Control feature status centrally.

Allowed values:

* Operational
* MVP
* Beta
* Under development
* Planned
* Degraded
* Unknown

Do not hardcode status text separately across pages.

---

# 7. TECH STACK

Use:

* Next.js App Router
* TypeScript strict mode
* Tailwind CSS
* shadcn/ui
* Supabase
* Zod
* React Hook Form where useful
* Vitest or Jest
* Playwright
* ESLint
* Prettier
* Vercel-compatible deployment
* Cloudflare-compatible DNS and SSL

Prefer server components.

Use client components only where interactivity requires them.

Do not create a large single-file implementation.

Use:

* Reusable components
* Feature-based folders
* Typed data
* Clear service layers
* Secure server-side mutations
* Central validation
* Shared UI primitives

---

# 8. PUBLIC NAVIGATION

The main navigation must contain only:

* Product
* Demo
* Use Cases
* Pricing
* Updates
* About
* Contact
* Request Early Access CTA

Do not display these prominently in the main navigation:

* Kiro
* Microsoft
* AWS
* Google Cloud
* Startup credits
* Cloud credits
* Funding applications
* Cost control

Footer navigation may contain:

* Product
* Demo
* Use Cases
* Pricing
* Beta
* Roadmap
* Architecture
* Security
* Data Handling
* Status
* Privacy
* Terms
* Contact
* Founder Portfolio

The pages `/cloud-usage` and `/cost-control` must:

* Exist
* Be accessible by direct URL
* Be excluded from the primary navigation
* Use `noindex, nofollow`
* Be excluded from the public sitemap
* Be written for application reviewers
* Avoid making the startup look credit-driven

---

# 9. REQUIRED ROUTES

Public and indexable:

1. `/`
2. `/product`
3. `/demo`
4. `/dashboard-demo`
5. `/use-cases`
6. `/use-cases/clinics`
7. `/use-cases/salons`
8. `/use-cases/coaching-centers`
9. `/use-cases/repair-shops`
10. `/use-cases/real-estate`
11. `/pricing`
12. `/beta`
13. `/roadmap`
14. `/updates`
15. `/architecture`
16. `/security`
17. `/data-handling`
18. `/privacy`
19. `/terms`
20. `/about`
21. `/contact`
22. `/status`

Unlisted and noindex:

23. `/cloud-usage`
24. `/cost-control`

System endpoints or secure server actions:

* `/api/health`
* waitlist submission
* demo-request submission
* contact submission
* demo-session creation
* demo-lead creation
* appointment creation
* follow-up creation
* demo reset

Prefer secure server actions where appropriate.

---

# 10. GLOBAL LAYOUT

Build:

* Professional logo treatment
* Responsive header
* Mobile navigation
* Primary CTA
* Professional footer
* Dark and light theme
* Skip-to-content link
* Visible focus states
* Custom 404 page
* Global error boundary
* Route loading states
* Empty states
* Error states
* Success states
* Accessible toast or inline notifications

Show publicly:

[hello@webmayestro.tech](mailto:hello@webmayestro.tech)

Show where appropriate:

[founder@webmayestro.tech](mailto:founder@webmayestro.tech)

Do not add cookie banners unless the website actually uses tracking that requires consent.

---

# 11. DESIGN DIRECTION

Create a premium modern B2B SaaS experience.

Use:

* Strong typography
* Professional spacing
* Clear visual hierarchy
* Rounded cards
* Subtle gradients
* Product interface previews
* Lightweight micro-interactions
* Responsive dashboards
* Accessible colors
* Consistent design tokens
* Meaningful icons
* Original CSS, SVG, or component-based visuals

Avoid:

* Generic agency templates
* Stock-photo-heavy design
* Excessive gradients
* Excessive glassmorphism
* Heavy animation packages
* Huge empty hero sections
* Fake product screenshots
* Decorative clutter
* Repetitive buzzwords
* AI-generated-looking copy
* Vague claims such as “revolutionize your business”

A first-time visitor must understand the product within five seconds.

---

# 12. HOMEPAGE

Hero headline:

“AI Front Desk Automation for Service Businesses”

Hero subheadline:

“WebMayestro helps service businesses capture leads, book appointments, and automate customer follow-ups from one simple dashboard.”

Primary CTA:

“Request Early Access”

Secondary CTA:

“Try Interactive Demo”

Trust line:

“Bootstrapped MVP · Built for clinics, salons, coaching centers, repair shops, and local service teams”

Homepage sections:

1. Hero
2. Business problems
3. Product solution
4. Interactive demo preview
5. Target use cases
6. Product workflow
7. Functional dashboard preview
8. Roadmap preview
9. Founder credibility
10. Security and data-handling preview
11. Beta CTA
12. Contact CTA

Problems:

* Missed calls outside business hours
* Slow replies to leads
* Manual appointment scheduling
* Lost follow-ups
* Customer information scattered across inboxes, calls, and spreadsheets

Solution cards:

* Lead Capture
* Appointment Booking
* Follow-up Automation
* Customer Dashboard
* Analytics

Do not show fake customer logos.

---

# 13. FUNCTIONAL MVP

The website cannot be only a visual prototype.

Build one genuine end-to-end workflow:

1. Create an anonymous isolated demo session.
2. Select a business type.
3. Submit a sample customer inquiry.
4. Generate a deterministic front-desk response.
5. Save the demo lead in Supabase.
6. Display available appointment slots.
7. Select an appointment.
8. Save the appointment.
9. Generate a deterministic follow-up message.
10. Save the follow-up status.
11. Display all created records in the demo dashboard.
12. Update metrics based on actual session records.
13. Allow the visitor to reset the demo.
14. Prevent access to another visitor’s records.

Display clearly:

“Demo environment using sample data.”

The workflow must function without any paid AI API.

---

# 14. AI PROVIDER ABSTRACTION

Create an AI-provider interface.

Implement:

`DemoAIProvider`

This must be the default provider.

It must:

* Generate deterministic sample replies
* Support each business category
* Work without API keys
* Never make network calls
* Produce predictable testable output

Create an optional future:

`ExternalAIProvider`

It must:

* Remain disabled by default
* Require explicit environment configuration
* Gracefully fall back to DemoAIProvider
* Not be required for build, tests, deployment, or demo

Do not describe deterministic responses as production AI.

---

# 15. BUSINESS-SPECIFIC DEMO RESPONSES

Support:

* Clinic
* Salon
* Coaching center
* Repair shop
* Real estate

For every category provide:

* Example inquiry
* Front-desk response
* Appointment type
* Follow-up message
* Service options

Clinic limitation:

The MVP may handle general inquiries and appointment requests only.

It must not request or store:

* Diagnosis
* Medical records
* Prescription
* Test result
* Health history
* Protected medical information

---

# 16. DEMO SESSION SECURITY

Create secure isolated demo sessions.

Requirements:

* Cryptographically secure session ID
* HttpOnly cookie
* Secure cookie in production
* SameSite protection
* Configurable expiration
* Session ID never trusted from arbitrary client input
* Server-side database queries
* `demo_session_id` on all demo records
* No public unrestricted table reads
* Reset/delete demo-session data
* Expired-record cleanup strategy

Default retention:

24 hours

Keep retention configurable centrally.

One visitor must never be able to read another visitor’s demo data.

---

# 17. DEMO DASHBOARD

Include:

* Total leads
* Booked appointments
* Pending follow-ups
* Conversion rate
* Latest leads
* Upcoming appointments
* Follow-up queue
* Lead source
* Lead status
* Appointment status

Required states:

* Loading
* Empty
* Populated
* Error
* Reset confirmation

Metrics must be calculated from the current session’s real demo records.

Do not hardcode fake business metrics.

---

# 18. FORMS

Implement:

1. Waitlist form
2. Demo request form
3. Contact form

Requirements:

* Server-side Zod validation
* Client-side usability validation
* Name validation
* Email validation
* Email normalization
* URL validation
* Input-length limits
* Business-type validation
* Honeypot protection
* Rate limiting
* Cloudflare Turnstile-ready integration
* Safe development fallback if Turnstile variables are missing
* Consent checkbox where appropriate
* Accessible labels
* Autocomplete attributes
* Loading state
* Success state
* Error state
* Duplicate-submission handling

Do not collect:

* Password
* Card data
* National ID
* Medical records
* Financial records
* Sensitive personal information
* Customer database uploads

Do not expose submissions publicly.

---

# 19. SUPABASE DATABASE

Create versioned SQL migrations.

## waitlist

Fields:

* id UUID primary key
* name
* email
* business_type
* website nullable
* message nullable
* consent boolean
* created_at
* updated_at

## demo_requests

Fields:

* id UUID primary key
* name
* email
* company nullable
* business_type
* use_case
* preferred_time nullable
* status
* consent boolean
* created_at
* updated_at

## contact_messages

Fields:

* id UUID primary key
* name
* email
* subject
* message
* consent boolean
* created_at

## demo_sessions

Fields:

* id UUID primary key
* expires_at
* created_at
* last_activity_at

## demo_leads

Fields:

* id UUID primary key
* demo_session_id foreign key
* customer_name
* email nullable
* phone nullable
* service_needed
* business_type
* status
* source
* created_at
* updated_at

## demo_appointments

Fields:

* id UUID primary key
* demo_session_id foreign key
* lead_id foreign key
* appointment_date
* appointment_time
* service
* status
* created_at
* updated_at

## demo_followups

Fields:

* id UUID primary key
* demo_session_id foreign key
* lead_id foreign key
* type
* message
* status
* scheduled_at nullable
* sent_at nullable
* created_at

## product_updates

Fields:

* id UUID primary key
* title
* slug unique
* summary
* body nullable
* status
* published_at nullable
* created_at
* updated_at

Add:

* Foreign keys
* Indexes
* Check constraints
* Appropriate unique constraints
* Timestamp defaults
* Status constraints
* Cleanup function
* Row Level Security
* Secure policies

Never allow unrestricted public SELECT access to:

* waitlist
* demo_requests
* contact_messages

Use secure server actions or route handlers for sensitive inserts.

---

# 20. ENVIRONMENT VARIABLES

Create `.env.example`.

Public variables:

* NEXT_PUBLIC_SUPABASE_URL
* NEXT_PUBLIC_SUPABASE_ANON_KEY
* NEXT_PUBLIC_SITE_URL
* NEXT_PUBLIC_TURNSTILE_SITE_KEY

Server-only variables:

* SUPABASE_SERVICE_ROLE_KEY
* TURNSTILE_SECRET_KEY

Never expose the service role key.

Never use `NEXT_PUBLIC_` for secrets.

Never add real keys to source control.

The project must still render a clear setup screen or documented fallback when Supabase variables are absent locally.

---

# 21. SECURITY REQUIREMENTS

Implement:

* Content-Security-Policy
* Strict-Transport-Security
* X-Content-Type-Options
* Referrer-Policy
* Permissions-Policy
* Frame protection
* Secure cookies
* Server-side validation
* Output encoding
* Safe errors
* No public stack traces
* CSRF-aware mutations
* Rate limiting
* Abuse protection
* Minimal personal-data logging
* Safe redirects
* Secure external links
* Dependency vulnerability review
* Secret scanning
* No file uploads in MVP unless strictly necessary

Create:

`SECURITY.md`

Include:

* Threat model
* Data boundaries
* Secret handling
* Demo isolation
* Form abuse prevention
* Known limitations
* Future security roadmap

---

# 22. PRIVACY PAGE

Create `/privacy`.

Explain:

* What information is collected
* Why it is collected
* How waitlist data is used
* How demo-request data is used
* How contact data is used
* How temporary demo data is used
* Retention period
* No sale of personal information
* No advertising-data sharing
* Deletion request process
* Contact email
* Last updated date

Use only confirmed operator information.

If WebMayestro is not incorporated, use:

“WebMayestro is currently a founder-operated software project managed by Mesbah Ghalib.”

Do not present generated text as formal legal advice.

---

# 23. TERMS PAGE

Create `/terms`.

Include:

* Beta and early-access nature
* Demo uses sample data
* No guarantee of uninterrupted service
* Features may change
* No sensitive information should be entered
* Acceptable use
* Intellectual property
* Service limitations
* Liability limitations suitable for an MVP
* Contact email
* Last updated date

Do not invent a legal company identity.

---

# 24. DATA-HANDLING PAGE

Create `/data-handling`.

Explain:

* Waitlist data
* Demo-request data
* Contact data
* Temporary demo-session data
* Data not collected
* Retention period
* Deletion process
* Security controls
* Current MVP limitations
* Future security roadmap

---

# 25. SECURITY PAGE

Create `/security`.

Include only truthful statements:

* HTTPS-ready through Cloudflare and Vercel
* Cloudflare Full (Strict) target configuration
* Secure server-side forms
* Minimal data collection
* Temporary demo data
* Demo-session isolation
* Authentication-ready architecture
* Role-based access planned
* Data-deletion request channel
* No sensitive medical or financial records during beta
* Current limitations
* Future milestones

Do not claim regulated-industry compliance.

---

# 26. PRODUCT PAGE

Create `/product`.

Explain:

* Who the product serves
* What problem it solves
* How the workflow works
* Current MVP capabilities
* Planned capabilities
* Beta limitations
* Product screenshots generated from actual demo UI
* Demo CTA
* Early-access CTA

Avoid vague AI claims.

---

# 27. USE-CASE PAGES

Create dedicated pages for:

* Clinics
* Salons
* Coaching centers
* Repair shops
* Real estate

Each must include:

* Typical business problem
* Example inquiry
* WebMayestro workflow
* Expected operational benefit
* Current MVP limitation
* Demo CTA

Do not claim industry-specific compliance.

---

# 28. PRICING PAGE

Use only honest beta pricing:

| Plan | Status | Price |
| Early Access | Open | Free |
| Pilot Partner | Limited | Free during pilot |
| Business Plan | Planned | Coming soon |

Do not show:

* Fake discount
* Fake paid user
* Fake annual savings
* Fake enterprise price
* Fake countdown

---

# 29. BETA PAGE

Explain:

* WebMayestro is in MVP/beta
* Early access is free
* Pilot access is limited by support capacity
* Users may request a demo
* Feedback is welcomed
* Features may change
* No sensitive information should be entered
* Current supported workflows
* Current limitations

---

# 30. ROADMAP

Use central statuses.

Suggested items:

* Startup website
* Waitlist
* Demo-request flow
* Interactive workflow
* Demo dashboard
* Lead capture
* Appointment booking
* Follow-up preview
* Real email automation
* CRM dashboard
* WhatsApp integration
* SMS integration
* Production cloud migration

Do not mark something Operational until tests pass.

---

# 31. UPDATES

Create draft update records:

1. WebMayestro MVP planning started
2. Product website launched
3. Waitlist and demo-request workflow added
4. Interactive front-desk demo added
5. Security, architecture, and cloud-planning documentation added

Do not invent publication dates.

Publicly display only records that have:

* Published status
* Real `published_at` date

---

# 32. ARCHITECTURE PAGE

Create `/architecture`.

Current architecture:

User
→ Next.js frontend
→ Secure server actions
→ Supabase database
→ Isolated demo records
→ Dashboard

Potential future architecture:

Frontend
→ API layer
→ AI workflow
→ Database and storage
→ Email automation
→ Monitoring and logging

Architecture table:

* Frontend: Next.js, TypeScript, Tailwind
* UI: shadcn/ui
* Hosting: Vercel
* Database: Supabase
* Authentication: Supabase/Firebase-ready
* DNS/SSL: Cloudflare
* Forms: secure server actions
* Current AI: deterministic demo provider
* Future AI: optional external provider
* Future cloud: subject to approval and technical evaluation

Create an accessible HTML/CSS/SVG architecture diagram.

---

# 33. CLOUD-USAGE PAGE

Create `/cloud-usage`.

Apply:

* `noindex`
* `nofollow`
* Exclude from sitemap
* Do not link from primary navigation

Explain:

“WebMayestro currently uses a no-cost MVP stack for frontend delivery, database storage, authentication-ready workflows, DNS, and SSL. Approved startup credits would be used to test and migrate suitable workloads toward production-grade infrastructure.”

Current stack:

* Vercel
* Supabase
* Cloudflare
* Free domain email
* Deterministic demo provider

Potential future use:

## Kiro

* Requirements definition
* Specifications
* Development assistance
* Testing
* Documentation
* Refactoring

## Microsoft Azure

* Hosting evaluation
* Monitoring
* Storage
* Eligible AI-service experiments
* Backend evaluation

## AWS

* Backend infrastructure evaluation
* Storage
* Logging
* Event processing
* Monitoring
* AI workload experiments

## Google Cloud

* Cloud functions
* Analytics
* Firebase integration
* Gemini-related experiments
* Monitoring

Do not imply approval, current usage, or partnership.

---

# 34. COST-CONTROL PAGE

Create `/cost-control`.

Apply:

* `noindex`
* `nofollow`
* Exclude from sitemap
* Do not link from main navigation

Include:

* No paid cloud resources before credits are active
* Billing alerts configured before resource creation
* No unused virtual machines
* No unused managed databases
* No unnecessary NAT gateways
* No unreviewed marketplace purchases
* No cryptocurrency mining
* Resource tagging
* Monthly cost review
* Credit-expiry tracking
* Manual resource shutdown
* Kiro usage tracking
* Kiro paid-billing risk after credits
* Azure pay-as-you-go risk
* AWS uncovered-service risk
* Google third-party marketplace risk

Clearly state:

Budget alerts are notifications and do not guarantee a hard spending limit.

Do not promise guaranteed zero billing after future cloud accounts are created.

---

# 35. STATUS PAGE

Create `/status`.

Use actual or honest statuses:

* Operational
* Degraded
* Under development
* Planned
* Unknown

Create `/api/health` to safely check:

* Web application
* Database connection
* Demo workflow
* Form service

Do not expose:

* Credentials
* SQL errors
* Stack traces
* Internal infrastructure details

Do not mark unfinished features Operational.

---

# 36. ABOUT PAGE

Use:

“WebMayestro is built by Mesbah Ghalib, a MERN Stack Developer working with React, Node.js, Express, MongoDB, Firebase, Supabase, and automation-focused web applications.”

Include:

* Founder portfolio
* GitHub placeholder
* LinkedIn placeholder
* Founder email
* Product mission
* Bootstrapped status
* Current MVP status
* Honest operator statement

Do not describe the founder as CEO of an incorporated company unless confirmed.

---

# 37. CONTACT PAGE

Include:

* Contact form
* [hello@webmayestro.tech](mailto:hello@webmayestro.tech)
* [founder@webmayestro.tech](mailto:founder@webmayestro.tech)
* Request Demo CTA
* Join Early Access CTA

Do not add phone number or address unless confirmed.

---

# 38. DOMAIN AND EMAIL DOCUMENTATION

Create:

`docs/EMAIL-DOMAIN-PREFLIGHT.md`

Include manual checks:

* Domain resolves
* HTTPS works
* Canonical domain works
* www redirect works
* MX records
* SPF
* DKIM
* DMARC
* Send test
* Receive test
* Reply test
* Spam-folder test
* [founder@webmayestro.tech](mailto:founder@webmayestro.tech) works
* [hello@webmayestro.tech](mailto:hello@webmayestro.tech) works

State clearly:

Kiro applications must not use Gmail, Outlook, Yahoo, university email, or another freemail address.

Email setup is a later manual action and must not block local website development.

---

# 39. SEO

Implement:

* Unique metadata per page
* Canonical URLs
* Open Graph
* Twitter metadata
* Favicon
* Web manifest
* robots.txt
* sitemap.xml
* Semantic HTML
* Proper heading hierarchy
* Meaningful alt text
* Clean URLs
* Breadcrumbs where useful
* SoftwareApplication or WebApplication structured data
* Honest organization/operator structured data

Exclude from sitemap and index:

* `/cloud-usage`
* `/cost-control`
* Test routes
* Internal routes

Canonical host:

https://webmayestro.tech

Redirect:

https://www.webmayestro.tech
→
https://webmayestro.tech

Use HTTPS-only redirects.

Do not configure Cloudflare protection that blocks normal application-review crawlers.

---

# 40. PERFORMANCE

Target mobile Lighthouse:

* Performance: 90+
* Accessibility: 95+
* Best Practices: 95+
* SEO: 95+

Implement:

* next/image
* next/font
* Minimal client components
* Lazy loading
* Small bundles
* No unnecessary third-party scripts
* Static rendering where appropriate
* Prevent layout shift
* Optimized SVGs
* Reduced animation for low-power devices
* Reduced-motion support

---

# 41. ACCESSIBILITY

Implement:

* Keyboard navigation
* Skip link
* Visible focus
* Semantic landmarks
* Correct form labels
* Error summaries
* Accessible dialogs
* Accessible menus
* Sufficient contrast
* Screen-reader descriptions
* Touch-friendly controls
* No tiny text
* No color-only status indication
* Reduced-motion support

Test key flows with keyboard only.

---

# 42. APPLICATION CONSISTENCY

Create:

`APPLICATION-CONSISTENCY.md`

Include one exact value for:

* Startup name
* Canonical website
* Business email
* Public email
* Founder public name
* Founder legal name
* Founding date
* Country
* Legal status
* Registered startup name
* Registered address
* Product name
* Business model
* Industry
* Stage
* Funding status
* Amount raised
* Institutional funding
* VC-backed status
* Team size
* Product status
* AWS Account ID
* AWS account email
* AWS primary development email
* AWS Activate status
* IAM Identity Center status
* Google Billing ID
* Google billing email
* Microsoft consumer account email
* Venture-funding intention

The following are currently absent and must initially be marked MANUAL ACTION REQUIRED:

* AWS Account ID
* AWS account email verification
* AWS Paid Tier status
* IAM Identity Center status
* Azure account
* Microsoft consumer account verification
* Google Cloud Billing ID
* Cloud billing verification
* Payment-method verification

Do not declare an application ready while an essential field is unresolved.

---

# 43. APPLICATION DOCUMENTS

Create:

* `docs/applications/kiro.md`
* `docs/applications/microsoft.md`
* `docs/applications/aws-activate.md`
* `docs/applications/google-start-tier.md`

Allowed statuses:

* PASS
* FAIL
* MANUAL ACTION REQUIRED
* BLOCKER
* NOT APPLICABLE

Program requirements can change. Include a final manual step in every document:

“Verify all criteria against the current official program documentation immediately before applying.”

---

# 44. KIRO CHECKLIST

Include:

* Apply before AWS Activate
* Website is functional
* No password screen
* No coming-soon page
* Business domain matches website
* Application uses [founder@webmayestro.tech](mailto:founder@webmayestro.tech)
* No freemail
* AWS Account ID recorded
* AWS account creation email matches business email
* AWS primary development email matches
* Startup name consistent
* Founder identity consistent
* Founding date truthful
* Country consistent
* No active AWS Activate credits
* No second pending Kiro application
* IAM Identity Center configured
* Kiro login uses IAM Identity Center
* Credit expiry understood
* Paid-billing risk understood
* Payment method ready when account is later created
* VC-backed answer remains truthful
* Current public VC-backed wording noted as an eligibility risk

Block submission if:

* Website is broken
* Freemail is used
* AWS Account ID is missing
* AWS email does not match
* AWS Activate is already active
* Startup name is inconsistent
* Founding date is inconsistent
* Another Kiro application is pending

All AWS-related items currently remain MANUAL ACTION REQUIRED until the website is finished and the AWS account is created.

---

# 45. MICROSOFT CHECKLIST

Include:

* Product is company-owned software
* B2B product
* Working MVP
* Privately held
* For-profit intention
* Independent
* Not agency
* Not consultancy
* Not development shop
* Not educational institution
* Not government
* Not cryptocurrency mining
* Supported region
* Personal consumer Microsoft account
* Phone verification
* Time zone
* Country
* Address
* Payment method
* Cardholder permission
* Legal startup name where required
* Legal documents where required
* Business address where required
* Investor referral marked absent unless real
* Azure paid-conversion risk understood
* Budget-monitoring plan ready

Azure-related fields remain MANUAL ACTION REQUIRED until the website is completed and the account is created.

---

# 46. AWS ACTIVATE CHECKLIST

Include:

* Kiro application resolved first
* Self-funded
* Early-stage
* Pre-Series B
* Founded within program age limit
* Functional website
* AWS Paid Tier account
* New to Activate credits
* Founders package selected
* No provider Org ID required for Founders
* Startup name consistent
* Domain consistent
* Business email consistent
* Founding date consistent
* AWS details consistent
* Billing enabled
* Ineligible-cost list reviewed
* Route 53 domain registration not assumed covered
* Marketplace purchases not assumed covered
* Training/certification not assumed covered
* Upfront reservation fees not assumed covered
* Crypto mining prohibited
* Budget and credit tracking ready

All AWS-account items remain MANUAL ACTION REQUIRED until later.

---

# 47. GOOGLE START TIER CHECKLIST

Include:

* Digital-native technology startup
* Working MVP
* Clear business model
* Founding date meets current program limit
* Venture-funding intention answered truthfully
* No prior Google credits beyond permitted free trial
* Public functional website
* Website domain matches application email
* Billing-account email matches website domain
* 18-character Billing ID recorded
* Not an agency
* Not a development shop
* Not a consultancy
* Not a nonprofit
* Not an educational institution
* Not government
* Not a personal blog
* Not acquired
* Not public
* Not crypto mining
* Domain email receives verification messages
* Billing account active
* Payment method ready if required
* Third-party marketplace costs not assumed covered
* Application matches consistency document

If the founder does not genuinely plan to seek venture funding, mark the relevant item honestly.

Google account and billing items remain MANUAL ACTION REQUIRED until later.

---

# 48. NO-SPEND OPERATIONS

Create:

`docs/NO-SPEND-OPERATIONS.md`

Explain:

* Current MVP does not need AWS, Azure, or Google Cloud
* Current MVP uses free tiers
* Payment methods may later be required for verification
* No paid cloud resource should be created before credits are active
* Billing alerts should be configured immediately after account creation
* Budget alerts are not hard caps
* Promotional credits may not cover every service
* Automatic conversion to paid billing must be reviewed
* Resources must be stopped before credits expire
* No guaranteed zero-bill claim
* Vercel free-tier limitations
* Supabase free-tier limitations
* Cloudflare free-tier limitations
* Free custom-domain email options
* Resource shutdown procedures
* Expiry reminders

---

# 49. TESTING

Create automated tests.

## Unit tests

Test:

* Company config
* Product-status config
* Validation schemas
* Demo response generator
* Appointment-slot generator
* Dashboard metrics
* Email normalization
* URL validation
* Retention calculation

## Integration tests

Test:

* Waitlist insert
* Demo-request insert
* Contact insert
* Demo-session creation
* Lead creation
* Appointment creation
* Follow-up creation
* Demo reset
* Expired-session cleanup

## End-to-end tests

Test:

* Homepage renders
* All public pages load
* Navigation has no broken links
* Request Early Access flow
* Interactive demo
* Dashboard displays created data
* Different sessions cannot access each other
* Waitlist validation
* Contact validation
* Demo-request validation
* Legal pages exist
* noindex pages use correct metadata
* Sitemap excludes noindex pages
* Mobile navigation
* Keyboard navigation
* Custom 404
* Health endpoint does not leak secrets

## Security tests

Verify:

* No service-role key in client bundle
* No secrets in generated HTML
* Public users cannot read waitlist data
* Public users cannot read contact data
* Users cannot read another demo session
* Input limits work
* Honeypot works
* Rate limit works
* Invalid session IDs fail safely

---

# 50. QUALITY GATES

Before completion, run:

* Install dependencies
* TypeScript check
* ESLint
* Formatting check
* Unit tests
* Integration tests
* Playwright tests
* Production build
* Broken-link scan
* Accessibility scan
* Lighthouse audit
* Secret scan
* Dependency audit

Do not mark complete if the production build fails.

Fix errors rather than only documenting them.

If external credentials prevent a check, mark:

MANUAL ACTION REQUIRED

---

# 51. REQUIRED DOCUMENTATION

Generate:

1. `README.md`
2. `.env.example`
3. `BLOCKERS.md`
4. `APPLICATION-CONSISTENCY.md`
5. `DEPLOYMENT-PREFLIGHT.md`
6. `SECURITY.md`
7. `docs/EMAIL-DOMAIN-PREFLIGHT.md`
8. `docs/NO-SPEND-OPERATIONS.md`
9. `docs/DATA-RETENTION.md`
10. `docs/applications/kiro.md`
11. `docs/applications/microsoft.md`
12. `docs/applications/aws-activate.md`
13. `docs/applications/google-start-tier.md`
14. Supabase SQL migrations
15. Demo seed data

README must include:

* Project overview
* Product purpose
* Tech stack
* Local setup
* Environment variables
* Supabase setup
* Migration commands
* Seed instructions
* Testing commands
* Production build
* Vercel deployment
* Cloudflare DNS setup
* Cloudflare Full (Strict) note
* Domain-email checklist
* Current no-cost architecture
* Future application sequence
* Known limitations
* Security limitations

---

# 52. BLOCKERS DOCUMENT

`BLOCKERS.md` must initially list:

* Founder legal name
* Truthful founding date
* Legal status
* Registered startup name
* Registered business address
* GitHub URL
* LinkedIn URL
* Domain-email setup
* Email deliverability
* AWS Account ID
* AWS account email
* AWS primary development email
* AWS Paid Tier status
* AWS Activate status
* IAM Identity Center status
* Kiro application status
* Microsoft consumer account
* Azure account
* Azure payment verification
* Google Cloud account
* Google Billing ID
* Google billing email
* Payment-card verification
* Venture-funding intention

Missing cloud accounts are not website-build blockers.

They are later application blockers only.

---

# 53. DEPLOYMENT PREFLIGHT

Create `DEPLOYMENT-PREFLIGHT.md`.

Include checkboxes:

* Canonical domain connected
* HTTPS valid
* Cloudflare Full (Strict)
* www redirect
* HTTP-to-HTTPS redirect
* Public access
* No password page
* No coming-soon page
* No crawler-blocking challenge
* All routes load
* Forms work in production
* Supabase migrations applied
* RLS verified
* Demo isolation verified
* Demo retention configured
* Business email sends
* Business email receives
* Reply works
* MX verified
* SPF verified
* DKIM verified
* DMARC verified
* Sitemap verified
* robots.txt verified
* noindex pages verified
* Mobile tested
* Accessibility tested
* No placeholder content
* No fake claims
* No broken links
* No exposed secrets
* Production build passed
* Consistency reviewed

---

# 54. CONTENT STYLE

Copy must be:

* Human
* Clear
* Specific
* Direct
* Professional
* Customer-focused
* Credible

Avoid:

* “Revolutionary”
* “Game-changing”
* “Cutting-edge” without evidence
* Repeated “seamless”
* Empty AI buzzwords
* Long generic paragraphs
* Robotic wording
* Excessive superlatives

Every major section should answer at least one:

* What problem is being solved?
* Who is it for?
* How does it work?
* What can users do now?
* What is still planned?
* Why trust the founder?
* What data is collected?
* What are the beta limitations?

---

# 55. EXECUTION PHASES

Execute in this order.

## Phase 1 — Repository audit

* Inspect files
* Detect framework
* Detect versions
* Identify useful code
* Identify broken code
* Identify security risks
* Create a brief implementation plan
* Start implementation

## Phase 2 — Foundation

* Next.js
* TypeScript strict mode
* Tailwind
* shadcn/ui
* Central config
* Layout
* Navigation
* Footer
* Theme
* Metadata
* Security headers

## Phase 3 — Public website

Build:

* Homepage
* Product
* Use cases
* Pricing
* Beta
* About
* Contact
* Roadmap
* Updates
* Architecture
* Security
* Data handling
* Privacy
* Terms
* Status

## Phase 4 — Supabase

Build:

* Migrations
* Tables
* Constraints
* RLS
* Server client
* Forms
* Validation
* Abuse protection

## Phase 5 — Functional demo

Build:

* Demo session
* Business selector
* Lead workflow
* Appointment workflow
* Follow-up workflow
* Dashboard
* Reset
* Isolation
* Retention

## Phase 6 — Application support

Build:

* Cloud Usage
* Cost Control
* Consistency document
* Application checklists
* Blockers document
* No-spend guide
* Email preflight

## Phase 7 — Testing

Run:

* Unit tests
* Integration tests
* E2E tests
* Accessibility checks
* Performance checks
* SEO checks
* Security checks
* Broken-link checks

## Phase 8 — Final audit

Produce a final table:

* Requirement
* Status
* Evidence or file path
* Remaining manual action
* Blocking status

Use only:

* PASS
* FAIL
* MANUAL ACTION REQUIRED
* BLOCKER
* NOT APPLICABLE

Do not claim application readiness while a blocker remains.

---

# 56. FINAL ACCEPTANCE CHECKLIST

Do not finish until these are implemented or marked as manual actions:

* Product-first identity
* No agency positioning
* Functional public website
* No password page
* No coming-soon page
* Canonical domain setup
* Domain email displayed
* Central company config
* Honest founder identity
* Honest funding status
* Real working MVP
* Supabase persistence
* Secure demo isolation
* Waitlist form
* Demo-request form
* Contact form
* Interactive demo
* Demo dashboard
* Product page
* Use-case pages
* Pricing
* Beta
* Roadmap
* Updates
* Architecture
* Security
* Data handling
* Privacy
* Terms
* Status
* Cloud Usage
* Cost Control
* noindex application pages
* SQL migrations
* RLS
* Server validation
* Abuse protection
* Security headers
* Data retention
* SEO
* Sitemap
* robots.txt
* Accessibility
* Mobile responsiveness
* Performance targets
* Automated tests
* Production build
* README
* Blockers report
* Consistency report
* Deployment preflight
* Kiro checklist
* Microsoft checklist
* AWS checklist
* Google checklist
* No fake customers
* No fake testimonials
* No fake partners
* No fake funding
* No fake legal status
* No fake compliance
* No exposed secrets
* No paid API requirement
* Vercel deployment readiness
* Cloudflare readiness

Build carefully.

Prioritize:

1. Real product functionality
2. Customer trust
3. Honest startup identity
4. Technical integrity
5. Security
6. Accessibility
7. Performance
8. Application consistency
9. Free-tier operation
10. Future migration readiness

Do not prioritize unnecessary complexity over a reliable working MVP.

---

# 57. LUMI FLOATING CHATBOT PET

## Architecture

- Root integration: `src/app/layout.tsx`
- Reusable launcher/pet: `src/components/lumi/lumi-chatbot-pet.tsx`
- Temporary local animation path: `/assets/lottie/lumi-robot.json`
- Asset license/source record:
  `public/assets/lottie/LUMI-ROBOT-LICENSE.md`
- Lottie runtime: `@lottiefiles/dotlottie-web`

`LumiChatbotPet` is an isolated client component. It owns only the floating
launcher, animation lifecycle, and lightweight non-modal panel shell. It does
not call a model provider, n8n, Supabase, or a chatbot API.

The future grounded chat implementation must replace the panel body through the
`renderPanel` prop or connect an approved chat UI to the existing launcher. Do
not put provider keys, n8n URLs, model logic, or backend code in this component.
Follow `docs/LUMI-EXECUTION-CONTRACT.md` for any chat backend work.

## Temporary Asset

The requested LottieFiles animation is a temporary MVP/demo mascot, not a
permanent WebMayestro brand asset. The source page states that it is available
under the Lottie Simple License:

```text
https://lottiefiles.com/free-animation/ai-robot-vector-art-uD5dnmVYlT
```

Store the manually downloaded JSON at:

```text
public/assets/lottie/lumi-robot.json
```

Do not hotlink that page or any LottieFiles CDN asset in production. If the
local asset is unavailable, the launcher intentionally shows an accessible
static robot fallback instead of loading a remote asset.

## Acceptance Criteria

- [x] Fixed bottom-right, non-blocking launcher layer is added globally.
- [x] Launcher shows an `Ask Lumi` greeting bubble.
- [x] Click/tap opens the Lumi panel; the close button and Escape close it.
- [x] Launcher has hover/focus bounce behavior and keyboard labels.
- [x] Responsive sizes keep the panel inside mobile viewports.
- [x] Reduced-motion users receive the static fallback instead of a looping
  animation.
- [x] No audio, 3D, Spline, direct n8n, or model-provider dependency exists in
  the launcher layer.
- [x] Lottie runtime is loaded after hydration and the canvas is cleaned up when
  the component unmounts.
- [x] Asset source/license and replacement boundary are recorded in the repo.
- [ ] Download the approved Lottie JSON and place it at
  `public/assets/lottie/lumi-robot.json`; automated download was blocked by
  LottieFiles Cloudflare protection in this environment.
