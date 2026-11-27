// Shared by the local self-check and the enquiry draft.
export const products = {
  gateway: "Palubní síťová brána",
  wayside: "Monitorovací zařízení traťových ploch",
  software: "Software pro údržbu železnic",
  other: "Další železniční produkt",
};

export const evidenceStates = {
  missing: "Zatím žádný záznam.",
  partial: "Částečné nebo zastaralé",
  unsure: "Musím to zkontrolovat.",
  ready: "Současný, s důkazy",
};

export const areas = [
  {
    key: "risk", title: "Hodnocení a návrh rizik", owner: "Produktové inženýrství",
    record: "vstup specifického rizika, který spojuje rozhraní, bezpečnostní požadavek a jeho výsledek ověřování",
    examples: {
      gateway: "Vaše brána obdrží aktualizaci firmwaru. Může technika ukázat, jak brána ověřuje aktualizaci před instalací?",
      wayside: "Technik na dálku mění práh monitorování. Může technika ukázat, jak zařízení omezuje tuto změnu na autorizovaného uživatele?",
      software: "Správce exportuje záznamy o flotile. Může strojírenství ukázat, které role mohou data vyvážet a jak bylo toto omezení ověřeno?",
      other: "Vyberte jedno rozhraní pro údržbu. Může strojírenství ukázat riziko, které vytváří, zvolené ovládání a výsledek testování?",
    },
    actions: {
      missing: "Vyberte jedno externě dosažitelné nebo údržbové rozhraní. Zaznamenejte jeho zamýšlené použití, věrohodné riziko, kontrolu a test, který by jej ověřil.",
      partial: "Porovnejte stávající vstup rizika s aktuálním rozhraním a uvolnění. Přidejte chybějící zdůvodnění nebo ověření.",
      unsure: "Požádejte majitele návrhu, aby získal jeden znakový vstup do rizikové skupiny a výsledek odpovídající zkoušce pro vybrané vydání.",
      ready: "Ukázka jedné změny návrhu od přezkumu a potvrzení, že jeho výsledek vstupu a ověření stále odpovídá uvolnění.",
    },
  },
  {
    key: "inventory", title: "Důkazy o komponentě a dodavateli", owner: "Propouštěcí technika",
    record: "verze programového zákona o materiálech (SBOM) vázaného na stavbu, s zaznamenanými mezery v pokrytí dodavatelů",
    examples: {
      gateway: "Dodavatel vydává poradenství pro síťovou knihovnu. Můžete určit, která brána firmware staví obsahuje postiženou verzi?",
      wayside: "Dodavatel aktualizuje komunikační modul. Můžete zmapovat jeho verzi softwaru na monitorovací zařízení, které jste odeslali?",
      software: "Závislost v žádosti o údržbu obdrží poradenství. Můžete identifikovat ovlivněné verze aplikace z vašich stavebních záznamů?",
      other: "Dodavatel zveřejňuje dílčí poradenství. Dokážete vysledovat verzi komponentu ke konkrétní konstrukci výrobku?",
    },
    actions: {
      missing: "Zmrazit identifikátor budovy. Exportovat součástku inventury, požádat chybějící verze dodavatele a zaznamenávat, kde pokrytí končí.",
      partial: "Srovnejte soupis se zvolenou konstrukcí. Označit neznámé komponenty dodavatele a přiřadit někoho získat chybějící verze.",
      unsure: "Zeptejte se majitele budovy pro SBOM odpovídající jedné uvolněné binárně a zkontrolujte, zda identifikátory odpovídají.",
      ready: "Použijte jednu složku poradenství pro sledování postižených úniků. Uložte výsledek vedle SBOM jako důkaz vysledovatelnosti.",
    },
  },
  {
    key: "response", title: "Manipulace se zranitelností a podávání zpráv", owner: "Bezpečnost výrobků",
    record: "datovaný záznam o třídění, který ukazuje dotčené verze, rozhodnutí o hlášení, jeho vlastníka a uživatelskou komunikační trasu",
    examples: {
      gateway: "Provozovatel hlásí bezpečnostní problém v bráně firmware. Dokáže váš tým identifikovat dotčené verze, posoudit oznamovatelnost a oslovit operátory, kteří je používají?",
      wayside: "Dodavatel hlásí bezpečnostní problém v poli zařízení. Může váš tým vyhodnotit postižená zařízení a oslovit provozovatele infrastruktury?",
      software: "Zákazník nahlásí bezpečnostní problém při uvolnění údržby. Může podpořit trasu k majiteli rozhodnutí a identifikovat uživatele, kteří potřebují aktualizaci?",
      other: "Zákazník nahlásí bezpečnostní problém výrobku. Může váš tým zdokumentovat své rozhodnutí, eskalovat na čas a oslovit postižené uživatele?",
    },
    actions: {
      missing: "Jmenuj majitele a zástupce. Projděte jednu zprávu o vzorku od přijetí prostřednictvím rozhodnutí podle článku 14 až po návrh oznámení uživatele.",
      partial: "Spustit stávající proces proti jedné postižené verzi. Zaznamenejte čas uvědomění, majitele rozhodnutí a všechny chybějící předání.",
      unsure: "Požádejte o podporu a zabezpečení produktů pro poslední cvičení nebo uzavřený případ. Zkontrolujte, kdo vlastnil rozhodnutí o hlášení.",
      ready: "Zopakujte krátké cvičení s velícím zástupcem. Zkontrolujte dobu eskalace, seznam přístupných verzí a uživatelskou oznamovací cestu.",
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
  return area.examples[product] + " " + area.owner + " — " + area.actions[state] + " Související podklad: " + area.record + ".";
}
