const endpoint = '/api/contact';
const sitekey = '0x4AAAAAAGpOUnWWpPKVlxbN';
const copy = {
  en: ['Send enquiry', 'Submitting your enquiry…', 'Your enquiry is queued for sending. Email delivery is still unconfirmed.', 'Submission could not be confirmed. Retry or use the email draft below.', 'Please complete the security check before sending.'],
  tr: ['Talebi gönder', 'Talebiniz gönderiliyor…', 'Talebiniz gönderim sırasına alındı. E-postanın teslimi henüz doğrulanmadı.', 'Gönderim doğrulanamadı. Tekrar deneyin veya aşağıdaki e-posta taslağını kullanın.', 'Lütfen göndermeden önce güvenlik kontrolünü tamamlayın.'],
  cs: ['Odeslat dotaz', 'Odesílání dotazu…', 'Váš dotaz čeká na odeslání. Doručení e-mailu zatím nebylo potvrzeno.', 'Odeslání se nepodařilo potvrdit. Zkuste to znovu nebo použijte koncept e-mailu níže.', 'Před odesláním dokončete bezpečnostní kontrolu.'],
  de: ['Anfrage senden', 'Ihre Anfrage wird übermittelt…', 'Ihre Anfrage ist zum Versand vorgemerkt. Die Zustellung der E-Mail ist noch unbestätigt.', 'Die Übermittlung konnte nicht bestätigt werden. Versuchen Sie es erneut oder verwenden Sie den E-Mail-Entwurf unten.', 'Bitte schließen Sie vor dem Senden die Sicherheitsprüfung ab.']
};

export function configureDelivery(form) {
  if (!['https://railfortis.eu', 'https://www.railfortis.eu'].includes(location.origin)) return null;
  const [send, sending, accepted, failed, verify] = copy[document.documentElement.lang] || copy.en;
  const status = document.querySelector('#delivery-status');
  const button = form.querySelector('[type="submit"]');
  button.textContent = send;
  document.querySelector('#delivery').hidden = true;
  form.removeAttribute('aria-describedby');
  const container = document.createElement('div');
  container.id = 'contact-security';
  button.before(container);
  let token = '', widget, key, fingerprint;
  const script = document.createElement('script');
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  script.async = true;
  script.onload = () => {
    widget = window.turnstile.render(container, {
      sitekey, action: 'contact',
      language: document.documentElement.lang,
      size: container.clientWidth < 300 ? 'compact' : 'normal',
      callback: value => { token = value; },
      'expired-callback': () => { token = ''; },
      'error-callback': () => { token = ''; status.textContent = verify; }
    });
  };
  script.onerror = () => { status.textContent = failed; };
  document.head.append(script);
  form.addEventListener('input', () => { status.textContent = ''; });
  return async function deliver(payload) {
    if (button.disabled) return false;
    if (!token) { status.textContent = verify; return false; }
    // Exclude the rotating Turnstile hidden input from the stable retry identity.
    const clean = Object.fromEntries(['name', 'email', 'company', 'topic', 'message', 'locale', 'enquiry'].map(field => [field, payload[field] || '']));
    const current = JSON.stringify(clean);
    if (current !== fingerprint) { fingerprint = current; key = crypto.randomUUID(); }
    button.disabled = true;
    status.textContent = sending;
    const fields = [...form.querySelectorAll('input, select, textarea')];
    fields.forEach(field => { field.disabled = true; });
    try {
      const response = await fetch(endpoint, {
        method: 'POST', redirect: 'error', credentials: 'omit',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key },
        body: JSON.stringify({ ...clean, token }), signal: AbortSignal.timeout(20000)
      });
      const receipt = response.status === 202 ? await response.json() : null;
      if (receipt?.status === 'accepted' && receipt.requestId === key) {
        status.textContent = accepted;
        return true;
      }
    } catch { /* Preserve the draft when the network or provider is unavailable. */ }
    finally {
      button.disabled = false;
      fields.forEach(field => { field.disabled = false; });
      token = '';
      if (widget !== undefined) window.turnstile.reset(widget);
    }
    status.textContent = failed;
    return false;
  };
}
