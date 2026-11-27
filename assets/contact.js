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
  message.value = "I would like to discuss my self-check result with RailFortis.\n\n" + planText(decisionPlan);
} else if (review) {
  const first = orderedAreas(review.answers)[0];
  message.value = "I would like to discuss " + first.title.toLowerCase() + " for " + products[review.product].toLowerCase() + ".";
}
if (decisionPlan || review || hasSelfCheck) {
  const context = document.querySelector("#check-context");
  context.textContent = decisionPlan ? "Your plan is in the enquiry below. Edit it before preparing your draft." : "Your self-check answers will be included in the editable draft.";
  context.hidden = false;
}

message.addEventListener("input", () => message.setCustomValidity(""));
form.addEventListener("input", () => {
  panel.hidden = true;
});
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!message.value.trim()) {
    message.setCustomValidity("Please describe your product or question.");
    message.reportValidity();
    return;
  }

  const lines = [
    "RailFortis enquiry",
    "",
    service.value === "unsure" ? "General enquiry" : "Service: " + services[service.value],
    "",
    message.value.trim(),
    "",
    "Name: " + form.elements.givenName.value.trim() + " " + form.elements.familyName.value.trim(),
    "Reply email: " + form.elements.email.value.trim(),
  ];
  if (!decisionPlan && review) {
    lines.push("", "Product evidence review", products[review.product]);
    for (const area of orderedAreas(review.answers)) {
      const state = review.answers[area.key];
      lines.push(area.title + ": " + evidenceStates[state], actionText(area, state, review.product));
    }
  } else if (!decisionPlan && hasSelfCheck) {
    const labels = ["Role", "Product", "EU market stage", "Priority"];
    lines.push("", "Self-check answers", ...labels.map((label, index) => label + ": " + selectedChoices[index]));
  }

  const optionalFields = [
    ["organisation", "Organisation"], ["timing", "Target date or milestone"],
    ["telephone", "Telephone"],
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
    status.textContent = "Enter text in the draft before copying.";
    draft.focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(draft.value);
    status.textContent = "Draft copied to your clipboard.";
  } catch {
    draft.focus();
    draft.select();
    status.textContent = "The draft is selected. Use your device’s copy command.";
  }
});

form.hidden = false;
