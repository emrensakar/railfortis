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
  message.value = "Ich möchte mein Selbst-Check-Ergebnis mit RailFortis besprechen.\n\n" + planText(decisionPlan);
} else if (review) {
  const first = orderedAreas(review.answers)[0];
  message.value = "Ich möchte über " + first.title.toLowerCase() + " für " + products[review.product].toLowerCase() + ".";
}
if (decisionPlan || review || hasSelfCheck) {
  const context = document.querySelector("#check-context");
  context.textContent = decisionPlan ? "Ihr Plan ist in der Anfrage unten. Bearbeiten Sie es, bevor Sie Ihren Entwurf vorbereiten." : "Ihre Antworten zur Selbstkontrolle werden in den editierbaren Entwurf aufgenommen.";
  context.hidden = false;
}

message.addEventListener("input", () => message.setCustomValidity(""));
form.addEventListener("input", () => {
  panel.hidden = true;
});
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!message.value.trim()) {
    message.setCustomValidity("Bitte beschreiben Sie Ihr Produkt oder Ihre Frage.");
    message.reportValidity();
    return;
  }

  const lines = [
    "RailFortis-Anfrage",
    "",
    service.value === "unsure" ? "Allgemeine Anfrage" : "Service: " + services[service.value],
    "",
    message.value.trim(),
    "",
    "Name: " + form.elements.givenName.value.trim() + " " + form.elements.familyName.value.trim(),
    "E-Mail beantworten: " + form.elements.email.value.trim(),
  ];
  if (!decisionPlan && review) {
    lines.push("", "Produktnachweisprüfung", products[review.product]);
    for (const area of orderedAreas(review.answers)) {
      const state = review.answers[area.key];
      lines.push(area.title + ": " + evidenceStates[state], actionText(area, state, review.product));
    }
  } else if (!decisionPlan && hasSelfCheck) {
    const labels = ["Rolle", "Produkt", "EU-Marktstufe", "Priorität"];
    lines.push("", "Antworten zur Selbstkontrolle", ...labels.map((label, index) => label + ": " + selectedChoices[index]));
  }

  const optionalFields = [
    ["organisation", "Organisation"], ["timing", "Zieldatum oder -meilenstein"],
    ["telephone", "Telefon"],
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
    status.textContent = "Geben Sie Text in den Entwurf ein, bevor Sie kopieren.";
    draft.focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(draft.value);
    status.textContent = "Der Entwurf wurde in Ihre Zwischenablage kopiert.";
  } catch {
    draft.focus();
    draft.select();
    status.textContent = "Der Entwurf ist ausgewählt. Verwenden Sie den Copy Command Ihres Geräts.";
  }
});

form.hidden = false;
