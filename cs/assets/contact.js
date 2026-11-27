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
  message.value = "Rád bych probral svůj vlastní výsledek s RailFortisem.\n\n" + planText(decisionPlan);
} else if (review) {
  const first = orderedAreas(review.answers)[0];
  message.value = "Rád bych si promluvil. " + first.title.toLowerCase() + " pro " + products[review.product].toLowerCase() + ".";
}
if (decisionPlan || review || hasSelfCheck) {
  const context = document.querySelector("#check-context");
  context.textContent = decisionPlan ? "Váš plán je v níže uvedeném šetření. Upravte ho, než připravíte návrh." : "Vaše odpovědi na šek budou zahrnuty do editativního návrhu.";
  context.hidden = false;
}

message.addEventListener("input", () => message.setCustomValidity(""));
form.addEventListener("input", () => {
  panel.hidden = true;
});
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!message.value.trim()) {
    message.setCustomValidity("Prosím popište svůj produkt nebo otázku.");
    message.reportValidity();
    return;
  }

  const lines = [
    "Vyšetření RailFortis",
    "",
    service.value === "unsure" ? "Obecný dotaz" : "Servis: " + services[service.value],
    "",
    message.value.trim(),
    "",
    "Název: " + form.elements.givenName.value.trim() + " " + form.elements.familyName.value.trim(),
    "Odpověď e-mail: " + form.elements.email.value.trim(),
  ];
  if (!decisionPlan && review) {
    lines.push("", "Přezkum důkazů o výrobku", products[review.product]);
    for (const area of orderedAreas(review.answers)) {
      const state = review.answers[area.key];
      lines.push(area.title + ": " + evidenceStates[state], actionText(area, state, review.product));
    }
  } else if (!decisionPlan && hasSelfCheck) {
    const labels = ["Úloha", "Výrobek", "Fáze trhu EU", "Priorita"];
    lines.push("", "Self-check odpovědi", ...labels.map((label, index) => label + ": " + selectedChoices[index]));
  }

  const optionalFields = [
    ["organisation", "Organizace"], ["timing", "Cílové datum nebo milník"],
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
    status.textContent = "Před kopírováním zadejte text do návrhu.";
    draft.focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(draft.value);
    status.textContent = "Návrhy zkopírované do schránky.";
  } catch {
    draft.focus();
    draft.select();
    status.textContent = "Návrh je vybrán. Použijte příkaz k kopírování zařízení.";
  }
});

form.hidden = false;
