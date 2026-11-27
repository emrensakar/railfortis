// Shared by the local self-check and the enquiry draft.
export const products = {
  gateway: "Onboard network gateway",
  wayside: "Trackside monitoring device",
  software: "Railway maintenance software",
  other: "Another railway product",
};

export const evidenceStates = {
  missing: "No record yet",
  partial: "Partial or out of date",
  unsure: "I need to check",
  ready: "Current, with evidence",
};

export const areas = [
  {
    key: "risk", title: "Risk assessment and design", owner: "Product engineering",
    record: "a release-specific risk entry linking an interface, a security requirement and its verification result",
    examples: {
      gateway: "Your gateway receives a firmware update. Can engineering show how the gateway verifies the update before installation?",
      wayside: "A technician changes a monitoring threshold remotely. Can engineering show how the device restricts that change to an authorised user?",
      software: "A maintainer exports fleet records. Can engineering show which roles may export the data and how that restriction was verified?",
      other: "Choose one maintenance interface. Can engineering show the risk it creates, the control selected and the result of testing it?",
    },
    actions: {
      missing: "Select one externally reachable or maintenance interface. Record its intended use, a credible risk, the control and a test that would verify it.",
      partial: "Compare the existing risk entry with the current interface and release. Add the missing control rationale or verification record.",
      unsure: "Ask the design owner to retrieve one signed-off risk entry and the matching test result for the selected release.",
      ready: "Sample one design change since the review and confirm that its risk entry and verification result still match the release.",
    },
  },
  {
    key: "inventory", title: "Component and supplier evidence", owner: "Release engineering",
    record: "a versioned software bill of materials (SBOM) tied to the build, with supplier coverage gaps recorded",
    examples: {
      gateway: "A supplier issues an advisory for a network library. Can you identify which gateway firmware builds contain the affected version?",
      wayside: "A supplier updates a communications module. Can you map its software version to the monitoring devices you shipped?",
      software: "A dependency in a maintenance application receives an advisory. Can you identify affected application releases from your build records?",
      other: "A supplier publishes a component advisory. Can you trace the component version to a specific product build?",
    },
    actions: {
      missing: "Freeze a build identifier. Export its component inventory, request missing supplier versions and record where coverage ends.",
      partial: "Reconcile the inventory with the selected build. Flag unknown supplier components and assign someone to obtain the missing versions.",
      unsure: "Ask the build owner for the SBOM corresponding to one released binary and check that the identifiers match.",
      ready: "Use one component advisory to trace affected releases. Save the result alongside the SBOM as evidence of traceability.",
    },
  },
  {
    key: "response", title: "Vulnerability handling and reporting", owner: "Product security",
    record: "a dated triage record showing affected versions, the reporting decision, its owner and the user communication route",
    examples: {
      gateway: "An operator reports a security issue in gateway firmware. Can your team identify the affected versions, assess reportability and reach the operators using them?",
      wayside: "A supplier reports a security issue in a field device. Can your team assess affected installations and reach the infrastructure manager?",
      software: "A customer reports a security issue in a maintenance release. Can support route it to a decision owner and identify users who need an update?",
      other: "A customer reports a product security issue. Can your team document its decision, escalate on time and reach affected users?",
    },
    actions: {
      missing: "Name a triage owner and deputy. Walk one sample report from intake through an Article 14 decision to a draft user notice.",
      partial: "Run the existing process against one affected version. Record the awareness time, decision owner and any missed handover.",
      unsure: "Ask support and product security for the most recent exercise or closed case. Check who owned the reporting decision.",
      ready: "Repeat a short exercise with the deputy in charge. Check the escalation times, affected-version list and user notification route.",
    },
  },
];

export function readEvidence(params) {
  const product = params.get("family");
  if (!Object.hasOwn(products, product)) return null;
  const answers = {};
  for (const { key } of areas) {
    const value = params.get(key);
    if (!Object.hasOwn(evidenceStates, value)) return null;
    answers[key] = value;
  }
  return { product, answers };
}

// Prioritise confirmed missing records, then partial records, unknowns and maintenance checks.
export function orderedAreas(answers) {
  const order = Object.keys(evidenceStates);
  return [...areas].sort((a, b) => order.indexOf(answers[a.key]) - order.indexOf(answers[b.key]));
}

export function actionText(area, state, product) {
  return area.examples[product] + " " + area.owner + " — " + area.actions[state] + " Bring " + area.record + ".";
}
