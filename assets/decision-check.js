// Lower ranks take precedence when several answers point to unfinished work.
function question(title, choices, record, cta) {
  return { title, choices, record, cta };
}
function choice(id, label, rank, reason, finding) {
  return { id, label, rank, reason, finding };
}

export const paths = {
  release: {
    label: "Prepare a railway product for EU release",
    hint: "Follow one product version from its interfaces to its release evidence.",
    service: "assessment",
    finish: {"finding":"Your release scope, route and test evidence are documented","reason":"You identified records in all three areas. The release decision depends on whether those records support the same product version and its intended railway use.","record":"We can review the evidence against the proposed conformity route and provide a release assessment identifying supported claims and any material gaps.","cta":"Discuss a release evidence review"},
    questions: [
      question("Can you draw the boundary of the product you will place on the market?", [
        choice("mapped", "Yes, including firmware and supplier interfaces", 9, "A documented boundary identifies the version and interfaces covered by the release evidence.", "Your product boundary is defined"),
        choice("partial", "We know our hardware, but supplier interfaces are unclear", 1, "An unclear supplier interface can leave a security responsibility unassigned.", "Supplier responsibilities are still unclear"),
        choice("unsure", "We have yet to agree the boundary", 1, "Until the product boundary is agreed, the scope of the release evidence remains uncertain.", "Your product boundary is still open")
      ], "We can define the product boundary with you and prepare a scope drawing showing which interfaces fall under your responsibility and which depend on suppliers.", "Discuss your product scope"),
      question("Has someone documented the proposed conformity assessment route?", [
        choice("reviewed", "Yes, with a rationale for this product", 9, "A documented rationale gives a reviewer something concrete to assess against the product’s intended use.", "Your assessment route has a documented rationale"),
        choice("assumed", "We are working from an assumption", 2, "If the assumed route changes, the evidence needed for EU release may change with it.", "Your assessment route is still an assumption"),
        choice("unsure", "We have yet to review it", 2, "The conformity route affects the evidence and external input that may be needed before EU release.", "Your conformity route has yet to be reviewed")
      ], "We can assess the proposed conformity route for your railway product and document the rationale and implications for release.", "Discuss your conformity route"),
      question("Can a reviewer trace a security requirement to a test for this version?", [
        choice("linked", "Yes, from requirement to dated test result", 9, "A dated test linked to a requirement supports that claim for the specific release.", "Your test evidence is linked to the release"),
        choice("scattered", "Records exist, but the links are missing", 3, "Even where tests exist, missing links make it difficult to show which release claims they support.", "Your test records exist but the evidence links are missing"),
        choice("unsure", "We have gaps or have yet to check", 3, "Without confirmed coverage, it is unclear which claims the technical file can substantiate.", "Coverage of your security requirements is unconfirmed")
      ], "We can review the technical file and identify which release claims have supporting evidence and which gaps could hold up release.", "Discuss your technical file")
    ]
  },
  advisory: {
    label: "Respond to a supplier security advisory",
    hint: "Trace the advisory to shipped versions and identify who can make a reporting decision.",
    service: "reporting",
    finish: {"finding":"Your supplier notice is linked to shipped versions","reason":"You identified the relevant versions and a reporting contact. The question is what the notice means for railway customers using those releases.","record":"We can assess the advisory against the affected releases and document its customer impact, the basis for a reporting decision and any recommended customer communication.","cta":"Discuss the advisory’s impact"},
    questions: [
      question("What do you know about the event so far?", [
        choice("urgent", "Evidence suggests active exploitation or a severe product security incident", 0, "The signs you described warrant immediate escalation within your organisation so that applicable reporting deadlines can be assessed.", "Your answers indicate an urgent reporting decision"),
        choice("notice", "We have a supplier notice about a vulnerability", 9, "A supplier notice identifies a vulnerability. Whether it creates a reporting obligation depends on the facts of the event.", "You have received a supplier vulnerability notice"),
        choice("unsure", "The event details are still unclear", 2, "Uncertainty about the event makes it harder to judge the urgency of a reporting decision.", "The nature of the event is still unclear")
      ], "We can assess the available incident facts and prepare a decision record supporting the manufacturer’s reporting decision.", "Discuss reporting support"),
      question("Can you identify which shipped versions contain the component?", [
        choice("matched", "Yes, we have matched it to our shipped versions", 9, "The version match identifies the releases to consider when assessing customer impact.", "You have identified the relevant shipped versions"),
        choice("inventory", "We have a component list, but no release match", 4, "A component inventory alone leaves uncertainty about which shipped releases are relevant.", "Your component list is not yet matched to shipped versions"),
        choice("unsure", "We do not know which versions are affected", 4, "Until the affected versions are identified, the extent of customer exposure remains uncertain.", "The affected product versions are unknown")
      ], "We can assess which shipped releases the advisory affects and prepare a version register for customer communication.", "Discuss affected releases"),
      question("Who owns the reporting decision and escalation?", [
        choice("named", "A named owner and deputy with an escalation procedure", 9, "A named owner and deputy establish a point of accountability for the reporting decision.", "Your reporting owner and deputy are named"),
        choice("informal", "Someone usually handles it, but there is no handover", 1, "An informal handover can leave a time-sensitive reporting decision unattended.", "Your reporting handover is informal"),
        choice("unsure", "Ownership is unclear", 1, "When decision ownership is unclear, even a well-documented alert can go unanswered.", "Responsibility for the reporting decision is unclear")
      ], "We can develop a reporting handover for your organisation that sets out who makes the decision and how an alert reaches them.", "Discuss reporting ownership")
    ]
  },
  tender: {
    label: "Answer a railway customer’s evidence request",
    hint: "Turn a tender clause or supplier questionnaire into a response your team can substantiate.",
    service: "assessment",
    finish: {"finding":"Your tender evidence and approval date are identified","reason":"You identified the request, shareable records and an approver. The remaining question is how well those records support the commitments in the bid.","record":"We can review the proposed response against the tender clauses and provide a bid review identifying supported commitments and any qualifications worth raising before submission.","cta":"Discuss a tender evidence review"},
    questions: [
      question("What has the customer asked you to demonstrate?", [
        choice("product", "Product security, test evidence or release records", 9, "A product evidence request concerns the security claims for the version offered in the bid.", "The customer is asking for product evidence"),
        choice("business", "Organisational controls, continuity or NIS2-related assurance", 9, "Organisational assurance concerns how the business manages security. Customer contract terms alone do not establish NIS2 applicability.", "The customer is asking about organisational controls"),
        choice("unsure", "The request mixes terms or is unclear", 1, "Unclear acceptance criteria can lead to rework even when supporting records already exist.", "The customer’s evidence expectations are unclear")
      ], "We can interpret the security clauses and draft clarification questions for the customer about what evidence they will accept.", "Discuss the tender requirements"),
      question("Can you support each answer with a record you may share?", [
        choice("ready", "Yes, we have reviewed the records for sharing", 9, "Records reviewed for sharing are available to consider against the specific tender commitments.", "You have reviewed the evidence for sharing"),
        choice("supplier", "A key record must come from a supplier", 2, "A missing supplier record can delay a bid even when the other evidence is available.", "Your tender response depends on supplier evidence"),
        choice("unsure", "Some claims have no verified or shareable record", 3, "A claim without verified, shareable evidence may need qualification before submission.", "Some tender claims still need verified evidence")
      ], "We can review the requested evidence and prepare a tender register showing which claims can be supported and where supplier input is needed.", "Discuss your tender evidence"),
      question("Who can approve exceptions before the tender deadline?", [
        choice("assigned", "We have an approver and review date", 9, "An approver and review date identify where tender exceptions can be decided.", "Your tender approver and review date are set"),
        choice("open", "Exceptions have no agreed owner or deadline", 4, "An unresolved exception can turn into a commitment if it passes into the submitted bid.", "Tender exceptions still lack an owner or deadline"),
        choice("unsure", "We have yet to confirm the approval process", 4, "Without a confirmed approval process, it is unclear who can accept or qualify a customer requirement.", "Your tender approval process is unconfirmed")
      ], "We can review exceptions to the tender requirements and prepare an approval brief identifying the commitments that need a decision.", "Discuss your tender exceptions")
    ]
  }
};

export function readDecision(params) {
  const key = params.get("decision");
  if (!Object.hasOwn(paths, key)) return null;
  const path = paths[key];
  const answers = path.questions.map((q, i) => q.choices.find(c => c.id === params.get("q" + i)));
  if (answers.some(a => !a)) return null;
  const first = answers.reduce((best, a, i) => a.rank < answers[best].rank ? i : best, 0);
  const q = path.questions[first];
  const resolved = answers[first].rank === 9;
  const { finding, reason } = resolved ? path.finish : answers[first];
  const { record, cta } = resolved ? path.finish : q;
  const service = key === "tender" && answers[0].id === "business" ? "nis2" : path.service;
  return { path, answers, first, resolved, finding, record, cta, reason, service };
}


export function planText(plan) {
  return [plan.path.label, "", "Your self-check result", plan.finding, plan.reason, "", "How RailFortis can help", plan.record.replace(/^We can/, "RailFortis can"), "", "Your answers",
    ...plan.path.questions.map((q, i) => q.title + "\n" + plan.answers[i].label)].join("\n");
}
