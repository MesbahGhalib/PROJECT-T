# Application Evidence Index

Store only redacted or non-secret evidence. Never commit access keys, service
keys, payment details, government IDs, or unredacted legal documents.

| ID  | Evidence                                          | Current state                        | Required before        |
| --- | ------------------------------------------------- | ------------------------------------ | ---------------------- |
| E01 | Canonical homepage and product positioning        | BLOCKER — canonical DNS absent       | Kiro and AWS           |
| E02 | Working production demo and dashboard             | BLOCKER — production Supabase absent | Kiro and AWS           |
| E03 | Production smoke output                           | BLOCKER                              | Kiro and AWS           |
| E04 | Test/build/security summary                       | PASS                                 | Kiro and AWS           |
| E05 | Architecture and cloud-usage plan                 | PASS                                 | Kiro and AWS           |
| E06 | Security, privacy, terms and data handling        | PASS                                 | Kiro and AWS           |
| E07 | Domain mailbox send/receive proof                 | BLOCKER                              | Kiro and AWS           |
| E08 | MX/SPF/DKIM/DMARC verification                    | BLOCKER                              | Kiro and AWS           |
| E09 | Founder legal identity confirmation               | BLOCKER                              | Application submission |
| E10 | Founding-date evidence                            | BLOCKER                              | Kiro and AWS           |
| E11 | Legal status/name/address evidence if requested   | BLOCKER                              | Program-dependent      |
| E12 | AWS Account ID                                    | BLOCKER                              | Kiro and AWS           |
| E13 | AWS creation/development email match              | BLOCKER                              | Kiro                   |
| E14 | AWS Paid Tier and billing verification            | BLOCKER                              | Kiro/AWS as required   |
| E15 | IAM Identity Center and Kiro login proof          | BLOCKER                              | Kiro                   |
| E16 | Activate credit-history declaration               | BLOCKER                              | Kiro and AWS           |
| E17 | No duplicate pending Kiro application declaration | BLOCKER                              | Kiro                   |
| E18 | Budget, alerts, tags and expiry calendar          | BLOCKER                              | AWS resource creation  |
| E19 | Kiro application receipt/outcome                  | BLOCKER                              | AWS Activate sequence  |
| E20 | Final consistency review                          | BLOCKER                              | Every submission       |

## Evidence naming

Use `E##_short-description_YYYY-MM-DD.ext`. Keep sensitive evidence outside the
repository in founder-controlled encrypted storage. Record only the evidence ID,
verification date, and a redacted description in application working notes.

## Submission rule

Submission is permitted only when every evidence ID required by that program is
verified and every answer matches `APPLICATION-CONSISTENCY.md`.
