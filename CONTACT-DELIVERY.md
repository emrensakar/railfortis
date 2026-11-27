# Contact form delivery

GitHub Pages hosts the form and its browser code. The endpoint setting in `assets/contact-delivery.js` is empty. In this mode the form prepares an editable local draft. Visitors can copy the draft and send it from their own email application.

## Required setup

1. Deploy an HTTPS POST endpoint and connect it to an email provider. Configure provider credentials, a verified sender domain and the destination mailbox on the server. Use the validated visitor email as Reply-To.
2. Accept JSON containing name, email, company, topic, message, locale and enquiry (the formatted draft including any self-check context). Validate field types and lengths, enforce request limits and implement abuse protection. Keep recipients and sender addresses under server control.
3. Deduplicate retries using the Idempotency-Key request header. Associate that key with the provider's message ID. Verify provider delivery events on the server. Return HTTP 200 with JSON containing status equal to delivered and requestId equal to the original key only once the provider confirms delivery to the recipient mail server. Provider acceptance or queueing alone is insufficient. Return 202 while pending. Repeated requests with the same key should retrieve the current state without sending a second email.
4. Set the endpoint URL in the shared delivery module. For a separate origin, allow the production site origin via CORS, including OPTIONS, POST, Content-Type and Idempotency-Key. Add that exact HTTPS origin to connect-src in the CSP on all four contact pages and any hosting-level CSP.
5. Test real mailbox receipt, failure and timeout before launch. The browser waits up to 15 seconds and offers the draft when confirmation is unavailable. No real-delivery credentials or mailbox verification are included in this repository.
