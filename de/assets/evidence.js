// Shared by the local self-check and the enquiry draft.
export const products = {
  gateway: "Bordseitiges Netzwerk-Gateway",
  wayside: "Streckenseitige Überwachungseinrichtung",
  software: "Instandhaltungssoftware für Eisenbahnen",
  other: "Ein weiteres Eisenbahnprodukt",
};

export const evidenceStates = {
  missing: "Noch kein Rekord",
  partial: "Teilweise oder veraltet",
  unsure: "Ich muss überprüfen",
  ready: "Aktuell, mit Beweisen",
};

export const areas = [
  {
    key: "risk", title: "Risikobewertung und -gestaltung", owner: "Produktentwicklung",
    record: "ein releasespezifischer Risikoeintrag, der eine Schnittstelle, eine Sicherheitsanforderung und ihr Verifizierungsergebnis verknüpft",
    examples: {
      gateway: "Ihr Gateway erhält ein Firmware-Update. Kann Engineering zeigen, wie das Gateway das Update vor der Installation überprüft?",
      wayside: "Ein Techniker ändert eine Überwachungsschwelle aus der Ferne. Kann Engineering zeigen, wie das Gerät diese Änderung auf einen autorisierten Benutzer beschränkt?",
      software: "Ein Maintainer exportiert Flottendaten. Kann Engineering zeigen, welche Rollen die Daten exportieren können und wie diese Einschränkung verifiziert wurde?",
      other: "Wählen Sie eine Wartungsschnittstelle. Kann das Engineering das von ihm verursachte Risiko, die ausgewählte Steuerung und das Ergebnis der Prüfung aufzeigen?",
    },
    actions: {
      missing: "Wählen Sie eine extern erreichbare oder Wartungsschnittstelle. Nennen Sie den Verwendungszweck, ein glaubwürdiges Risiko, die Kontrolle und einen Test zur Überprüfung.",
      partial: "Vergleichen Sie den vorhandenen Risikoeintrag mit der aktuellen Schnittstelle und Freigabe. Fügen Sie die fehlende Kontrollbegründung oder den Verifizierungsprotokoll hinzu.",
      unsure: "Bitten Sie den Design-Eigentümer, einen signierten Risikoeintrag und das passende Testergebnis für die ausgewählte Version abzurufen.",
      ready: "Beispiel einer Designänderung seit der Überprüfung und bestätigen, dass sein Risikoeintrag und das Verifizierungsergebnis immer noch mit der Veröffentlichung übereinstimmen.",
    },
  },
  {
    key: "inventory", title: "Komponenten- und Lieferantennachweise", owner: "Release Engineering",
    record: "eine Versioned Software Bill of Materials (SBOM), die an den Build gebunden ist, wobei Lieferantenabdeckungslücken erfasst werden",
    examples: {
      gateway: "Ein Lieferant gibt eine Beratung für eine Netzwerkbibliothek aus. Können Sie feststellen, welche Gateway-Firmware-Builds die betroffene Version enthalten?",
      wayside: "Ein Lieferant aktualisiert ein Kommunikationsmodul. Können Sie die Softwareversion den von Ihnen ausgelieferten Überwachungsgeräten zuordnen?",
      software: "Eine Abhängigkeit in einer Wartungsanwendung erhält eine Beratung. Können Sie betroffene Anwendungs-Releases aus Ihren Build-Datensätzen identifizieren?",
      other: "Ein Lieferant veröffentlicht eine Komponentenberatung. Können Sie die Komponentenversion auf einen bestimmten Produktaufbau zurückverfolgen?",
    },
    actions: {
      missing: "Einfrieren einer Build-ID. Exportieren Sie den Komponentenbestand, fordern Sie fehlende Lieferantenversionen an und notieren Sie, wo die Abdeckung endet.",
      partial: "Abgleichen Sie das Inventar mit dem ausgewählten Build. Markieren Sie unbekannte Lieferantenkomponenten und weisen Sie jemanden zu, um die fehlenden Versionen zu erhalten.",
      unsure: "Fragen Sie den Build-Eigentümer nach der SBOM, die einer freigegebenen Binärdatei entspricht, und überprüfen Sie, ob die Identifikatoren übereinstimmen.",
      ready: "Verwenden Sie eine Komponentenempfehlung, um betroffene Freisetzungen zu verfolgen. Speichern Sie das Ergebnis neben der SBOM als Nachweis für die Rückverfolgbarkeit.",
    },
  },
  {
    key: "response", title: "Umgang mit Schwachstellen und Berichterstattung", owner: "Produktsicherheit",
    record: "einen datierten Triage-Datensatz mit den betroffenen Versionen, der Meldeentscheidung, ihrem Eigentümer und der Kommunikationsroute des Benutzers;",
    examples: {
      gateway: "Ein Betreiber meldet ein Sicherheitsproblem in der Gateway-Firmware. Kann Ihr Team die betroffenen Versionen identifizieren, die Berichtspflicht bewerten und die Betreiber erreichen, die sie verwenden?",
      wayside: "Ein Lieferant meldet ein Sicherheitsproblem in einem Feldgerät. Kann Ihr Team betroffene Anlagen bewerten und den Infrastrukturmanager erreichen?",
      software: "Ein Kunde meldet ein Sicherheitsproblem in einer Wartungsfreigabe. Kann es die Weiterleitung an einen Entscheidungsinhaber unterstützen und Benutzer identifizieren, die ein Update benötigen?",
      other: "Ein Kunde meldet ein Produktsicherheitsproblem. Kann Ihr Team seine Entscheidung dokumentieren, pünktlich eskalieren und betroffene Nutzer erreichen?",
    },
    actions: {
      missing: "Nennen Sie einen Triage-Eigentümer und -Stellvertreter. Führen Sie einen Beispielbericht von der Aufnahme durch eine Entscheidung nach Artikel 14 zu einem Entwurf einer Benutzermitteilung.",
      partial: "Führen Sie den vorhandenen Prozess gegen eine betroffene Version aus. Notieren Sie die Bewusstseinszeit, den Entscheidungsinhaber und jede verpasste Übergabe.",
      unsure: "Bitten Sie um Unterstützung und Produktsicherheit für die letzte Übung oder den abgeschlossenen Fall. Prüfen Sie, wer Eigentümer der Meldeentscheidung war.",
      ready: "Wiederholen Sie eine kurze Übung mit dem zuständigen Stellvertreter. Überprüfen Sie die Eskalationszeiten, die Liste der betroffenen Versionen und die Route der Benutzerbenachrichtigung.",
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
  return area.examples[product] + " " + area.owner + " — " + area.actions[state] + " Relevanter Nachweis: " + area.record + ".";
}
