const endpoint = '/api/contact';
const sitekey = '0x4AAAAAAGpOUnWWpPKVlxbN';
const copy = {
  en: ['Send enquiry', 'Sending…', 'Your enquiry is queued for sending. Email delivery is still unconfirmed.', 'We couldn’t confirm submission. Please try again or email us at ', 'Checking security… Your enquiry will send automatically.'],
  tr: ['Talebi gönder', 'Gönderiliyor…', 'Talebiniz gönderim sırasına alındı. E-postanın teslimi henüz doğrulanmadı.', 'Gönderim doğrulanamadı. Lütfen tekrar deneyin veya bize e-posta gönderin: ', 'Güvenlik kontrol ediliyor… Talebiniz otomatik gönderilecek.'],
  cs: ['Odeslat dotaz', 'Odesílání…', 'Váš dotaz čeká na odeslání. Doručení e-mailu zatím nebylo potvrzeno.', 'Odeslání se nepodařilo potvrdit. Zkuste to znovu nebo nám napište na ', 'Probíhá bezpečnostní kontrola… Dotaz se odešle automaticky.'],
  de: ['Anfrage senden', 'Wird gesendet…', 'Ihre Anfrage ist zum Versand vorgemerkt. Die Zustellung der E-Mail ist noch unbestätigt.', 'Die Übermittlung konnte nicht bestätigt werden. Bitte versuchen Sie es erneut oder schreiben Sie an ', 'Sicherheitsprüfung läuft… Ihre Anfrage wird automatisch gesendet.']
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
  let token = '', widget, key, fingerprint, pending, scriptFailed = false;
  status.tabIndex = -1;
  const waitForToken = () => token ? Promise.resolve(token) : new Promise((resolve, reject) => {
    if (scriptFailed) { reject(new Error('security unavailable')); return; }
    const timer = setTimeout(() => { pending = null; reject(new Error('security timeout')); }, 60000);
    pending = { resolve: value => { clearTimeout(timer); pending = null; resolve(value); },
      reject: () => { clearTimeout(timer); pending = null; reject(new Error('security failed')); } };
  });
  function loadSecurity() {
    scriptFailed = false;
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.onload = () => {
      widget = window.turnstile.render(container, {
        sitekey, action: 'contact', appearance: 'interaction-only',
        language: document.documentElement.lang,
        size: container.clientWidth < 300 ? 'compact' : 'normal',
        callback: value => { token = value; pending?.resolve(value); },
        'expired-callback': () => { token = ''; },
        'error-callback': () => { token = ''; pending?.reject(); },
        'timeout-callback': () => { token = ''; pending?.reject(); }
      });
    };
    script.onerror = () => { script.remove(); scriptFailed = true; pending?.reject(); };
    document.head.append(script);
  }
  loadSecurity();
  form.addEventListener('input', () => { status.textContent = ''; });
  return async function deliver(payload) {
    if (button.disabled) return false;
    if (scriptFailed) loadSecurity();
    // Exclude the rotating Turnstile hidden input from the stable retry identity.
    const clean = Object.fromEntries(['name', 'email', 'company', 'topic', 'message', 'locale', 'enquiry'].map(field => [field, payload[field] || '']));
    const current = JSON.stringify(clean);
    if (current !== fingerprint) { fingerprint = current; key = crypto.randomUUID(); }
    button.disabled = true;
    button.textContent = sending;
    form.setAttribute('aria-busy', 'true');
    status.dataset.state = 'pending';
    status.textContent = token ? sending : verify;
    const fields = [...form.querySelectorAll('input, select, textarea')];
    fields.forEach(field => { field.disabled = true; });
    try {
      const responseToken = await waitForToken();
      status.textContent = sending;
      const response = await fetch(endpoint, {
        method: 'POST', redirect: 'error', credentials: 'omit',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key },
        body: JSON.stringify({ ...clean, token: responseToken }), signal: AbortSignal.timeout(20000)
      });
      const receipt = response.status === 202 ? await response.json() : null;
      if (receipt?.status === 'accepted' && receipt.requestId === key) {
        status.textContent = accepted;
        status.dataset.state = 'queued';
        form.hidden = true;
        status.focus();
        return true;
      }
    } catch { /* Preserve the draft when the network or provider is unavailable. */ }
    finally {
      button.disabled = false;
      button.textContent = send;
      form.removeAttribute('aria-busy');
      fields.forEach(field => { field.disabled = false; });
      token = '';
      if (widget !== undefined && !form.hidden) window.turnstile.reset(widget);
    }
    status.textContent = failed;
    status.dataset.state = 'error';
    const email = document.createElement('a');
    email.href = 'mailto:contact@railfortis.eu';
    email.textContent = 'contact@railfortis.eu';
    status.append(email);
    status.focus();
    return false;
  };
}
