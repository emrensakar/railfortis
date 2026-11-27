// Lower ranks take precedence when several answers point to unfinished work.
function question(title, choices, record, cta) {
  return { title, choices, record, cta };
}
function choice(id, label, rank, reason, finding) {
  return { id, label, rank, reason, finding };
}

export const paths = {
  release: {
    label: "Připravte železniční produkt pro uvolnění z EU",
    hint: "Postupujte podle jedné verze produktu od rozhraní až k důkazům o uvolnění.",
    service: "assessment",
    finish: {"finding":"Vaše důkazy o uvolnění jsou zdokumentovány.","reason":"Identifikovali jste záznamy ve všech třech oblastech. Rozhodnutí o uvolnění závisí na tom, zda tyto záznamy podporují stejnou verzi výrobku a zamýšlené použití železnice.","record":"Můžeme přezkoumat důkazy proti navrhované trase shody a poskytnout posouzení uvolnění, které by identifikovalo podložená tvrzení a jakékoli materiální nedostatky.","cta":"Projednat přezkum důkazů o propuštění"},
    questions: [
      question("Můžete nakreslit hranici produktu, který dáte na trh?", [
        choice("mapped", "Ano, včetně firmwaru a dodavatelských rozhraní", 9, "Dokumentovaná hranice identifikuje verzi a rozhraní, na něž se vztahují důkazy o uvolnění.", "Hranice vašeho produktu je definována"),
        choice("partial", "Známe naše hardware, ale rozhraní dodavatelů jsou nejasná.", 1, "Nejasné dodavatelské rozhraní může ponechat bezpečnostní odpovědnost nepřidělenou.", "Odpovědnost dodavatele je stále nejasná."),
        choice("unsure", "Ještě jsme se nedohodli na hranici.", 1, "Dokud nebude dohodnuta hranice výrobku, rozsah důkazů o uvolnění zůstává nejistý.", "Hranice vašeho produktu je stále otevřená.")
      ], "Můžeme definovat hranici produktu s vámi a připravit výkres rozsahu, který ukazuje, která rozhraní spadají do vaší odpovědnosti a která závisí na dodavatelích.", "Diskutujte o své produktové oblasti"),
      question("Zadokumentoval někdo navrhovanou trasu posuzování shody?", [
        choice("reviewed", "Ano, s odůvodněním pro tento výrobek", 9, "Dokumentované zdůvodnění dává recenzentovi něco konkrétního k posouzení proti zamýšlenému použití výrobku.", "Vaše cesta hodnocení má zdokumentované zdůvodnění"),
        choice("assumed", "Pracujeme na předpokladu.", 2, "Pokud se předpokládaná trasa změní, mohou se s ní změnit důkazy potřebné pro uvolnění z EU.", "Vaše cesta hodnocení je stále předpoklad."),
        choice("unsure", "Ještě jsme to neprobrali.", 2, "Trasa shody má vliv na důkazy a vnější vstupy, které mohou být potřebné před propuštěním EU.", "Vaše trasa shody ještě nebyla přezkoumána.")
      ], "Můžeme posoudit navrhovanou trasu shody pro váš železniční výrobek a zdokumentovat důvody a důsledky pro uvolnění.", "Diskutujte o své tratě shody"),
      question("Může recenzent vysledovat bezpečnostní požadavek na test pro tuto verzi?", [
        choice("linked", "Ano, od požadavku po datovaný výsledek zkoušky", 9, "Datovaný test spojený s požadavkem tento požadavek podporuje.", "Váš důkaz je spojen s propuštěním."),
        choice("scattered", "Záznamy existují, ale odkazy chybí.", 3, "I tam, kde existují testy, chybějící odkazy ztěžují ukázat, které tvrzení o vydání podporují.", "Vaše testovací záznamy existují, ale důkazy chybí."),
        choice("unsure", "Máme mezery, nebo ještě musíme zkontrolovat", 3, "Bez potvrzeného pokrytí není jasné, které tvrzení může technická dokumentace odůvodnit.", "Pokrytí vašich bezpečnostních požadavků není potvrzeno.")
      ], "Můžeme přezkoumat technickou dokumentaci a určit, které žádosti o vydání mají důkazy a které mezery by mohly zdržet uvolnění.", "Diskutujte svůj technický soubor")
    ]
  },
  advisory: {
    label: "Odpovědnost za bezpečnostní poradenství dodavatele",
    hint: "Vystopujte doporučení pro odeslané verze a identifikujte, kdo může učinit rozhodnutí o hlášení.",
    service: "reporting",
    finish: {"finding":"Oznámení dodavatele je spojeno s dodávanými verzemi","reason":"Identifikovali jste příslušné verze a kontakt. Otázkou je, co oznámení znamená pro železniční zákazníky, kteří tyto zprávy používají.","record":"Můžeme posoudit poradenství proti postiženým únikům a zdokumentovat jeho dopad na zákazníka, základ pro rozhodnutí o podávání zpráv a doporučenou komunikaci zákazníků.","cta":"Diskutujte o dopadu poradenství"},
    questions: [
      question("Co o té události zatím víte?", [
        choice("urgent", "Důkazy naznačují aktivní vykořisťování nebo závažný incident v oblasti bezpečnosti výrobku", 0, "Znaky, které jste popsal, vyžadují okamžitou eskalaci ve vaší organizaci, aby mohly být posouzeny příslušné lhůty pro podávání zpráv.", "Vaše odpovědi naznačují naléhavé rozhodnutí o hlášení."),
        choice("notice", "Máme oznámení dodavatele o zranitelnosti.", 9, "Oznámení dodavatele identifikuje zranitelnost. Zda vytvoří oznamovací povinnost, závisí na skutkových skutečnostech události.", "Obdrželi jste oznámení o zranitelnosti dodavatele"),
        choice("unsure", "Detaily událostí jsou stále nejasné.", 2, "Nejistota ohledně této události ztěžuje posouzení naléhavosti rozhodnutí o hlášení.", "Povaha události je stále nejasná.")
      ], "Můžeme vyhodnotit dostupné skutečnosti o incidentech a připravit rozhodovací záznam podporující rozhodnutí výrobce o hlášení.", "Diskuse o podpoře pro podávání zpráv"),
      question("Můžete určit, které odeslané verze obsahují součástku?", [
        choice("matched", "Ano, porovnali jsme to s našimi dodanými verzemi.", 9, "Verze odpovídá identifikuje verze, které je třeba zvážit při posuzování dopadu zákazníka.", "Identifikovali jste příslušné odeslané verze"),
        choice("inventory", "Máme seznam komponentů, ale žádná shoda.", 4, "Samotný soupis složek zanechává nejistotu, o kterou jsou dodávány zprávy.", "Váš seznam komponentů ještě není srovnáván s dodávanými verzemi"),
        choice("unsure", "Nevíme, které verze jsou ovlivněny", 4, "Dokud nebudou identifikovány dotčené verze, zůstává rozsah expozice zákazníků nejistý.", "Postižené verze přípravku nejsou známy")
      ], "Můžeme posoudit, které odeslané zprávy mají vliv na poradenství a připravit seznam verzí pro komunikaci se zákazníky.", "Diskuse o ovlivněných únicích"),
      question("Kdo vlastní rozhodnutí o hlášení a eskalaci?", [
        choice("named", "Jmenovaný vlastník a zástupce s eskalačním postupem", 9, "Jmenovaný vlastník a zástupce stanoví místo odpovědnosti za rozhodnutí o hlášení.", "Váš majitel a zástupce jsou jmenováni"),
        choice("informal", "Někdo to obvykle zvládne, ale není tu žádná předání.", 1, "Neformální předání může ponechat časově citlivé rozhodnutí o podávání zpráv bez dozoru.", "Vaše předání je neformální."),
        choice("unsure", "Vlastnictví je nejasné.", 1, "Pokud je vlastnictví rozhodnutí nejasné, i dobře zdokumentovaný záznam může zůstat nezodpovězen.", "Odpovědnost za rozhodnutí o hlášení není jasná")
      ], "Můžeme pro vaši organizaci vytvořit zprávu, která určí, kdo rozhodne a jak se k nim dostane výstraha.", "Diskuse o vlastnictví vykazujícího subjektu")
    ]
  },
  tender: {
    label: "Odpovězte na žádost železničního zákazníka o důkazy",
    hint: "Přeměnit doložku o výběrovém řízení nebo dodavatelský dotazník na odpověď, kterou váš tým může doložit.",
    service: "assessment",
    finish: {"finding":"Vaše nabídka důkazy a datum schválení jsou určeny","reason":"Identifikovali jste žádost, sdílené záznamy a přistupujícího. Zbývající otázkou je, jak dobře tyto záznamy podporují závazky uvedené v nabídce.","record":"Můžeme přezkoumat navrhovanou odpověď proti doložkám o nabídkovém řízení a poskytnout přezkum nabídky určující podporované závazky a veškeré kvalifikace, které stojí za to zvýšit před předložením.","cta":"Projednat přezkum důkazů v rámci nabídkového řízení"},
    questions: [
      question("Co po vás zákazník chtěl, abyste předvedl?", [
        choice("product", "Bezpečnost výrobku, zkušební důkazy nebo záznamy o uvolnění", 9, "Žádost o důkaz výrobku se týká žádostí o jistotu pro verzi nabízenou v nabídce.", "Zákazník žádá o důkaz výrobku"),
        choice("business", "Organizační kontroly, kontinuita nebo zajištění související s NIS2@@", 9, "Organizační zajištění se týká toho, jak podnik řídí bezpečnost. Samotné smluvní podmínky zákazníků nestanovují použitelnost NIS2.", "Zákazník se ptá na organizační kontroly"),
        choice("unsure", "Požadavek mísí podmínky nebo je nejasný", 1, "Nejasná kritéria pro přijetí mohou vést k přepracování, i když již existují podpůrné záznamy.", "Předvídání zákazníků ohledně důkazů jsou nejasná.")
      ], "Můžeme interpretovat bezpečnostní doložky a návrhy vyjasnění pro zákazníka o tom, jaké důkazy přijmou.", "Projednat požadavky nabídkového řízení"),
      question("Můžete podpořit každou odpověď se záznamem, který můžete sdílet?", [
        choice("ready", "Ano, prošli jsme záznamy o sdílení.", 9, "Záznamy přezkoumané pro sdílení jsou k dispozici k posouzení proti konkrétním závazkům nabídkového řízení.", "Zhodnotil jste důkazy pro sdílení"),
        choice("supplier", "Klíčové záznamy musí pocházet od dodavatele", 2, "Pohřešovaný dodavatel může nabídku odložit i v případě, že jsou k dispozici ostatní důkazy.", "Vaše nabídka závisí na důkazních údajích dodavatele."),
        choice("unsure", "Některá tvrzení nemají ověřený ani sdílený záznam", 3, "Tvrzení bez ověření může vyžadovat kvalifikaci před předložením.", "Některá nabídková řízení stále vyžadují ověřené důkazy")
      ], "Požadované důkazy můžeme přezkoumat a připravit seznam výběrových řízení, který by ukazoval, která tvrzení lze podpořit a kde je třeba zadat dodavatele.", "Promluvte si o svých důkazech."),
      question("Kdo může schválit výjimky před uplynutím lhůty pro podání nabídky?", [
        choice("assigned", "Máme příchozí a revizní datum", 9, "Přístupný a datum přezkumu určí, kde je možné rozhodnout o výjimkách z nabídkového řízení.", "Váš uchazeč a datum přezkoumání jsou stanoveny"),
        choice("open", "Výjimky nemají dohodnutého vlastníka ani lhůtu", 4, "Nevyřešená výjimka se může změnit v závazek, pokud přechází do předložené nabídky.", "Výjimky z nabídkového řízení stále postrádají vlastníka nebo lhůtu"),
        choice("unsure", "Musíme ještě potvrdit schvalovací proces.", 4, "Bez potvrzeného schvalovacího procesu není jasné, kdo může akceptovat nebo kvalifikovat požadavek zákazníka.", "Váš proces schválení nabídky je nepotvrzen.")
      ], "Můžeme přezkoumat výjimky z požadavků nabídkového řízení a připravit schvalovací zprávu, která určí závazky, které potřebují rozhodnutí.", "Diskutujte o svých výjimkách z výběrového řízení")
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
  return [plan.path.label, "", "Výsledek orientačního posouzení", plan.finding, plan.reason, "", "Jak RailFortis může pomoci", plan.record.replace(/^We can/, "RailFortis může"), "", "Vaše odpovědi",
    ...plan.path.questions.map((q, i) => q.title + "\n" + plan.answers[i].label)].join("\n");
}
