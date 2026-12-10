# Contact form delivery

Cloudflare Pages serves the static site and functions/api/contact.js handles POST /api/contact.
Production secrets: RESEND_API_KEY (sending-only for forms.railfortis.eu) and TURNSTILE_SECRET_KEY.
The public Turnstile site key is in assets/contact-delivery.js. Allowed hostnames are railfortis.eu and www.railfortis.eu; action is contact.

Messages go through Resend from website@forms.railfortis.eu to contact@railfortis.eu. The validated visitor email is Reply-To. Recipient and sender are fixed on the server. No secret is stored in this repository.

The endpoint limits body size and field lengths, checks Origin and validates Turnstile on the server, including hostname and action. Resend receives a stable Idempotency-Key for retries of identical submissions (within Resend's idempotency retention period). Tokens are reset after every attempt. No enquiry contents are logged by this code.

HTTP 202 with status accepted and matching requestId means Resend accepted the message, not that it reached the inbox. All four languages thank the visitor for their message and say we will reply shortly after the provider accepts the submission. This replaces the earlier unimplemented delivery-webhook contract. A single submit waits for Turnstile and sends the enquiry once verification completes. On failure, the visitor can edit the original fields, retry, or use the direct email link. Only previews show a separate draft panel. The production site requires a real submission and inbox/reply test after deployment; mocked tests do not establish deliverability.

_routes.json limits Functions execution to /api/contact. All four contact pages permit the Turnstile script and frame in their CSP. The endpoint is same-origin; no CORS configuration is needed. Local and hosted previews use the editable draft flow. The security widget and send action are enabled only on the two production HTTPS origins.
