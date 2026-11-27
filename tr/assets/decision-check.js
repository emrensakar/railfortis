// Lower ranks take precedence when several answers point to unfinished work.
function question(title, choices, record, cta) {
  return { title, choices, record, cta };
}
function choice(id, label, rank, reason, finding) {
  return { id, label, rank, reason, finding };
}

export const paths = {
  release: {
    label: "Bir demiryolu ürününü AB pazarına hazırlamak",
    hint: "arabirimlerinden bir ürün versiyonunu serbest bırakılmasına izleyin.",
    service: "assessment",
    finish: {"finding":"Ürün kapsamınız, uygunluk yolunuz ve test kanıtlarınız belgelenmiş","reason":"Üç alanda da kayıt bulunduğunu belirttiniz. Pazara sunma kararı, kayıtların aynı ürün sürümünü ve amaçlanan demiryolu kullanımını destekleyip desteklemediğine bağlıdır.","record":"Kanıtları önerilen uygunluk yoluna göre inceleyip hangi beyanların desteklendiğini ve önemli eksikleri gösteren bir pazara çıkış değerlendirmesi sunabiliriz.","cta":"Pazara sunma kanıtlarını görüşelim"},
    questions: [
      question("Pazara sunacağınız ürünün sınırlarını tanımlayabiliyor musunuz?", [
        choice("mapped", "Evet, aygıt yazılımı ve tedarikçi arayüzleri dâhil", 9, "Belgelenen ürün sınırı, kanıtların hangi sürümü ve arayüzleri kapsadığını gösterir.", "Ürün sınırınız tanımlanmış"),
        choice("partial", "Donanımımızı biliyoruz, ancak tedarikçi arayüzleri net değil", 1, "Belirsiz bir tedarikçi arayüzü, güvenlik sorumluluğunun açıkta kalmasına yol açabilir.", "Tedarikçi sorumlulukları hala belirsiz"),
        choice("unsure", "Ürün sınırı üzerinde henüz anlaşmadık", 1, "Ürün sınırı kabul edilene kadar, serbest bırakılması kanıtlarının kapsamı belirsizdir.", "Ürün sınırınız henüz net değil")
      ], "Ürün sınırını sizinle tanımlayıp hangi arayüzlerin sizin sorumluluğunuzda olduğunu ve hangilerinin tedarikçilere bağlı olduğunu gösteren bir kapsam çizimi hazırlayabiliriz.", "Ürününüzün kapsamını görüşelim"),
      question("Önerilen uygunluk değerlendirme yolu ve gerekçesi belgelendi mi?", [
        choice("reviewed", "Evet, bu ürüne özgü gerekçesiyle belgelendi", 9, "Belgelenmiş bir gerekçe, önerilen uygunluk yolunun ürünün amaçlanan kullanımına göre değerlendirilmesini sağlar.", "Uygunluk değerlendirme yolunuzun gerekçesi belgelenmiş"),
        choice("assumed", "Bir varsayıma dayanıyoruz", 2, "Tahmin edilen rota değişiklikleri varsa, AB serbestliği için gerekli kanıtlar onunla değişebilir.", "Uygunluk değerlendirme yolunuz hâlâ bir varsayıma dayanıyor"),
        choice("unsure", "Henüz incelemedik", 2, "Uygunluk rotası, AB serbest bırakılmasından önce ihtiyaç duyulan kanıt ve dış girdileri etkiler.", "Uygunluk değerlendirme yolunuz henüz incelenmemiş")
      ], "Demiryolu ürününüz için önerilen uygunluk değerlendirme yolunu inceleyip gerekçesini ve pazara çıkışa etkilerini belgeleyebiliriz.", "Uygunluk değerlendirme yolunuzu görüşelim"),
      question("Bir güvenlik gerekliliği bu sürüme ait bir test sonucuyla eşleştirilebiliyor mu?", [
        choice("linked", "Evet, gereklilikten tarihli test sonucuna kadar izlenebiliyor", 9, "Bir gerekliliğe bağlı ve tarihli test sonucu, ilgili ürün sürümü için kanıt niteliğindedir.", "Test kanıtınız ürün sürümüyle ilişkilendirilmiş"),
        choice("scattered", "Kayıtlar var, ancak bağlantılar eksik", 3, "Testlerin var olduğu yerde bile, eksik bağlantılar hangi salıverdiklerini göstermek zorlaşır.", "Test kayıtlarınız mevcut, ancak gerekliliklerle bağlantıları eksik"),
        choice("unsure", "Eksiklerimiz var veya henüz kontrol etmedik", 3, "Kapsam doğrulanmadığında, teknik dosyanın hangi beyanları desteklediği belirsiz kalır.", "Güvenlik gereksinimlerinizin kapatılması, onaylanmamış")
      ], "Teknik dosyayı inceleyip hangi ürün beyanlarının kanıtlarla desteklendiğini ve hangi eksiklerin pazara çıkışı geciktirebileceğini belirleyebiliriz.", "Teknik dosyanızı görüşelim")
    ]
  },
  advisory: {
    label: "Bir tedarikçinin güvenlik duyurusunu değerlendirmek",
    hint: "Adımları göndermek ve kimin rapor kararı yapabileceğini tanımlamak için tavsiyeyi izleyin.",
    service: "reporting",
    finish: {"finding":"Tedarikçi duyurusu teslim edilen ürün sürümleriyle eşleştirilmiş","reason":"İlgili sürümleri ve bildirim irtibatını belirttiniz. Şimdi değerlendirilmesi gereken konu, duyurunun bu sürümleri kullanan demiryolu müşterilerine etkisidir.","record":"Duyuruyu ilgili sürümler açısından değerlendirip müşterilere etkisini, bildirim kararının dayanağını ve önerilen müşteri iletişimini belgeleyebiliriz.","cta":"Duyurunun etkisini görüşelim"},
    questions: [
      question("Şimdiye kadar olay hakkında ne biliyorsunuz?", [
        choice("urgent", "Kanıt, aktif bir sömürü veya ciddi bir ürün güvenlik olayı öneriyor", 0, "Kuruluşunuzda derhal taahhüt açıklanan işaretler, bu nedenle geçerli raporlama tarihleri değerlendirilebilir.", "Yanıtlarınız bildirim konusunda acil karar gerektiğine işaret ediyor"),
        choice("notice", "Tedarikçiden bir güvenlik açığı duyurusu aldık", 9, "Tedarikçi duyurusu bir güvenlik açığını bildirir. Mevzuat kapsamında bildirim gerekip gerekmediği olayın koşullarına bağlıdır.", "Tedarikçiden bir güvenlik açığı duyurusu almışsınız"),
        choice("unsure", "Olay detayları hala belirsiz", 2, "Olayla ilgili belirsizlik, bir raporlama kararının aciliyetini yargılamak için daha zor hale getirir.", "Etkinliğin doğası hala belirsiz")
      ], "Olayla ilgili mevcut bilgileri değerlendirip üreticinin bildirim kararına dayanak oluşturan bir karar kaydı hazırlayabiliriz.", "Bildirim desteğini görüşelim"),
      question("Bileşenin teslim edilmiş hangi sürümlerde bulunduğunu belirleyebiliyor musunuz?", [
        choice("matched", "Evet, bileşeni teslim ettiğimiz sürümlerle eşleştirdik", 9, "Versiyon maçı, müşteri etkisini değerlendirdiğinde dikkate almak için sürümleri tanımlar.", "İlgili ürün sürümleri belirlenmiş"),
        choice("inventory", "Bileşen listemiz var, ancak ürün sürümleriyle henüz eşleştirilmedi", 4, "Bileşen listesi tek başına hangi ürün sürümlerinin etkilendiğini göstermez.", "Bileşen listeniz teslim edilen sürümlerle henüz eşleştirilmemiş"),
        choice("unsure", "Hangi sürümlerin etkilendiğini bilmiyoruz", 4, "Etkilenen sürümler tespit edilene kadar, müşteri maruz kalma oranı belirsiz kalır.", "Etkilenen ürün versiyonları bilinmemektedir")
      ], "Duyurunun teslim edilmiş hangi sürümleri etkilediğini değerlendirip müşterilerle iletişimde kullanılacak bir sürüm listesi hazırlayabiliriz.", "Etkilenen sürümleri görüşelim"),
      question("Bildirim kararından ve olayın yetkili kişilere iletilmesinden kim sorumlu?", [
        choice("named", "Bir isim sahibi ve bir escalation prosedürü ile yardımcısı", 9, "Bir isim sahibi ve yardımcısı, raporlama kararı için bir hesap verebilir.", "Bildirim sorumlusu ve vekili belirlenmiş"),
        choice("informal", "Birisi genellikle onu idare eder, ama elover yok", 1, "Resmi olmayan bir elover, istenmeyen raporlama kararından kaçınabilir.", "Bildirim sorumluluğunun devri resmî bir sürece bağlanmamış"),
        choice("unsure", "Sahiplik belirsizdir", 1, "Karar sahipliği belirsiz olduğunda, iyi niyetli bir uyarı bile cevapsız gidebilir.", "Raporlama kararının sorumluluğu belirsizdir")
      ], "Kuruluşunuz için bildirim kararını kimin vereceğini ve uyarının bu kişiye nasıl ulaşacağını tanımlayan bir devir süreci hazırlayabiliriz.", "Bildirim sorumluluğunu görüşelim")
    ]
  },
  tender: {
    label: "Bir demiryolu müşterisinin kanıt talebini yanıtlamak",
    hint: "Takımınızın yanıtına bir ihale veya tedarikçi anketini geri çevir.",
    service: "assessment",
    finish: {"finding":"İhale kanıtlarınız ve onay tarihiniz belirlenmiş","reason":"Talebi, paylaşılabilir kayıtları ve onay sorumlusunu belirttiniz. Teklifinizdeki taahhütlerin bu kayıtlarla ne ölçüde desteklendiği ayrıca değerlendirilir.","record":"Teklif taslağını ihale şartlarına göre inceleyip kanıtlanan taahhütleri ve teslim öncesinde açıklığa kavuşturulması gereken noktaları belirleyebiliriz.","cta":"İhale belgelerinizi görüşelim"},
    questions: [
      question("Müşteriniz neyi kanıtlamanızı istedi?", [
        choice("product", "Ürün güvenliği, kanıtları test etmek veya salıverme kayıtları", 9, "Bir ürün kanıtı teklifte sunulan sürüm için güvenlik iddialarını endişelendirir.", "Müşteri ürün kanıtı için soruyor"),
        choice("business", "Kurumsal kontroller, süreklilik veya NIS2 ile ilgili güvence", 9, "Organizasyonel güvence, işletmenin güvenliği nasıl yöneteceği konusunda endişe eder. Müşteri sözleşme şartları yalnızca NIS2 uygulanabilirliği oluşturmaz.", "Müşteri organizasyon kontrolleri hakkında soruyor"),
        choice("unsure", "İstek karışımları veya belirsizdir", 1, "Unclear kabul kriteri, kayıtları zaten mevcut olduğunda bile yeniden çalışmaya yol açabilir.", "Müşterinin kanıt beklentileri belirsiz")
      ], "Güvenlik şartlarını yorumlayıp müşteriye hangi kanıtları kabul edeceğini sormak üzere açıklama talepleri hazırlayabiliriz.", "İhale şartlarını görüşelim"),
      question("Her yanıtı, paylaşmanıza izin verilen bir kayıtla destekleyebiliyor musunuz?", [
        choice("ready", "Evet, kayıtların paylaşılabilir olduğunu kontrol ettik", 9, "Paylaşım için gözden geçirilen kayıtlar belirli ihale taahhütlerine karşı göz önünde bulundurmak için mevcuttur.", "Kanıtların paylaşılabilirliğini incelemişsiniz"),
        choice("supplier", "Bir tedarikçiden anahtar bir kayıt gelmelidir", 2, "Eksik bir tedarikçi kaydı, diğer kanıtlar mevcut olduğunda bile bir teklifi geciktirebilir.", "Teklifiniz tedarikçi kanıtına bağlı"),
        choice("unsure", "Bazı iddiaların doğrulanmış veya paylaşılabilir bir kaydı yok", 3, "Paylaşılabilir bir kayıtla doğrulanmayan bir iddia için teklif verilmeden önce çekince belirtilmesi gerekebilir.", "Bazı ihale iddiaları hala doğrulanmış kanıtlara ihtiyaç duyuyor")
      ], "İstenen kanıtları inceleyip hangi beyanların desteklendiğini ve nerede tedarikçi girdisi gerektiğini gösteren bir ihale kaydı hazırlayabiliriz.", "İhalede sunacağınız kanıtları görüşelim"),
      question("İhale süresinden önce istisnaları kim onaylayabilir?", [
        choice("assigned", "Onay sorumlusu ve inceleme tarihi belirli", 9, "Bir onaylayıcı ve inceleme tarihi, ihale istisnalarının karar verebileceğini tanımlar.", "İhale onay sorumlusu ve inceleme tarihi belirlenmiş"),
        choice("open", "İstisnalar kabul edilen bir sahibi veya son tarihe sahip değildir", 4, "Çözülmemiş bir istisna, sunulan teklife girerse bir taahhüte dönüşebilir.", "Tender istisnaları hala bir sahibi ya da son tarih eksikliği"),
        choice("unsure", "Onay sürecini henüz doğrulamadık", 4, "Onay süreci net değilse bir müşteri şartını kimin kabul edebileceği veya hangi çekinceyle karşılayabileceği de belirsiz kalır.", "İhale onay süreciniz henüz doğrulanmamış")
      ], "İhale şartlarına ilişkin istisnaları inceleyip karar gerektiren taahhütleri içeren bir onay notu hazırlayabiliriz.", "İhaledeki istisnaları görüşelim")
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
  return [plan.path.label, "", "Hazırlık kontrolünüzün sonucu", plan.finding, plan.reason, "", "RailFortis nasıl yardımcı olabilir", plan.record.replace(/^We can/, "RailFortis"), "", "Yanıtlarınız",
    ...plan.path.questions.map((q, i) => q.title + "\n" + plan.answers[i].label)].join("\n");
}
