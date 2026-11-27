// Set this only after deploying the endpoint described in CONTACT-DELIVERY.md.
const endpoint = "";

const copy = {
  en: ["Send enquiry", "Sending your enquiry…", "Delivery confirmed.", "Delivery could not be confirmed. You can use the email draft below."],
  tr: ["Talebi gönder", "Talebiniz gönderiliyor…", "İletinin teslim edildiği doğrulandı.", "Teslimat doğrulanamadı. Aşağıdaki e-posta taslağını kullanabilirsiniz."],
  cs: ["Odeslat dotaz", "Odesílání dotazu…", "Doručení bylo potvrzeno.", "Doručení se nepodařilo potvrdit. Můžete použít níže uvedený koncept e-mailu."],
  de: ["Anfrage senden", "Ihre Anfrage wird gesendet…", "Die Zustellung wurde bestätigt.", "Die Zustellung konnte nicht bestätigt werden. Sie können den E-Mail-Entwurf unten verwenden."]
};

export function configureDelivery(form) {
  if (!endpoint) return null;
  const [send, sending, confirmed, unconfirmed] = copy[document.documentElement.lang];
  const status = document.querySelector("#delivery-status");
  const button = form.querySelector('[type="submit"]');
  button.textContent = send;
  document.querySelector("#delivery").hidden = true;
  let key;
  form.addEventListener("input", () => { key = null; status.textContent = ""; });
  return async function deliver(payload) {
    if (button.disabled) return false;
    button.disabled = true;
    form.inert = true;
    status.textContent = sending;
    key ??= crypto.randomUUID();
    try {
      const response = await fetch(endpoint, {
        method: "POST", redirect: "error", credentials: "omit",
        headers: { "Content-Type": "application/json", "Idempotency-Key": key },
        body: JSON.stringify(payload), signal: AbortSignal.timeout(15000)
      });
      const receipt = response.status === 200 ? await response.json() : null;
      if (receipt?.status === "delivered" && receipt.requestId === key) {
        status.textContent = confirmed;
        return true;
      }
    } catch { /* The editable draft remains available when delivery is uncertain. */ }
    finally { button.disabled = false; form.inert = false; }
    status.textContent = unconfirmed;
    return false;
  };
}
