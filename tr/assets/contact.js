import { readDecision, planText } from "./decision-check.js";
import { choices, services } from "./check-options.js";
import { readEvidence, products, orderedAreas, evidenceStates, actionText } from "./evidence.js";

const form = document.querySelector("#enquiry-form");
const service = document.querySelector("#service");
const message = document.querySelector("#message");
const panel = document.querySelector("#draft-panel");
const draft = document.querySelector("#draft");
const status = document.querySelector("#copy-status");
const query = new URLSearchParams(window.location.search);

const selectedService = query.get("service");
if (Object.hasOwn(services, selectedService)) service.value = selectedService;

const selectedChoices = Object.entries(choices).map(([key, options]) => {
  const value = query.get(key);
  return Object.hasOwn(options, value) ? options[value] : "";
});
const hasSelfCheck = selectedChoices.every(Boolean);
const review = readEvidence(query);
const decisionPlan = readDecision(query);
if (decisionPlan) {
  service.value = decisionPlan.service;
  message.value = "RailFortis ile hazırlık kontrolümün sonucunu görüşmek istiyorum.\n\n" + planText(decisionPlan);
} else if (review) {
  const first = orderedAreas(review.answers)[0];
  message.value = "tartışmak istiyorum " + first.title.toLowerCase() + " için " + products[review.product].toLowerCase() + ".";
}
if (decisionPlan || review || hasSelfCheck) {
  const context = document.querySelector("#check-context");
  context.textContent = decisionPlan ? "Planınız aşağıdaki metne eklendi. Taslağı oluşturmadan önce düzenleyebilirsiniz." : "Hazırlık kontrolündeki yanıtlarınız düzenlenebilir taslağa eklenecek.";
  context.hidden = false;
}

message.addEventListener("input", () => message.setCustomValidity(""));
form.addEventListener("input", () => {
  panel.hidden = true;
});
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!message.value.trim()) {
    message.setCustomValidity("Lütfen ürününüzü veya sorunuzu tarif edin.");
    message.reportValidity();
    return;
  }

  const lines = [
    "RailFortis’e talep",
    "",
    service.value === "unsure" ? "Genel talep" : "Hizmet: " + services[service.value],
    "",
    message.value.trim(),
    "",
    "Ad: " + form.elements.givenName.value.trim() + " " + form.elements.familyName.value.trim(),
    "Yanıt için e-posta: " + form.elements.email.value.trim(),
  ];
  if (!decisionPlan && review) {
    lines.push("", "Ürün kanıtı incelemesi", products[review.product]);
    for (const area of orderedAreas(review.answers)) {
      const state = review.answers[area.key];
      lines.push(area.title + ": " + evidenceStates[state], actionText(area, state, review.product));
    }
  } else if (!decisionPlan && hasSelfCheck) {
    const labels = ["Rol Rolü", "Ürün ürünü", "EU market aşaması", "Öncelik"];
    lines.push("", "Self-check cevapları", ...labels.map((label, index) => label + ": " + selectedChoices[index]));
  }

  const optionalFields = [
    ["organisation", "Kuruluş"], ["timing", "Hedef tarihi veya kilometre taşı"],
    ["telephone", "Telefon Telefon"],
  ];
  const optionalLines = optionalFields.flatMap(([id, label]) => {
    const value = document.getElementById(id).value.trim();
    return value ? [label + ": " + value] : [];
  });
  if (optionalLines.length) lines.push("", ...optionalLines);

  draft.value = lines.join("\n");
  status.textContent = "";
  panel.hidden = false;
  document.querySelector("#draft-title").focus();
});

draft.addEventListener("input", () => { status.textContent = ""; });
document.querySelector("#copy-draft").addEventListener("click", async () => {
  if (!draft.value.trim()) {
    status.textContent = "Yazmadan önce taslakta metin girin.";
    draft.focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(draft.value);
    status.textContent = "Taslağınıza kopyalanmış.";
  } catch {
    draft.focus();
    draft.select();
    status.textContent = "Tasarı seçilir. Cihazınızın kopya komutunu kullanın.";
  }
});

form.hidden = false;
