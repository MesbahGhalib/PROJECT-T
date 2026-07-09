# Application Evidence Pack

Use this file to assemble verifiable evidence for Kiro and AWS Activate. It is
not an approval guarantee and must never contain invented facts.

Portal-ready narratives are maintained in
`docs/applications/kiro-aws-answer-bank.md`. Evidence status is maintained in
`docs/applications/evidence-index.md`.

## Product evidence

| Claim                                   | Evidence                                                                |
| --------------------------------------- | ----------------------------------------------------------------------- |
| WebMayestro owns a B2B software product | Product-first public website and `src/config/company.ts`                |
| A working MVP exists                    | Inquiry, booking, follow-up, dashboard, reset, and isolation E2E tests  |
| Product serves service businesses       | Homepage, product page, and five use-case pages                         |
| Current AI does not require paid APIs   | Deterministic `DemoAIProvider` and tests                                |
| Data handling is documented             | Privacy, terms, security, data-handling, and retention pages/docs       |
| Development quality is credible         | CI workflow, production build, 60 unit/integration tests, 66 E2E checks |
| Cloud credits have a legitimate use     | `/cloud-usage`, `/architecture`, and no-spend operations plan           |

## Truthful startup facts

- Startup: WebMayestro
- Product: AI Front Desk Automation System
- Founder public name: Mesbah Ghalib
- Country: Bangladesh
- Business model: B2B SaaS
- Stage: bootstrapped, self-funded, pre-seed MVP
- Amount raised: $0
- Institutional funding: no
- VC-backed: no
- Team: one founder/developer

Founder legal name, founding date, legal status, registered name/address, and
venture-funding intention must be copied only from founder-confirmed records.

## Reviewer links

- Canonical website: `https://webmayestro.tech`
- Interactive demo: `https://webmayestro.tech/demo`
- Architecture: `https://webmayestro.tech/architecture`
- Security: `https://webmayestro.tech/security`
- Data handling: `https://webmayestro.tech/data-handling`
- Status: `https://webmayestro.tech/status`
- Reviewer cloud plan: `https://webmayestro.tech/cloud-usage`
- Cost controls: `https://webmayestro.tech/cost-control`

Do not submit until these canonical links resolve publicly and the demo smoke
test passes.

## Kiro submission gate

All items must be supported by external evidence:

- AWS Account ID recorded
- AWS creation and primary-development emails match the business identity
- IAM Identity Center configured and used for Kiro
- No active AWS Activate credits
- No other pending Kiro application
- Truthful founding date and consistent startup/founder names
- Domain mailbox receives verification mail
- Payment and post-credit billing risks understood
- Kiro submitted before AWS Activate

## AWS Activate submission gate

- Kiro application outcome resolved first
- AWS Paid Tier account and billing verified
- New-to-Activate credit history verified
- Founding date meets the then-current program limit
- Founders package requirements checked in the current portal
- Startup name, domain, business email, AWS account, and founding date match
- Ineligible costs and credit-expiry plan reviewed

## Suggested truthful product summary

> WebMayestro is a bootstrapped B2B SaaS MVP that helps service businesses
> capture inquiries, guide customers to appointments, and track follow-ups from
> one dashboard. The current product uses a no-cost Next.js and Supabase stack
> with deterministic demo responses. Startup credits would support technically
> evaluated production infrastructure, monitoring, storage, event processing,
> and eligible AI experiments after approval.

Edit this summary only to add confirmed facts. Do not add customer, revenue,
funding, partnership, incorporation, or compliance claims without evidence.

## Final submission bundle

1. Successful canonical-domain production smoke output
2. Screenshot or PDF of the working demo and dashboard using sample data
3. Current architecture and cloud-usage pages
4. Domain-email send/receive evidence
5. Founder identity and founding-date evidence
6. AWS account/IAM evidence required by Kiro
7. Exact application answers reconciled with `APPLICATION-CONSISTENCY.md`
8. Final verification against current official program documentation
