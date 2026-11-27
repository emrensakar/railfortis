import { paths, readDecision } from "./decision-check.js";

const packages = [...document.querySelectorAll(".service-detail")];
const packageLinks = document.querySelectorAll(".service-index a");

function selectPackage(moveFocus) {
  const id = location.hash.slice(1) || "cra-assessment";
  const selected = packages.find(section => section.id === id);
  packages.forEach(section => { section.hidden = section !== selected; });
  packageLinks.forEach(link => {
    const active = link.getAttribute("aria-controls") === selected?.id;
    link.setAttribute("aria-expanded", String(active));
    link.querySelector(".index-mark").textContent = active ? "−" : "+";
  });
  if (selected && moveFocus) {
    selected.querySelector("h2").focus({ preventScroll: true });
    selected.scrollIntoView();
  }
}

// Keep the selecting control in view so it can also close its panel.
for (const link of packageLinks) {
  link.setAttribute("role", "button");
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const target = link.getAttribute("aria-expanded") === "true" ? "#service-overview" : link.hash;
    history.pushState(null, "", target);
    selectPackage(false);
    link.focus({ preventScroll: true });
  });
  link.addEventListener("keydown", event => {
    if (event.key === " ") {
      event.preventDefault();
      if (!event.repeat) link.click();
    }
  });
}

selectPackage(Boolean(location.hash));
window.addEventListener("hashchange", () => selectPackage(Boolean(location.hash)));

const el = id => document.getElementById(id);
const form = el("evidence-form");
const result = el("check-result");
let step = 0;
let decision = "";
let answers = [];
let plan;

function choices() {
  return step ? paths[decision].questions[step - 1].choices
    : Object.entries(paths).map(([id, path]) => ({ id, label: path.label, reason: path.hint }));
}

function feedback() {
  const selected = choices().find(c => c.id === (step ? answers[step - 1] : decision));
  el("check-next").disabled = !selected;
  el("step-feedback").hidden = !selected;
  el("step-feedback").textContent = selected?.reason || "";
}

function renderStep(focus = true) {
  result.hidden = true;
  form.hidden = false;
  const path = paths[decision];
  el("step-progress").value = step + 1;
  el("step-count").textContent = step ? "Schritt " + (step + 1) + " von 4 · " + path.label : "Schritt 1 von 4";
  el("step-title").textContent = step ? path.questions[step - 1].title : "Welche Entscheidung steht bei Ihnen an?";
  el("step-help").textContent = step ? "" : "Wählen Sie die Aufgabe auf Ihrem Schreibtisch noch heute.";
  el("step-help").hidden = !!step;
  el("step-options").replaceChildren(...choices().map(c => {
    const label = document.createElement("label");
    label.className = "evidence-option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = c.id;
    input.checked = c.id === (step ? answers[step - 1] : decision);
    label.append(input, c.label);
    return label;
  }));
  el("check-next").textContent = step === 3 ? "Ergebnis anzeigen" : "Weiterfahren";
  el("check-back").hidden = !step;
  feedback();
  if (focus) el("step-title").focus();
}

el("step-options").addEventListener("change", event => {
  if (step) answers[step - 1] = event.target.value;
  else if (event.target.value !== decision) {
    decision = event.target.value;
    answers = [];
  }
  feedback();
});

function showPlan() {
  const query = new URLSearchParams({ decision });
  answers.forEach((answer, i) => query.set("q" + i, answer));
  plan = readDecision(query);
  query.set("service", plan.service);
  el("result-product").textContent = "Ihr Selbstcheck-Ergebnis";
  el("result-title").textContent = plan.finding;
  el("result-summary").textContent = plan.reason;
  el("result-findings").replaceChildren(...plan.answers.map(answer => {
    const item = document.createElement("li");
    item.textContent = answer.finding;
    return item;
  }));
  el("plan-deliverable").textContent = plan.record;
  el("discuss-result").textContent = plan.cta;
  el("save-plan").href = new URL("../plans/", import.meta.url).href + [decision, ...answers].join("-") + ".pdf";
  el("save-plan").download = "RailFortis-" + decision + "-action-plan.pdf";
  el("discuss-result").href = new URL("../contact/", import.meta.url).href + "?" + query;
  form.hidden = true;
  result.hidden = false;
  el("result-title").focus();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (el("check-next").disabled) return;
  if (step === 3) showPlan();
  else { step++; renderStep(); }
});
el("check-back").addEventListener("click", () => { step--; renderStep(); });
el("revise").addEventListener("click", () => { step = 0; renderStep(); });
el("restart").addEventListener("click", () => {
  step = 0;
  decision = "";
  answers = [];
  renderStep();
});
el("check-panel").hidden = false;
renderStep(false);
