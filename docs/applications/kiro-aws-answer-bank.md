# Kiro And AWS Application Answer Bank

Use these answers as a controlled source. Adapt only for a portal's character
limit. Replace bracketed fields only with founder-confirmed evidence.

## Identity fields

| Field               | Approved answer                                    |
| ------------------- | -------------------------------------------------- |
| Startup name        | WebMayestro                                        |
| Product             | AI Front Desk Automation System                    |
| Founder public name | Mesbah Ghalib                                      |
| Country             | Bangladesh                                         |
| Business model      | B2B SaaS                                           |
| Stage               | Bootstrapped, self-funded, pre-seed MVP            |
| Funding             | $0 raised; no institutional funding; not VC-backed |
| Team                | One founder/developer                              |
| Website             | https://webmayestro.tech                           |
| Application email   | founder@webmayestro.tech                           |
| Founder legal name  | [FOUNDER CONFIRMATION REQUIRED]                    |
| Founding date       | [FOUNDER CONFIRMATION REQUIRED]                    |
| Legal status        | [FOUNDER CONFIRMATION REQUIRED]                    |
| AWS Account ID      | [AWS ACCOUNT REQUIRED]                             |

## One-sentence description

WebMayestro is a B2B SaaS MVP that helps service businesses capture inquiries,
guide customers to appointments, and keep follow-ups visible from one dashboard.

## 50-word product description

WebMayestro is a founder-built AI front desk automation MVP for clinics, salons,
coaching centers, repair shops, real-estate agents, and local service teams. It
demonstrates inquiry capture, deterministic front-desk responses, appointment
booking, follow-up generation, and an isolated session dashboard without
requiring a paid AI provider.

## 100-word product description

WebMayestro helps service businesses reduce missed inquiries and fragmented
front-desk work. The current MVP supports an end-to-end sample workflow: a
visitor selects a business category, submits a general inquiry, receives a
deterministic response, books an appointment, generates a follow-up, and reviews
session-scoped records and metrics in a dashboard. The application is built with
Next.js, TypeScript, Supabase, Vercel, and Cloudflare-compatible controls. It is
bootstrapped, self-funded, pre-seed, and operated by one founder/developer.
Production cloud expansion is planned only after credits are approved and each
workload passes technical and cost review.

## Problem

Service businesses can lose potential customers when inquiries arrive outside
business hours, replies are delayed, appointment scheduling is manual, and
follow-ups are scattered across calls, messages, inboxes, and spreadsheets.

## Solution

WebMayestro provides one workflow for inquiry capture, appointment selection,
follow-up preparation, and operational visibility. The current MVP proves this
workflow using deterministic sample responses and temporary session-isolated
data. It does not claim production email automation, regulated-data compliance,
or a mature multi-tenant CRM.

## Target market

Initial users are appointment-driven clinics handling only general inquiries,
salons, coaching centers, repair shops, real-estate agents, and other local
service businesses. The product is B2B SaaS, not an agency, consultancy, or
custom-development service.

## Current stage and traction

WebMayestro is a working founder-built MVP/beta. Current evidence is product and
engineering evidence rather than commercial traction: a public product website,
a complete local end-to-end workflow, 60 unit/integration tests, 66
cross-browser E2E/accessibility checks, a passing production build, and
documented security and data-handling controls. No customers, revenue, funding,
or partnerships are claimed.

## Differentiation

The MVP focuses on a narrow operational journey—lead inquiry to appointment to
follow-up—rather than presenting a generic chatbot. Business-specific response
patterns, session-isolated demo records, transparent limitations, and a
zero-cost deterministic provider make the workflow testable before paid AI or
cloud services are introduced.

## Business model

WebMayestro plans a B2B SaaS model. Early access and limited pilot access are
currently free. A paid business plan is planned but no price, revenue, paid
customer, conversion, or launch date is claimed.

## Founder capability

Mesbah Ghalib is a MERN Stack Developer working with React, Node.js, Express,
MongoDB, Firebase, Supabase, and automation-focused web applications. The
current product, website, demo workflow, tests, security controls, and
application documentation are founder-built.

## Why Kiro

Kiro would be evaluated as a development-productivity tool for requirements,
specifications, implementation assistance, test coverage, documentation, and
refactoring. Credits would help maintain disciplined product delivery while the
founder validates the MVP. WebMayestro does not currently claim that the product
is Kiro-powered or that credits have been approved.

## Why AWS Activate

AWS credits would support evaluation of production workloads after the existing
MVP and canonical deployment are verified. Candidate workloads include backend
services, object storage, event processing, monitoring, logging, scheduled
automation, and eligible AI experiments. No AWS migration will be performed
solely to consume credits; every workload requires a security, reliability, and
cost justification.

## Phased AWS technical plan

### Phase A — baseline and guardrails, months 0-2

- Establish account ownership, IAM Identity Center, least-privilege roles,
  budgets, alerts, tags, CloudTrail/account logging where eligible, and an
  expiry calendar.
- Keep the existing Vercel/Supabase MVP operational while evaluating AWS.
- Define rollback and data-export paths before creating application workloads.

### Phase B — bounded production experiments, months 2-5

- Evaluate event-driven follow-up scheduling and background processing.
- Evaluate storage and retention needs for non-sensitive application artifacts.
- Add monitoring and structured operational logs with minimal personal data.
- Compare reliability, latency, maintenance effort, and uncovered cost against
  the current stack.

### Phase C — justified workload migration, months 5-9

- Migrate only workloads that meet documented technical and cost thresholds.
- Test eligible AI services only with synthetic or non-sensitive data.
- Maintain provider abstraction and a rollback path.
- Stop experiments that do not demonstrate a clear operational benefit.

### Phase D — stabilization and expiry, months 9-12

- Review usage, security, costs, and credit coverage monthly.
- Export required data and remove unused resources.
- Decide whether each workload is affordable without promotional credits.
- Shut down uncovered or unjustified resources before expiry.

## Technical success metrics

These are engineering targets, not claims of current achievement:

- All production health checks remain healthy during an agreed observation
  window.
- Cross-session data isolation continues to pass.
- No service-role secret appears in public assets.
- Background jobs are idempotent and observable.
- Recovery and rollback procedures are tested.
- Every resource has an owner, environment, purpose, and expiry tag.
- Monthly forecast and uncovered spend are reviewed.
- No workload remains solely because credits are available.

## Cost-control answer

WebMayestro will not create paid cloud resources before credits and account
controls are active. The founder will configure budgets and alerts, tag every
resource, review credit coverage monthly, avoid unreviewed marketplace
purchases and unnecessary always-on infrastructure, and stop resources before
credits expire. Budget alerts are notifications, not hard spending limits, and
credits are not assumed to cover every service.

## Security and data answer

The MVP minimizes personal data, uses server-side validation, fail-closed
production configuration, security headers, temporary demo retention, and
session-scoped database access. The clinic workflow accepts general inquiries
and appointment requests only; it must not collect medical records or protected
health information. Regulated-industry compliance is not claimed.

## Why now

The core workflow, product positioning, architecture, tests, and operating
controls are documented. The next step is to validate production persistence,
domain email, operational reliability, and bounded cloud experiments without
committing the startup to premature fixed infrastructure costs.

## Twelve-month milestones

| Period      | Truthful milestone                                                                                   |
| ----------- | ---------------------------------------------------------------------------------------------------- |
| Months 0-2  | Canonical production deployment, durable database, email/domain verification, pilot feedback process |
| Months 2-4  | Production monitoring, background-workflow experiment, operational metrics baseline                  |
| Months 4-6  | Limited pilot workflow improvements and CRM/dashboard iteration                                      |
| Months 6-9  | Evaluate eligible AI and event-processing workloads using non-sensitive data                         |
| Months 9-12 | Reliability/cost review, retain justified workloads, shut down unused experiments                    |

Milestones are plans, not promises of customers, revenue, fundraising, or
specific cloud-service adoption.

## Reviewer risk answers

| Question                                   | Approved response                                                                                                    |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| Is this an agency?                         | No. WebMayestro owns and develops a B2B SaaS product. The founder portfolio is separate.                             |
| Is the startup funded?                     | No. It is bootstrapped and self-funded; amount raised is $0.                                                         |
| Is it incorporated?                        | [Answer only after legal status is confirmed.]                                                                       |
| Does it have customers or revenue?         | No such claim is currently made.                                                                                     |
| Is it already using AWS?                   | No current AWS production usage is claimed. AWS is a future evaluation target.                                       |
| Is it compliant with HIPAA/SOC 2/ISO/GDPR? | No certification or regulated-industry compliance is claimed.                                                        |
| Why are credits needed?                    | To evaluate bounded production infrastructure and eligible experiments with cost controls after the MVP is verified. |
| What happens after credits?                | Keep only technically justified and affordable workloads; stop or migrate the rest before expiry.                    |

## Prohibited edits

Do not add customer logos, testimonials, user counts, revenue, investors,
funding, incorporation, registration, addresses, partnerships, certifications,
compliance, AWS usage, Kiro usage, or approval claims without verifiable
evidence.
