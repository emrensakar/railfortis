// Shared by the local self-check and the enquiry draft.
export const products = {
  gateway: "Onboard network ağ geçit",
  wayside: "Trackside izleme cihazı",
  software: "Demiryolu bakım yazılımı",
  other: "Başka bir demiryolu ürünü",
};

export const evidenceStates = {
  missing: "Henüz kayıt yok",
  partial: "Katılımcı veya tarih dışında",
  unsure: "Kontrol etmem gerekiyor",
  ready: "Şu anda, kanıtlarla",
};

export const areas = [
  {
    key: "risk", title: "Risk değerlendirmesi ve tasarım", owner: "Ürün mühendisliği",
    record: "Bir arayüze, bir güvenlik gereksinimine ve doğrulama sonucuna bağlı olarak belirli bir risk girişi.",
    examples: {
      gateway: "Ağ geçidiniz bir bellek güncelleme alır. Mühendislik, yüklemeden önce güncellemeyi nasıl doğrulayabilir?",
      wayside: "Bir teknisyen uzaktan bir izleme eşi değiştirir. Mühendislik, cihazın bu değişikliği yetkili bir kullanıcıya nasıl kısıtladığını gösterebilir mi?",
      software: "Bir koruyucu ihracat filosu kayıtları. Mühendislik, hangi rollerin verileri ve bu kısıtlamanın nasıl doğrulandığını gösterebilir mi?",
      other: "Bir bakım arayüzü seçin. Mühendislik, yarattığı riski gösterebilir, seçilen kontrol ve test sonucu gösterebilir mi?",
    },
    actions: {
      missing: "Bir dışsal erişilebilir veya bakım arayüzü seçin. Onun kullanımı, güvenilir bir risk, kontrol ve bunu doğrulayacak bir test.",
      partial: "Mevcut arayüz ve sürüm ile mevcut risk girişi karşılaştırın. Eksik kontrol rasyonel veya doğrulama kaydı ekleyin.",
      unsure: "Tasarım sahibinin bir imzalanmış risk girişi almasını ve seçilen sürüm için eşleşen test sonucunu almasını isteyin.",
      ready: "İncelemeden bu yana bir tasarım değişikliği ve risk girişinin ve doğrulama sonucunun hala salıverildiğini onaylayın.",
    },
  },
  {
    key: "inventory", title: "Kompozisyon ve tedarikçi kanıtları", owner: "Yayın mühendisliği",
    record: "Yapıya bağlı bir yazılım faturası (SBOM), tedarikçi kapsama boşlukları kaydedildi.",
    examples: {
      gateway: "Bir tedarikçi bir ağ kütüphanesi için danışmanlık yapar. Hangi ağ geçidi bilgisayarlarının etkilenen sürümü içerdiğini belirleyebilir misiniz?",
      wayside: "Bir tedarikçi bir iletişim modülü güncelleştirmektedir. Gönderdiğiniz izleme cihazlarına yazılım versiyonunu haritalayabilir misiniz?",
      software: "Bir bakım uygulamasında bağımlılık bir danışmanlık alır. Etkilenen uygulama sürümlerinizi yapı kayıtlarınızdan tanımlayabilir misiniz?",
      other: "Bir tedarikçi bir bileşen danışmanlığı yayınlar. Belirli bir ürün yapısına bileşeni sürümünü takip edebilir misiniz?",
    },
    actions: {
      missing: "Bir yapı tanımlayıcısı Freeze. Parça envanterini ihracat, eksik tedarikçi versiyonlarını ve kapsamın nerede biteceğini kayıt edin.",
      partial: "Seçilmiş bina ile envanteri yeniden yapılandırın. Bayrak bilinmeyen tedarikçi bileşenleri ve eksik versiyonları elde etmek için birini tayin edin.",
      unsure: "SBOM için inşa sahibine, bir çifte ait olan ve tanımlayıcıların eşleşmesini kontrol edin.",
      ready: "Etkilenen sürümleri izlemek için bir bileşen danışmanlığı kullanın. SBOM'nin izlenebilirliğin kanıtı olarak birlikte sonucu kurtarın.",
    },
  },
  {
    key: "response", title: "Güvenlik açıklarının yönetimi ve bildirimi", owner: "Ürün güvenliği",
    record: "Etkilenen versiyonları gösteren bir triage kaydı, raporlama kararı, sahibi ve kullanıcı iletişim rotası",
    examples: {
      gateway: "Bir operatör ağ geçidi bilgisayarda bir güvenlik sorunu bildiriyor. Ekibiniz etkilenen versiyonları tespit edebilir, rapor edilebilirliği değerlendirebilir ve bunları kullanarak operatörlere ulaşabilir mi?",
      wayside: "Bir tedarikçi bir alanda bir güvenlik sorunu bildiriyor. Ekibiniz etkilenen yüklemeleri değerlendirebilir ve altyapı yöneticisine ulaşabilir mi?",
      software: "Bir müşteri, bir bakım salıvermesinde güvenlik sorunu bildiriyor. Bir karar sahibine yollayabilir ve güncellemeye ihtiyaç duyan kullanıcıları tanımlayabilir mi?",
      other: "Bir müşteri bir ürün güvenlik sorunu bildiriyor. Ekibiniz kararını belgeleyebilir, zamanında yükselebilir ve etkilenen kullanıcılara ulaşabilir mi?",
    },
    actions: {
      missing: "Bir triage sahibi ve yardımcısı olarak isimlendirin. Bir makale 14 kararı ile bir taslak kullanıcı bildirimine girmek için bir örnek raporu açın.",
      partial: "Etkilenen bir sürüme karşı mevcut süreci çalıştırın. Farkındalık zamanını, karar sahibini ve herhangi bir kaçırılmış elover'ı kayıt edin.",
      unsure: "En son egzersiz veya kapalı durum için destek ve ürün güvenliği sorun. Rapor kararına kim sahip olduğunu kontrol edin.",
      ready: "Sorumlu yardımcısı ile kısa bir egzersiz tekrarlayın. Masalasyon zamanlarını kontrol edin, etkilenen dönüşüm listesini ve kullanıcı bildirim rotasını kontrol edin.",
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
  return area.examples[product] + " " + area.owner + " — " + area.actions[state] + " İlgili kayıt: " + area.record + ".";
}
