# CTO Readiness Scorecard

A 10/10 score means every control is verified in the real production and
application environments. Documentation or local tests cannot substitute for
DNS, mailbox, database, identity, billing, or portal evidence.

## Current score

| Area                                 | Repository capability                                               | Verified live state                             | Current score |
| ------------------------------------ | ------------------------------------------------------------------- | ----------------------------------------------- | ------------- |
| Product and architecture             | Complete                                                            | Public Vercel preview available                 | 9/10          |
| Engineering quality                  | CI, tests, build, security and accessibility gates                  | Local gates pass                                | 9.5/10        |
| Production operations                | Runbook, fail-closed preflight, smoke test, rollback process        | Supabase, Turnstile and canonical domain absent | 5/10          |
| Kiro/AWS written application package | Answer bank, milestones, risk responses and evidence index complete | Reviewer package complete                       | 9.2/10        |
| Actual Kiro/AWS submission state     | External identity, domain, AWS and IAM evidence required            | Identity/account/email evidence absent          | 4/10          |

## Written application package rating: 9.2/10

| Review dimension                    | Score  | Evidence                                                            |
| ----------------------------------- | ------ | ------------------------------------------------------------------- |
| Product clarity                     | 9.5/10 | One-line, 50-word, and 100-word controlled descriptions             |
| Problem, market, and business model | 9/10   | Specific service-business problem and honest B2B SaaS plan          |
| Working-product evidence            | 9.5/10 | Test/build/security evidence map                                    |
| Kiro use case                       | 9/10   | Bounded requirements, testing, documentation, and refactoring use   |
| AWS technical plan                  | 9/10   | Four phases, 12-month milestones, measurable engineering outcomes   |
| Cost and expiry control             | 9.5/10 | Budgets, tagging, monthly review, shutdown and affordability gates  |
| Security and data responsibility    | 9.5/10 | Data minimization, isolation, retention, and honest limitations     |
| Reviewer-risk answers               | 9.5/10 | Agency, funding, traction, AWS, compliance, and post-credit answers |
| Claim integrity                     | 10/10  | Prohibited unsupported edits and central consistency source         |
| External evidence completeness      | 4/10   | Domain, identity, AWS, IAM, billing, and submission evidence absent |

The 9.2 score applies to the written package. The external-evidence score is
reported separately and cannot be increased by rewriting documentation.

## Production operations: path to 10/10

All rows must be verified, not merely configured.

| Gate                | Required proof                                                            | Status                 |
| ------------------- | ------------------------------------------------------------------------- | ---------------------- |
| Production Supabase | Project reference, migration list and successful health response          | BLOCKER                |
| RLS and grants      | Anonymous/authenticated denial probes and advisor output                  | BLOCKER                |
| Session isolation   | Two real production sessions cannot cross-read or cross-reference records | BLOCKER                |
| Retention           | Scheduled cleanup and an expired-record deletion receipt                  | BLOCKER                |
| Turnstile           | Valid, invalid, expired, action and hostname test results                 | BLOCKER                |
| Vercel environment  | Production preflight passes without exposing values                       | BLOCKER                |
| Canonical DNS/TLS   | Apex and www resolution, Full (Strict), HTTPS redirects                   | BLOCKER                |
| Canonical smoke     | `npm run smoke:production` passes on `webmayestro.tech`                   | BLOCKER                |
| Domain email        | MX/SPF/DKIM/DMARC plus send/receive/reply/spam tests                      | BLOCKER                |
| CI                  | Quality and E2E jobs pass on the release revision                         | MANUAL ACTION REQUIRED |
| Rollback            | Last-known-good deployment and rollback rehearsal recorded                | MANUAL ACTION REQUIRED |
| Monitoring          | Vercel/Supabase free-tier health and quota review procedure assigned      | MANUAL ACTION REQUIRED |

## Kiro readiness: path to 10/10

| Gate                         | Required proof                                        | Status                 |
| ---------------------------- | ----------------------------------------------------- | ---------------------- |
| Canonical production website | Full production smoke report                          | BLOCKER                |
| Domain application email     | Verified founder mailbox and deliverability           | BLOCKER                |
| Founder legal identity       | Founder-confirmed records                             | BLOCKER                |
| Truthful founding date       | Evidence matching all applications                    | BLOCKER                |
| AWS Account ID               | Recorded in consistency document                      | BLOCKER                |
| Matching AWS emails          | Creation and primary development emails verified      | BLOCKER                |
| IAM Identity Center          | Configured and used for Kiro login                    | BLOCKER                |
| Activate history             | No active credits; truthful prior-credit history      | BLOCKER                |
| Duplicate application check  | No second pending Kiro application                    | BLOCKER                |
| Payment readiness            | Account/payment verification completed where required | BLOCKER                |
| Application consistency      | Final answers match the consistency document          | BLOCKER                |
| Current official rules       | Checked immediately before submission                 | MANUAL ACTION REQUIRED |

## AWS Activate readiness: path to 10/10

| Gate                     | Required proof                                              | Status                 |
| ------------------------ | ----------------------------------------------------------- | ---------------------- |
| Kiro sequence            | Kiro outcome resolved first                                 | BLOCKER                |
| AWS Paid Tier            | Account and billing status verified                         | BLOCKER                |
| Program age rule         | Confirmed founding date meets current limit                 | BLOCKER                |
| Prior credit eligibility | Account history verified                                    | BLOCKER                |
| Founders package         | Current portal requirements confirmed                       | MANUAL ACTION REQUIRED |
| Identity consistency     | Name, domain, email, date and AWS account match             | BLOCKER                |
| Cost controls            | Budget, alerts, expiry calendar and shutdown owner recorded | MANUAL ACTION REQUIRED |
| Current official rules   | Checked immediately before submission                       | MANUAL ACTION REQUIRED |

## Founder action order

1. Confirm the legal/identity fields in `APPLICATION-CONSISTENCY.md`.
2. Configure the canonical domain and both business mailboxes.
3. Create the production Supabase project and provide its project access through
   the normal secure login flow; never paste keys into documentation.
4. Configure Turnstile and Vercel production variables.
5. Apply migrations and execute the runbook verification probes.
6. Run the production preflight and canonical smoke test.
7. Create the AWS account with the domain business email, complete billing, and
   record the Account ID.
8. Configure IAM Identity Center and verify Kiro login.
9. Reconcile the evidence pack and application answers.
10. Verify current official rules, submit Kiro first, and submit AWS Activate
    only after the Kiro result is resolved.

No technical change can truthfully mark the external gates PASS before their
evidence exists. Funding or credit approval remains the program provider's
decision.
