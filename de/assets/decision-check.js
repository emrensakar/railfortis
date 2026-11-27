// Lower ranks take precedence when several answers point to unfinished work.
function question(title, choices, record, cta) {
  return { title, choices, record, cta };
}
function choice(id, label, rank, reason, finding) {
  return { id, label, rank, reason, finding };
}

export const paths = {
  release: {
    label: "Bereiten Sie ein Eisenbahnprodukt für die EU-Freigabe vor",
    hint: "Folgen Sie einer Produktversion von den Schnittstellen bis zum Release-Beweis.",
    service: "assessment",
    finish: {"finding":"Ihr Freigabeumfang, Route und Testnachweis sind dokumentiert","reason":"Sie identifizierten Aufzeichnungen in allen drei Bereichen. Die Freigabeentscheidung hängt davon ab, ob diese Aufzeichnungen die gleiche Produktversion und die beabsichtigte Bahnnutzung unterstützen.","record":"Wir können die Beweise gegen den vorgeschlagenen Konformitätsweg überprüfen und eine Freigabebewertung vorlegen, in der unterstützte Ansprüche und wesentliche Lücken identifiziert werden.","cta":"Diskutieren Sie eine Release Evidenz Review"},
    questions: [
      question("Können Sie die Grenze des Produkts ziehen, das Sie auf den Markt bringen werden?", [
        choice("mapped", "Ja, einschließlich Firmware- und Lieferantenschnittstellen", 9, "Eine dokumentierte Grenze identifiziert die Version und Schnittstellen, die von dem Release-Beweis abgedeckt werden.", "Ihre Produktgrenze ist definiert"),
        choice("partial", "Wir kennen unsere Hardware, aber Lieferantenschnittstellen sind unklar", 1, "Eine unklare Lieferantenschnittstelle kann eine Sicherheitsverantwortung unzugänglich lassen.", "Die Verantwortlichkeiten der Lieferanten sind noch unklar"),
        choice("unsure", "Wir müssen uns noch auf die Grenze einigen", 1, "Bis die Produktgrenze vereinbart ist, bleibt der Umfang des Freigabenachweises unsicher.", "Ihre Produktgrenze ist noch offen")
      ], "Wir können mit Ihnen die Produktgrenze definieren und eine Umfangszeichnung erstellen, die zeigt, welche Schnittstellen in Ihre Verantwortung fallen und welche von Lieferanten abhängen.", "Besprechen Sie Ihren Produktumfang"),
      question("Hat jemand den vorgeschlagenen Weg zur Konformitätsbewertung dokumentiert?", [
        choice("reviewed", "Ja, mit einer Begründung für dieses Produkt", 9, "Eine dokumentierte Begründung gibt einem Rezensenten etwas Konkretes, das er gegen den beabsichtigten Gebrauch des Produkts beurteilen kann.", "Ihre Bewertungsroute hat eine dokumentierte Begründung"),
        choice("assumed", "Wir arbeiten von einer Annahme aus", 2, "Wenn sich die angenommene Route ändert, können sich die für die EU-Freigabe erforderlichen Beweise mit ihr ändern.", "Ihre Bewertungsroute ist immer noch eine Annahme"),
        choice("unsure", "Wir haben es noch nicht überprüft", 2, "Der Konformitätsweg wirkt sich auf die Beweise und externen Eingaben aus, die möglicherweise vor der EU-Freigabe erforderlich sind.", "Ihre Konformitätsroute muss noch überprüft werden")
      ], "Wir können den vorgeschlagenen Konformitätsweg für Ihr Eisenbahnprodukt bewerten und die Gründe und Auswirkungen auf die Freigabe dokumentieren.", "Besprechen Sie Ihre Konformitätsroute"),
      question("Kann ein Rezensent eine Sicherheitsanforderung auf einen Test für diese Version zurückführen?", [
        choice("linked", "Ja, von Anforderung bis datiertes Prüfergebnis", 9, "Ein datierter Test, der mit einer Anforderung verknüpft ist, unterstützt diesen Anspruch auf die spezifische Freisetzung.", "Ihr Testbeweis ist mit der Veröffentlichung verknüpft"),
        choice("scattered", "Datensätze existieren, aber die Links fehlen", 3, "Selbst wenn Tests existieren, machen es fehlende Links schwierig zu zeigen, welche Release-Behauptungen sie unterstützen.", "Ihre Testaufzeichnungen existieren, aber die Evidenzlinks fehlen"),
        choice("unsure", "Wir haben Lücken oder müssen noch überprüfen", 3, "Ohne eine bestätigte Abdeckung ist unklar, welche Behauptungen die technische Datei belegen kann.", "Abdeckung Ihrer Sicherheitsanforderungen ist nicht bestätigt")
      ], "Wir können die technische Datei überprüfen und feststellen, welche Release-Ansprüche unterstützende Beweise haben und welche Lücken die Veröffentlichung aufhalten könnten.", "Besprechen Sie Ihre technische Datei")
    ]
  },
  advisory: {
    label: "Reagieren Sie auf eine Sicherheitsberatung von Lieferanten",
    hint: "Verfolgen Sie die Beratung zu ausgelieferten Versionen und identifizieren Sie, wer eine Berichtsentscheidung treffen kann.",
    service: "reporting",
    finish: {"finding":"Ihre Lieferantenmitteilung ist mit den ausgelieferten Versionen verknüpft","reason":"Sie haben die relevanten Versionen und einen Meldekontakt identifiziert. Die Frage ist, was die Bekanntmachung für Eisenbahnkunden bedeutet, die diese Releases nutzen.","record":"Wir können die Beratung gegen die betroffenen Releases bewerten und deren Kundenwirkung, die Grundlage für eine Berichtsentscheidung und jede empfohlene Kundenkommunikation dokumentieren.","cta":"Besprechen Sie die Auswirkungen des Advisorys"},
    questions: [
      question("Was wissen Sie bisher über die Veranstaltung?", [
        choice("urgent", "Hinweise auf eine aktive Nutzung oder einen schwerwiegenden Produktsicherheitsvorfall", 0, "Die von Ihnen beschriebenen Zeichen rechtfertigen eine sofortige Eskalation innerhalb Ihrer Organisation, so dass geltende Berichtsfristen bewertet werden können.", "Ihre Antworten deuten auf eine dringende Berichtsentscheidung hin"),
        choice("notice", "Wir haben eine Lieferantenmitteilung über eine Schwachstelle", 9, "Eine Lieferantenmitteilung identifiziert eine Schwachstelle. Ob es eine Meldepflicht begründet, hängt vom Sachverhalt des Ereignisses ab.", "Sie haben eine Lieferanten-Schwachstelle erhalten"),
        choice("unsure", "Die Event-Details sind noch unklar", 2, "Die Unsicherheit über das Ereignis macht es schwieriger, die Dringlichkeit einer Berichtsentscheidung zu beurteilen.", "Die Art des Ereignisses ist noch unklar")
      ], "Wir können die verfügbaren Vorfallsfakten bewerten und einen Entscheidungsprotokoll erstellen, das die Berichterstattungsentscheidung des Herstellers unterstützt.", "Unterstützung bei der Berichterstattung diskutieren"),
      question("Können Sie feststellen, welche ausgelieferten Versionen die Komponente enthalten?", [
        choice("matched", "Ja, wir haben es auf unsere ausgelieferten Versionen abgestimmt", 9, "Die Versionsübereinstimmung identifiziert die Releases, die bei der Bewertung der Auswirkungen auf den Kunden berücksichtigt werden müssen.", "Sie haben die relevanten ausgelieferten Versionen identifiziert"),
        choice("inventory", "Wir haben eine Komponentenliste, aber kein Release Match", 4, "Allein ein Komponenteninventar lässt Unsicherheit darüber, welche ausgelieferten Releases relevant sind.", "Ihre Komponentenliste ist noch nicht mit den ausgelieferten Versionen übereinstimmen"),
        choice("unsure", "Wir wissen nicht, welche Versionen betroffen sind", 4, "Bis die betroffenen Versionen identifiziert sind, bleibt das Ausmaß der Kundenexposition ungewiss.", "Die betroffenen Produktversionen sind unbekannt")
      ], "Wir können beurteilen, welche versendeten Releases der Advisory betrifft und ein Versionsregister für die Kundenkommunikation vorbereiten.", "Diskutieren Sie betroffene Releases"),
      question("Wem gehört die Meldeentscheidung und Eskalation?", [
        choice("named", "Ein benannter Eigentümer und Stellvertreter mit einem Eskalationsverfahren", 9, "Ein benannter Eigentümer und ein Stellvertreter legen einen Punkt der Rechenschaftspflicht für die Berichtsentscheidung fest.", "Ihr berichtender Eigentümer und Stellvertreter sind benannt"),
        choice("informal", "Jemand behandelt es normalerweise, aber es gibt keine Übergabe", 1, "Eine informelle Übergabe kann eine zeitkritische Meldeentscheidung unbeaufsichtigt lassen.", "Ihre Berichtsübergabe ist informell"),
        choice("unsure", "Eigentum ist unklar", 1, "Wenn Entscheidungsbesitz unklar ist, kann sogar eine gut dokumentierte Warnung unbeantwortet bleiben.", "Die Verantwortung für die Berichtsentscheidung ist unklar")
      ], "Wir können eine Berichtsübergabe für Ihre Organisation entwickeln, die festlegt, wer die Entscheidung trifft und wie eine Warnung sie erreicht.", "Besprechen Sie den Besitz von Meldepflichtigen")
    ]
  },
  tender: {
    label: "Beantworten Sie die Beweisanfrage eines Eisenbahnkunden",
    hint: "Verwandeln Sie eine Tenderklausel oder einen Lieferantenfragebogen in eine Antwort, die Ihr Team begründen kann.",
    service: "assessment",
    finish: {"finding":"Ihre Ausschreibungsnachweise und Ihr Genehmigungsdatum sind identifiziert","reason":"Sie haben die Anfrage, gemeinsam nutzbare Datensätze und einen Genehmiger identifiziert. Die verbleibende Frage ist, wie gut diese Aufzeichnungen die Verpflichtungen im Angebot unterstützen.","record":"Wir können die vorgeschlagene Antwort anhand der Ausschreibungsklauseln überprüfen und eine Angebotsprüfung durchführen, in der die unterstützten Verpflichtungen und alle Qualifikationen, die es wert sind, vor Einreichung erhoben zu werden, ermittelt werden.","cta":"Besprechen Sie eine Überprüfung der Ausschreibungsnachweise"},
    questions: [
      question("Was hat der Kunde Sie gebeten zu demonstrieren?", [
        choice("product", "Produktsicherheit, Testnachweise oder Release Records", 9, "Ein Produktbeweisantrag betrifft die Sicherheitsansprüche für die im Angebot angebotene Version.", "Der Kunde verlangt Produktnachweise"),
        choice("business", "Organisationskontrollen, Kontinuität oder NIS2-bezogene Gewährleistung", 9, "Organisational Assurance betrifft, wie das Unternehmen die Sicherheit verwaltet. Kundenvertragsbedingungen allein begründen nicht die Anwendbarkeit von NIS2.", "Der Kunde fragt nach organisatorischen Kontrollen"),
        choice("unsure", "Die Anfrage mischt Begriffe oder ist unklar", 1, "Unklare Akzeptanzkriterien können zu Nacharbeiten führen, selbst wenn bereits unterstützende Datensätze vorhanden sind.", "Die Beweiserwartungen des Kunden sind unklar")
      ], "Wir können die Sicherheitsklauseln interpretieren und klärende Fragen für den Kunden darüber formulieren, welche Beweise er akzeptieren wird.", "Erörterung der Ausschreibungsanforderungen"),
      question("Können Sie jede Antwort mit einem Datensatz unterstützen, den Sie teilen können?", [
        choice("ready", "Ja, wir haben die Aufzeichnungen zum Teilen überprüft", 9, "Aufzeichnungen, die für die gemeinsame Nutzung überprüft wurden, können im Rahmen der spezifischen Tenderverpflichtungen berücksichtigt werden.", "Sie haben die Beweise für den Austausch überprüft"),
        choice("supplier", "Ein Key Record muss von einem Lieferanten stammen", 2, "Ein fehlender Lieferantendatensatz kann ein Gebot verzögern, selbst wenn der andere Beweis verfügbar ist.", "Ihre Tenderantwort hängt von den Lieferantennachweisen ab"),
        choice("unsure", "Einige Ansprüche haben keinen verifizierten oder teilbaren Datensatz", 3, "Ein Anspruch ohne verifizierte, austauschbare Beweise muss möglicherweise vor der Einreichung qualifiziert werden.", "Einige Ausschreibungsanträge benötigen noch verifizierte Beweise")
      ], "Wir können die angeforderten Nachweise überprüfen und ein Ausschreibungsregister erstellen, aus dem hervorgeht, welche Ansprüche unterstützt werden können und wo Lieferanteneingaben erforderlich sind.", "Besprechen Sie Ihre Tender-Beweise"),
      question("Wer kann vor Ablauf der Ausschreibungsfrist Ausnahmen genehmigen?", [
        choice("assigned", "Wir haben ein Genehmigungs- und Überprüfungsdatum", 9, "Anhand eines Genehmigungs- und Überprüfungstermins wird angegeben, wo die Ausschreibungsausnahmen beschlossen werden können.", "Ihr Tender-Genehmigungs- und Überprüfungstermin ist festgelegt"),
        choice("open", "Ausnahmen haben keinen vereinbarten Eigentümer oder Frist", 4, "Eine ungelöste Ausnahme kann zu einer Verpflichtung werden, wenn sie in das eingereichte Angebot übergeht.", "Tender Ausnahmen noch fehlt ein Eigentümer oder Frist"),
        choice("unsure", "Wir müssen den Genehmigungsprozess noch bestätigen", 4, "Ohne einen bestätigten Genehmigungsprozess ist unklar, wer eine Kundenanforderung akzeptieren oder qualifizieren kann.", "Ihr Ausschreibungsgenehmigungsprozess ist nicht bestätigt")
      ], "Wir können Ausnahmen von den Ausschreibungsanforderungen überprüfen und einen Genehmigungsbrief erstellen, in dem die Verpflichtungen aufgeführt sind, für die eine Entscheidung erforderlich ist.", "Besprechen Sie Ihre Tender-Ausnahmen")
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
  return [plan.path.label, "", "Ihr Selbstcheck-Ergebnis", plan.finding, plan.reason, "", "Wie RailFortis helfen kann", plan.record.replace(/^We can/, "RailFortis kann"), "", "Deine Antworten",
    ...plan.path.questions.map((q, i) => q.title + "\n" + plan.answers[i].label)].join("\n");
}
