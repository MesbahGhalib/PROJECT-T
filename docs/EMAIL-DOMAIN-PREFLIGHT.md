# Email & Domain Preflight

Complete before Kiro, Microsoft, AWS Activate, or Google Start Tier applications.

## Domain Checks

- [ ] Domain resolves correctly
- [ ] HTTPS works
- [ ] Canonical domain works
- [ ] www redirect works

## Email Checks

- [x] MX records configured for Namecheap email forwarding
- [x] SPF record configured for Namecheap email forwarding
- [ ] DKIM record configured
- [ ] DMARC record configured
- [ ] Send test email works
- [x] Receive test email works
- [ ] Reply test works
- [ ] Spam folder test passes
- [x] contact@webmayestro.tech forwards to creativewebmayestro@gmail.com
- [x] founder@webmayestro.tech forwards to creativewebmayestro@gmail.com
- [x] hello@webmayestro.tech forwards to creativewebmayestro@gmail.com

## Important

Kiro applications must not use Gmail, Outlook, Yahoo, university email, or another freemail address.

Current forwarding is enough to receive verification messages. It is not a
full mailbox or authenticated send-as setup; complete DKIM/DMARC and reply/spam
testing before marking deliverability production-ready.
