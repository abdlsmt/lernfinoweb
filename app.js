/* ==========================================================================
   Lernfino Official Coming Soon Website — Interactive Engine (TR | EN | DE)
   Features German audio and contextual dictionary preview
   ========================================================================== */

const I18N = {
  tr: {
    pageTitle: "Lernfino · A1–C1 Almanca ve Sınav Hazırlığı · Çok yakında",
    "nav.demo": "Canlı Demo",
    "nav.features": "Özellikler",
    "nav.how": "Nasıl Çalışır?",
    "nav.channel": "YouTube",
    "nav.launch": "Lansman",
    "nav.tools": "Çalışma Araçları",
    "nav.cta": "Haberdar Ol",
    "nav.compare": "Uygulamada Bugün",
    "compare.eyebrow": "UYGULAMADA BUGÜN",
    "compare.title": "Lernfino'da Öne Çıkanlar",
    "compare.subtitle": "Uygulamada seni bekleyen temel modüller. Android ve iOS için herkese açık yayın çok yakında.",
    "compare.c1Title": "Öğrenme yolu (A1–C1)",
    "compare.c1Desc": "Diyalog, hikâye, kelime ve gramer üniteleri. Yazma, konuşma ve rol oyunları için ücretsiz, cihaz içi otomatik değerlendirme.",
    "compare.c2Title": "Sağlık Almancası (Beta)",
    "compare.c2Desc": "Pflege, Altenpflege, Medizin, Ergotherapie ve Physiotherapie alanlarını keşfedin. FSP Hasta Simülasyonu Pro ve Sınav Pass’e dâhil.",
    "compare.c3Title": "Bağlamsal Sözlük & SRS",
    "compare.c3Desc": "Hikâyelerde veya video dökümlerinde istediğiniz kelimeye dokunup artikelini (der/die/das), çoğul halini ve dilbilgisi notunu görün; SRS defterine ekleyin.",
    "compare.c4Title": "Canlı Düello",
    "compare.c4Desc": "Karma Arena’da oynayın, arkadaşınızı davet edin ve rövanş yapın.",
    "compare.c5Title": "Bağımsız sınav denemeleri",
    "compare.c5Desc": "Goethe, telc, ÖSD, DTZ, Goethe C1, telc C1 Hochschule ve TestDaF’a hazırlanın. İsteğe bağlı yapay zekâ yazma ve konuşma değerlendirmesi alın, sonuç ekranından kelime kaydedin.",
    "compare.c6Title": "Fino yapay zekâ asistanı",
    "compare.c6Desc": "Fino’ya sırada ne çalışacağınızı veya uygulamada bir özelliği nerede bulacağınızı sorun.",
    "more.eyebrow": "EK ÇALIŞMA ARAÇLARI",
    "more.title": "Kendi hızınızda çalışın",
    "more.subtitle": "Günlük hayat senaryoları, gramer alıştırmaları, çevrimdışı paketler ve ilerleme takibi.",
    "more.m1Title": "Dilbilgisi Antrenörleri",
    "more.m1Desc": "Hâller ve edatlar (Kasus), kelimeleri sıralayarak cümle kurma (süreli sprint modu dâhil) ve edatlı fiiller. Yanlış cevaplar hata defterinize eklenir.",
    "more.m2Title": "Kitap Okuyucu, Podcast ve Kulaklık Modu",
    "more.m2Desc": "Kitap okuyucuda akıcı biçimde ilerleyin ve tek dokunuşla sözlüğü açın. Podcast dinleyin veya Kulaklık Modu ile ekran kilitliyken arka planda dinlemeye devam edin.",
    "more.m3Title": "Almanya’da Hayat",
    "more.m3Desc": "Günlük durumlara diyalog, alıştırma ve rol oyunuyla hazırlanın. Ücretsiz erişim A1 ile başlar. Plus, Pro ve Sınav Pass tüm Almanya’da Hayat senaryolarını içerir.",
    "more.m4Title": "İsteğe bağlı yapay zekâ geri bildirimi",
    "more.m4Desc": "Ücretsiz cihaz içi otomatik değerlendirme ayrı çalışır. Yazma ve konuşmaya yönelik isteğe bağlı geri bildirim <strong>Yapay zekâ</strong> etiketi taşır. Bu özellik 18 yaş ve üzeri kullanıcılar içindir, Lernfino hesabı ve açık onay gerektirir. Yanıtlar yalnızca onaydan sonra gönderilir ve plan limitleri geçerlidir.",
    "more.m5Title": "Çevrimdışı Paketler",
    "more.m5Desc": "Seçili seviyeler için paketleri indirin ve internet olmadan çalışmaya devam edin.",
    "more.m6Title": "Hedefler, Seri ve İlerleme",
    "more.m6Desc": "Günlük hedef belirleyin, serinizi koruyun ve ilerlemenizi tek bakışta görün.",
    "plans.eyebrow": "ÜCRETSİZ VE ÜCRETLİ PLANLAR",
    "plans.title": "Ücretsiz Başlayın, Daha Fazlasını İstediğinizde Yükseltin",
    "plans.subtitle": "Uygun Plus ve Pro aboneliklerinde ilk fatura dönemine %50 lansman indirimi uygulanır. İlk ödeme, yenileme ve iptal koşullarını Fiyatlandırma sayfasında inceleyin.",
    "plans.freeTitle": "Ücretsiz",
    "plans.freeDesc": "A1 ile başlayın, üst seviyelerden seçili üniteleri ve kitap bölümlerini deneyin. Günlük pratik sınırları geçerlidir. Hesap başına 2 yapay zekâ yazma ve 2 konuşma değerlendirmesi dâhil. Reklam gösterilebilir.",
    "plans.plusTitle": "Plus",
    "plans.plusDesc": "A1–C1 öğrenme yolunun tamamına, kitaplara, Almanya’da Hayat senaryolarına ve temel sınav denemelerine reklamsız erişin. Ayda 5 yapay zekâ yazma ve 2 konuşma değerlendirmesi dâhil.",
    "plans.proTitle": "Pro",
    "plans.proDesc": "Goethe C1 ve telc C1 Hochschule sınavlarının tamamına, TestDaF’a, FSP Hasta Simülasyonu’na ve Canlı Yapay Zekâ Konuşma Partneri’ne erişin. Ayda 45 yapay zekâ yazma ve 15 konuşma değerlendirmesi.",
    "plans.passTitle": "Sınav Pass",
    "plans.passDesc": "12 hafta boyunca reklamsız Pro erişimi ve toplam 120 yapay zekâ yazma ile 40 konuşma değerlendirmesi içerir. Sınav Pass otomatik yenilenmez.",
    "plans.cta": "Fiyatlandırmayı Gör",

    "hero.badge": "Çok yakında · Android ve iOS",
    "hero.title": "Fino ile adım adım <span class=\"highlight-gold\">Almanca</span>",
    "hero.subtitle": "Almancayı C1 dâhil A1–C1 öğrenme yolunda adım adım öğrenin. Süreli denemeler ve isteğe bağlı yapay zekâ yazma ve konuşma değerlendirmesiyle sınavlara hazırlanın.",
    "hero.ctaPrimary": "Lansmandan Haberdar Ol",
    "hero.ctaSecondary": "Canlı Demoyu Dene",
    "hero.stat1Num": "A1–C1",
    "hero.stat1Label": "Öğrenme yolu",
    "hero.stat1Sub": "Diyalog, hikâye, kelime ve gramer",
    "hero.stat2Num": "A1–C1",
    "hero.stat2Label": "Bağımsız sınav hazırlığı",
    "hero.stat2Sub": "Goethe, telc, ÖSD, DTZ, telc C1 Hochschule ve TestDaF için bağımsız hazırlık",
    "hero.stat3Label": "Çok dilli uygulama",
    "hero.stat3Sub": "Türkçe, İngilizce ve Almanca arayüz seçenekleri de sunulur.",
    "hero.floatLevels": "Seviyeli hikâyeler",
    "hero.floatVideoTitle": "İnteraktif Video",
    "hero.floatVideoSub": "Etkileşimli Bölüm · Shorts",
    "hero.floatDictTitle": 'der Brief · <span class="muted-inline">die Briefe</span>',
    "hero.floatDict": "Tıkla-Öğren Sözlük",
    "hero.floatExamTitle": "Sınav denemeleri",
    "hero.floatExam": "Bağımsız hazırlık",

    "store.soon": "Çok Yakında",
    "store.web": "Web Sürümü",

    "demo.eyebrow": "CANLI UYGULAMA ÖNİZLEMESİ",
    "demo.title": "Nasıl Çalıştığını Şimdi Deneyin",
    "demo.subtitle": "Aşağıdaki örnek seviyeler arasında geçiş yapın, bir kelimeye dokunarak sözlük kartını inceleyin veya Almanca kaydı dinleyin.",
    "demo.storyTag": "HİKÂYE & VİDEO BÖLÜMÜ",
    "demo.modeRead": "Kelime Takipli Okuma",
    "demo.modeListenFirst": "🎧 Önce Dinle Modu",
    "demo.modeRoleplay": "🎭 Karakteri Canlandır",
    "demo.listenBtn": "Cümleyi Dinle",
    "demo.tapHint": "İpucu: Cümledeki tüm kelimeler tıklanabilir. Dokunduğunuz kelimenin artikeli, grameri ve Almanca seslendirmesi anında açılır.",
    "demo.dictHeader": "BAĞLAMSAL SÖZLÜK & GRAMER",
    "demo.grammarTitle": "Dilbilgisi & Bağlam Notu:",
    "demo.exampleTitle": "ÖRNEK CÜMLE",
    "demo.saveBtn": "Kelime Defterime Ekle (SRS)",
    "demo.savedBtn": "✓ SRS Kelime Defterine Eklendi",
    "demo.listenWord": "Dinle",

    "features.eyebrow": "ÖZELLİKLER",
    "features.title": "Almanca öğrenme ve sınav hazırlığı",
    "features.subtitle": "Almanca öğrenin, sertifika sınavına hazırlanın veya sağlık mesleğiniz için iletişim pratiği yapın.",

    "f1.badge": "A1–C1 ÖĞRENME YOLU",
    "f1.title": "A1’den B2’ye adım adım",
    "f1.desc": "Kısa ünitelerde diyalog, seviyeli hikâye, kelime ve gramer çalışın.",
    "f1.b1": "Net Almanca seslendirme, kelime takibi ve hız ayarı",
    "f1.b2": "Önce Dinle modu, cümle çevirileri ve anlama soruları",
    "f1.b3": "Yazma, konuşma ve rol oyununda ücretsiz, cihaz içi otomatik değerlendirme",
    "f1.b4": "İsteğe bağlı yapay zekâ geri bildirimi ayrı sunulur ve <strong>Yapay zekâ</strong> etiketiyle gösterilir.",
    "f1.b5": "Artikel, edat, fiil ve cümle kurma alıştırmaları",

    "f2.badge": "KİTAP, PODCAST VE VİDEO",
    "f2.title": "Oku, dinle, izle",
    "f2.desc": "Seviyeli kitaplar, podcast’ler, etkileşimli video ve kısa derslerle Almancayı bağlam içinde çalışın.",
    "f2.b1": "Sahne sonlarında otomatik duran interaktif anlama soruları",
    "f2.b2": "Videodaki her kelimeye dokunup sözlük açabilme",
    "f2.b3": "Dikey <strong>Shorts</strong> videoları ve hızlı mini testler",
    "f2.b4": "<strong>Almanya'da Hayat:</strong> diyaloglar, alıştırmalar ve rol oyunlarıyla günlük hayat senaryoları",

    "f3.badge": "BAĞLAMSAL SÖZLÜK VE SRS",
    "f3.title": "Bağlamsal Kelime Defteri",
    "f3.desc": "İsimlerin artikeli (<em>der/die/das</em>) ve çoğul hali, fiillerin mastar ve çekimleri anında elinizin altında. Kaydettiğiniz her kelime, karşılaştığınız hikâye ve video cümleleriyle birlikte saklanır.",
    "f3.statPill": "SESLİ SÖZLÜK",
    "f3.statHighlight": "Lernfino sözlük arşivi; A1'den B2'ye kadar artikel rehberi, çoğul formlar, gerçek hikâye örnekleri ve kelime ses kayıtları içerir.",
    "f3.b1": "Düzenli tekrar için aralıklı tekrar algoritması (SRS)",
    "f3.b2": "Kaydedilen hikâye bağlamlarını kelime kartında görme",
    "f3.b3": "Doğrudan anlaşılır dilbilgisi açıklamaları",
    "f3.b4": "Deneme sonuçlarından kelimeleri tek tıkla Kelime Defteri’ne ekleyin.",
    "f3.b5": "Türkçe, İngilizce ve Almanca dâhil 15 arayüz dili",

    "f4.badge": "BAĞIMSIZ SINAV HAZIRLIĞI",
    "f4.title": "Denemeler ve sınav alıştırmaları",
    "f4.desc": "Goethe, telc, ÖSD, DTZ, C1 ve TestDaF için bağımsız sınav formatında çalışma.",
    "f4.b1": "Okuma ve dinleme denemeleri",
    "f4.b2": "Yazma ve konuşma görevleri",
    "f4.b3": "Kelime ve gramer için hedefli alıştırma setleri",
    "f4.b4": "Süreli deneme ve kendi hızınızda çalışma modları",
    "f4.b5": "<strong>Sonuç ekranından Kelime Defteri’ne tek tıkla ekleyin.</strong>",
    "f4.disclaimer": "Lernfino bağımsız bir çalışma uygulamasıdır. Denemeler resmî sınav materyali değildir. Lernfino’nun Goethe-Institut, telc gGmbH, ÖSD veya diğer sınav sağlayıcılarıyla bağlantısı yoktur ve sınav sonucu taahhüt etmez.",

    "f5.title": "Sağlık Almancası (Beta)",
    "f5.desc": "Pflege, Altenpflege, Medizin, Ergotherapie, Physiotherapie ve FSP için mesleki Almanca çalışın.",
    "f6.title": "Canlı Düello ve oyunlar",
    "f6.desc": "Karma Arena’da yarışın, bir arkadaşınızı davet edin veya rövanş oynayın. Tek başınıza kelime oyunlarıyla pratik yapın ya da Fino ile öğrenme yolunuza devam edin.",
    "how.eyebrow": "GÜNLÜK RUTİN",
    "how.title": "Fino ile günlük çalışma",
    "how.s1Title": "Ünitenize devam edin",
    "how.s1Desc": "Bugün ekranından ünitenize dönün veya Fino ile bir sonraki adımınızı seçin. Bir diyalog ya da hikâyeyi net Almanca seslendirmeyle takip edin.",
    "how.s2Title": "Pratik yapın ve kelimeleri gözden geçirin",
    "how.s2Desc": "Yazma, konuşma veya rol oyunu çalışmanızı cihazda değerlendirin. Kaydettiğiniz kelimeleri SRS ile tekrar edin.",
    "how.s3Title": "Hedefinize göre çalışın",
    "how.s3Desc": "Bağımsız bir sınav denemesi çözün ve sonuçlardan Kelime Defteri’ne kelime ekleyin. Kısa bir çalışma için bir oyun ya da Canlı Düello seçin.",

    "yt.brand": "YOUTUBE'DA LERNFINO · @LernfinoDeutsch",
    "yt.title": "Almancayı YouTube Kanalımızda İzleyin",
    "yt.subtitle": "Bağımsız Goethe/ÖSD formatında sınav videoları, animasyonlu hikâyeler ve kısa pratik derslerle Almancayı izleyerek ve dinleyerek pekiştirin.",
    "yt.p1Title": "Goethe & ÖSD Sınav Formatında Denemeler:",
    "yt.p1Desc": "Hören ve Sprechen formatında süre sayaçlı bağımsız video denemeleri ve zaman damgalı kanıt çözümleri.",
    "yt.p2Title": "Animasyonlu Almanca Hikâyeleri:",
    "yt.p2Desc": "Tim & Lea ve hikâye karakterleriyle günlük sahneler; net Almanca seslendirme ve çok dilli altyazı desteği:",
    "yt.p3Title": "Shorts & Günlük İpuçları:",
    "yt.p3Desc": "Artikel (der/die/das) kuralları, sık yapılan sınav hataları ve günlük kalıplar üzerine kısa videolar.",
    "yt.btn": "YouTube Kanalımıza Göz Atın",
    "yt.ctaNote": "Çok Dilli Altyazı · Bağımsız Çalışma",
    "yt.disclaimer": "* Bağımsız sınav formatında çalışma materyalidir; Goethe-Institut, ÖSD veya telc gGmbH'nin resmî ürünü değildir, bu kurumlarla bağlantılı değildir.",

    "launch.eyebrow": "LANSMAN BİLDİRİMİ",
    "launch.title": "Lansmandan haberdar olun",
    "launch.desc": "Lernfino, Android ve iOS için çok yakında. Bekleme listesine katılarak yayınlandığında e-posta alın.",
    "launch.card1Tag": "A1–C1",
    "launch.card1Title": "Öğrenme yolu",
    "launch.card1Desc": "Diyalog, hikâye, kelime ve gramer. Yazma, konuşma ve rol oyununda cihaz içi değerlendirme.",
    "launch.card2Tag": "Beta",
    "launch.card2Title": "Sağlık Almancası",
    "launch.card2Desc": "Pflege, Altenpflege, Medizin, Ergotherapie ve Physiotherapie alanlarını keşfedin. FSP Hasta Simülasyonu Pro ve Sınav Pass’e dâhil.",
    "launch.card3Tag": "Bağımsız çalışma",
    "launch.card3Title": "Sınav denemeleri",
    "launch.card3Desc": "Goethe, telc, ÖSD, DTZ, Goethe C1, telc C1 Hochschule ve TestDaF’a bağımsız denemeler ve isteğe bağlı yapay zekâ yazma ve konuşma değerlendirmesiyle hazırlanın.",
    "launch.card4Tag": "Öğrenme araçları",
    "launch.card4Title": "Fino ile pratik",
    "launch.card4Desc": "Fino yapay zekâ asistanından yardım alın, kitap okuyucuda tek dokunuşla sözlüğü açın veya podcast ve Kulaklık Modu ile yoldayken dinleyin.",
    "launch.vipNotice": "<strong>Lansman Teklifi.</strong> Uygun Plus ve Pro aboneliklerinde ilk fatura dönemine %50 indirim uygulanır. Uygunluk ve ilk tutar ödeme ekranında gösterilir. Ücretsiz plandaki günlük kullanım sınırları abonelikle kalkar.",
    "launch.formTitle": "Lansman Bildirimi",
    "launch.formSub": "Lansman haberlerini ve ilk dönem teklifinin ayrıntılarını alın. Dilediğiniz zaman listeden çıkabilirsiniz.",
    "launch.emailLabel": "E-posta Adresiniz",
    "launch.emailPlaceholder": "ornek@eposta.com",
    "launch.consentHtml": "Lernfino'dan lansman, ürün haberleri ve lansman indirimi duyurusu e-postaları almayı kabul ediyorum. İstediğim zaman listeden çıkabileceğimi biliyorum. <a href=\"{privacyUrl}\">Gizlilik Politikası</a>.",
    "launch.consentError": "Devam etmek için lütfen lansman, ürün haberleri ve lansman indirimi duyurusu onay kutusunu işaretleyin.",
    "launch.levelLabel": "Hedeflediğiniz Almanca Seviyesi",
    "launch.optA1": "A1 — Başlangıç (Anfänger)",
    "launch.optA2": "A2 — Temel (Grundlagen)",
    "launch.optB1": "B1 — Orta / Sertifika (Mittelstufe)",
    "launch.optB2": "B2 — İleri Orta (Gute Mittelstufe)",
    "launch.submitBtn": "Lansmanı İlk Sen Öğren 🦊",
    "launch.pendingMsg": "E-posta adresiniz doğrulanıyor ve bekleme listesine iletiliyor...",
    "launch.successMsg": "Harika! Fino e-posta adresinizi lansman listesine kaydetti ({email}). Uygulama yayınlandığında size haber vereceğiz.",
    "launch.duplicateMsg": "Bu e-posta adresi için talebiniz zaten sistemde görünüyor. Yinelenen bir bildirim gönderilmeyecektir.",
    "launch.errorMsg": "Kayıt şu anda doğrulanamadı ({reason}). E-posta adresiniz korundu, lütfen tekrar deneyin.",
    "launch.retryBtn": "Tekrar Dene",
    "launch.unsubscribeHtml": "Listeden çıkmak veya kaydınızı sildirmek mi istiyorsunuz? <a href=\"mailto:support@lernfino.com?subject=Lernfino%20Bekleme%20Listesi%20Abonelikten%20Cikma\">Abonelikten çık / support@lernfino.com</a>",

    "footer.tagline": "A1–C1 Almanca. Android ve iOS için çok yakında.",
    "footer.rights": "Tüm hakları saklıdır.",
    "footer.disclaimer": "Goethe-Zertifikat, ÖSD ve telc, ilgili sahiplerinin markalarıdır. Lernfino bağımsız bir eğitim platformudur; Goethe-Institut, ÖSD veya telc gGmbH'nin resmî bir materyali, ortağı veya ürünü değildir.",
    "footer.toolsLabel": "Çalışma Araçları:",
    "footer.toolCalc": "Goethe/ÖSD Puan Hesaplayıcı",
    "footer.toolCounter": "Schreiben Kelime Sayacı",
    "footer.toolLevel": "Almanca Seviye Tespit",
    "footer.privacy": "Gizlilik Politikası",
    "footer.terms": "Kullanım Koşulları",
    "footer.support": "Destek & SSS",
    "footer.deleteAccount": "Hesap Silme",
    "footer.imprint": "Künye",
    "footer.pricing": "Fiyatlandırma",
    "footer.refund": "İade Politikası",
    "footer.contact": "Destek ekibine yazın",
    "product.exams.title": "Bağımsız Sınav Hazırlığı",
    "product.exams.desc": "Goethe, telc, ÖSD, DTZ, Goethe C1, telc C1 Hochschule ve TestDaF’a hazırlanın. Sınav süreleri, Wortkasten kelime kutuları ve dinleme tekrar kurallarıyla çalışın. Deneme arşivi yeni setlerle düzenli olarak büyür.",
    "product.learning.title": "A1–C1 Tam Öğrenme Yolu",
    "product.learning.desc": "A1’den C1’e diyalog, hikâye, kelime ve dilbilgisi çalışın. Bağlamsal sözlükteki kelimeleri kaydedip aralıklı tekrarla pekiştirin. Oyunlarda, Almanya’da Hayat senaryolarında ve Canlı Düello’da öğrendiklerinizi kullanın.",
    "product.ai.title": "Yapay Zekâ Yazma, Konuşma ve Fino",
    "product.ai.desc": "Yazma ve konuşma yanıtlarınız için sınav ölçütlerine göre isteğe bağlı yapay zekâ geri bildirimi alın. Pro ve Sınav Pass ile Canlı Yapay Zekâ Konuşma Partneri’yle pratik yapın. Yapay zekâ asistanı Fino’ya ne çalışacağınızı veya uygulamada bir özelliği nerede bulacağınızı sorun.",
    "product.ai.label": "Yapay zekâ · AB AI Act md. 50/1",
    "product.health.title": "Sağlık Çalışanlarına Özel Parkur (Beta)",
    "product.health.desc": "Pflege, Altenpflege, Medizin, Ergotherapie ve Physiotherapie için mesleki Almanca çalışın. Doktorlar Pro ve Sınav Pass ile FSP Hasta Simülasyonu’nda hasta görüşmelerini prova edebilir.",
    "plans.plusPrice": "Aylık 9,99 € · yıllık 59,99 €",
    "plans.proPrice": "Aylık 19,99 € · yıllık 119,99 €",
    "plans.passPrice": "Tek seferlik 34,99 €",
  },

  en: {
    pageTitle: "Lernfino · A1–C1 German and Exam Practice · Coming soon",
    "nav.demo": "Live Demo",
    "nav.features": "Features",
    "nav.how": "How It Works",
    "nav.channel": "YouTube",
    "nav.launch": "Launch Status",
    "nav.tools": "Study Tools",
    "nav.cta": "Notify Me",
    "nav.compare": "In the App Today",
    "compare.eyebrow": "IN THE APP TODAY",
    "compare.title": "What’s Inside Lernfino",
    "compare.subtitle": "Key modules waiting for you in the app. Public release for Android and iOS is coming soon.",
    "compare.c1Title": "Learning path (A1–C1)",
    "compare.c1Desc": "Dialogue, story, vocabulary and grammar units, with free automatic on-device assessment for writing, speaking and role-play.",
    "compare.c2Title": "German for Healthcare (Beta)",
    "compare.c2Desc": "Explore Pflege, Altenpflege, Medizin, Ergotherapie and Physiotherapie. FSP Patient Simulation is included in Pro and Exam Pass.",
    "compare.c3Title": "Contextual Dictionary & SRS",
    "compare.c3Desc": "Tap any word in stories or video transcripts to inspect articles (der/die/das), plurals, and grammar notes, and review saved words with spaced repetition.",
    "compare.c4Title": "Live Duel",
    "compare.c4Desc": "Play in Mixed Arena, invite a friend and play a rematch.",
    "compare.c5Title": "Independent mock exams",
    "compare.c5Desc": "Prepare for Goethe, telc, ÖSD, DTZ, Goethe C1, telc C1 Hochschule and TestDaF. Get optional AI writing and speaking feedback and save vocabulary from the results.",
    "compare.c6Title": "Fino AI assistant",
    "compare.c6Desc": "Ask Fino what to study next or where to find a feature in the app.",
    "more.eyebrow": "MORE STUDY TOOLS",
    "more.title": "Study at your own pace",
    "more.subtitle": "Everyday scenarios, grammar exercises, offline packs and progress tracking.",
    "more.m1Title": "Grammar Trainers",
    "more.m1Desc": "Cases and prepositions (Kasus), sentence building by ordering words, including a timed sprint mode, and verbs with prepositions. Wrong answers go into your mistake notebook.",
    "more.m2Title": "Book Reader, Podcasts and Commute Mode",
    "more.m2Desc": "Read smoothly with the book reader and tap a word to open the dictionary. Listen to podcasts or use Commute Mode with headphones to listen in the background when your screen is locked.",
    "more.m3Title": "Life in Germany",
    "more.m3Desc": "Practise dialogues, exercises and role-play for everyday situations. Free access starts at A1. Plus, Pro and Exam Pass include all Life in Germany scenarios.",
    "more.m4Title": "Optional AI feedback",
    "more.m4Desc": "Free automatic on-device assessment works separately. Optional feedback on writing and speaking is labelled <strong>AI</strong>. It is available to users aged 18 and over, requires a Lernfino account and explicit consent, and is subject to plan limits. Submissions are sent only after confirmation.",
    "more.m5Title": "Offline Packs",
    "more.m5Desc": "Download packs for selected levels and keep practicing without a connection.",
    "more.m6Title": "Goals, Streaks & Progress",
    "more.m6Desc": "Set daily goals, keep your streak and see your progress at a glance.",
    "plans.eyebrow": "FREE AND PAID PLANS",
    "plans.title": "Start Free, Upgrade When You Want More",
    "plans.subtitle": "Eligible Plus and Pro subscriptions get 50% off the first billing period. See Pricing for the first payment, renewal and cancellation terms.",
    "plans.freeTitle": "Free",
    "plans.freeDesc": "Start with A1 and try selected higher-level units and book chapters. Daily practice limits apply. Includes 2 AI writing and 2 AI speaking evaluations per account. May show ads.",
    "plans.plusTitle": "Plus",
    "plans.plusDesc": "Study ad-free with the full A1–C1 learning path, books, Life in Germany scenarios and core mock exams. Includes 5 AI writing and 2 AI speaking evaluations per month.",
    "plans.proTitle": "Pro",
    "plans.proDesc": "Take on the full Goethe C1 and telc C1 Hochschule exams, TestDaF, FSP Patient Simulation and the Live AI Speaking Partner. Includes 45 AI writing and 15 AI speaking evaluations per month.",
    "plans.passTitle": "Exam Pass",
    "plans.passDesc": "Get 12 weeks of ad-free Pro access with 120 AI writing and 40 AI speaking evaluations in total. The pass does not renew.",
    "plans.cta": "See Pricing",

    "hero.badge": "Coming soon · Android and iOS",
    "hero.title": "Learn <span class=\"highlight-gold\">German</span> step by step with Fino",
    "hero.subtitle": "Follow the full A1–C1 German learning path, including C1. Prepare for exams with timed practice and optional AI feedback on writing and speaking.",
    "hero.ctaPrimary": "Notify Me at Launch",
    "hero.ctaSecondary": "Try Interactive Demo",
    "hero.stat1Num": "A1–C1",
    "hero.stat1Label": "Learning path",
    "hero.stat1Sub": "Dialogues, stories, vocabulary and grammar",
    "hero.stat2Num": "A1–C1",
    "hero.stat2Label": "Independent exam practice",
    "hero.stat2Sub": "Independent prep for Goethe, telc, ÖSD, DTZ, telc C1 Hochschule and TestDaF",
    "hero.stat3Label": "Multilingual app",
    "hero.stat3Sub": "Interface options include English, Turkish and German.",
    "hero.floatLevels": "Graded stories",
    "hero.floatVideoTitle": "Interactive Video",
    "hero.floatVideoSub": "Interactive Episode · Shorts",
    "hero.floatDictTitle": 'der Brief · <span class="muted-inline">die Briefe</span>',
    "hero.floatDict": "Tap-to-Learn Dictionary",
    "hero.floatExamTitle": "Mock exams",
    "hero.floatExam": "Independent exam practice",

    "store.soon": "Coming Soon",
    "store.web": "Web Version",

    "demo.eyebrow": "INTERACTIVE APP PREVIEW",
    "demo.title": "Experience How Lernfino Works Right Now",
    "demo.subtitle": "Switch between the sample levels below, tap any word to inspect its contextual grammar card, or listen to the German audio.",
    "demo.storyTag": "STORY & VIDEO EPISODE",
    "demo.modeRead": "Word-Synced Reading",
    "demo.modeListenFirst": "🎧 Listen-First Mode",
    "demo.modeRoleplay": "🎭 Roleplay Character",
    "demo.listenBtn": "Listen to Sentence",
    "demo.tapHint": "Tip: Every word in the sentence is clickable. Tap any word to instantly reveal its article, grammar note, and German pronunciation.",
    "demo.dictHeader": "CONTEXTUAL DICTIONARY & GRAMMAR",
    "demo.grammarTitle": "Grammar & Context Note:",
    "demo.exampleTitle": "EXAMPLE SENTENCE",
    "demo.saveBtn": "Add to My Vocabulary (SRS)",
    "demo.savedBtn": "✓ Saved to SRS Vocabulary",
    "demo.listenWord": "Listen",

    "features.eyebrow": "FEATURES",
    "features.title": "German learning and exam practice",
    "features.subtitle": "Learn German, prepare for a certificate or practise communication for your healthcare role.",

    "f1.badge": "A1–C1 LEARNING PATH",
    "f1.title": "From A1 to B2",
    "f1.desc": "Study dialogues, graded stories, vocabulary and grammar in short units.",
    "f1.b1": "Clear German audio with word highlighting and adjustable playback speed",
    "f1.b2": "Listen-First mode, sentence translations and comprehension questions",
    "f1.b3": "Free automatic on-device assessment for writing, speaking and role-play",
    "f1.b4": "Optional AI feedback is offered separately and labelled <strong>AI</strong>.",
    "f1.b5": "Practice with articles, prepositions, verbs and sentence building",

    "f2.badge": "BOOKS, PODCASTS AND VIDEO",
    "f2.title": "Read, listen and watch",
    "f2.desc": "Practise German in context with graded books, podcasts, interactive video and short lessons.",
    "f2.b1": "Interactive comprehension questions pausing automatically at scene ends",
    "f2.b2": "Tap any word in the video transcript to open its dictionary card",
    "f2.b3": "Vertical <strong>Shorts</strong> lessons with quick mini-quizzes",
    "f2.b4": "<strong>Life in Germany:</strong> everyday scenarios with dialogues, exercises, and role-play",

    "f3.badge": "CONTEXTUAL DICTIONARY AND SRS",
    "f3.title": "Contextual Vocabulary Notebook",
    "f3.desc": "Noun articles (<em>der/die/das</em>), plurals, and verb conjugations at your fingertips. Every saved word preserves the story and video sentences where you met it.",
    "f3.statPill": "AUDIO DICTIONARY",
    "f3.statHighlight": "Lernfino's vocabulary archive includes word audio, article guides, plurals, and real story examples from A1 to C1.",
    "f3.b1": "Spaced repetition algorithm (SRS) for structured daily review",
    "f3.b2": "View saved story contexts directly on your flashcard",
    "f3.b3": "Clear, learner-friendly grammar notes",
    "f3.b4": "Save words to your Vocabulary Notebook in one tap from the mock exam results screen.",
    "f3.b5": "15 interface languages, including English, Turkish and German",

    "f4.badge": "INDEPENDENT EXAM PRACTICE",
    "f4.title": "Mock exams and practice sets",
    "f4.desc": "Independent exam-format practice for Goethe, telc, ÖSD, DTZ, C1 and TestDaF.",
    "f4.b1": "Reading and listening mock exams",
    "f4.b2": "Writing and speaking tasks",
    "f4.b3": "Targeted vocabulary and grammar exercises",
    "f4.b4": "Timed mock exams and self-paced study modes",
    "f4.b5": "<strong>Save words to your Vocabulary Notebook in one tap from the results screen.</strong>",
    "f4.disclaimer": "Lernfino is an independent study app. Its mock exams are not official exam materials. Lernfino is not affiliated with Goethe-Institut, telc gGmbH, ÖSD or other exam providers and does not guarantee exam results.",

    "f5.title": "German for Healthcare (Beta)",
    "f5.desc": "Practise professional German for Explore Pflege, Altenpflege, Medizin, Ergotherapie and Physiotherapie. FSP Patient Simulation is included in Pro and Exam Pass.",
    "f6.title": "Live Duel and games",
    "f6.desc": "Compete in Mixed Arena, invite a friend or play a rematch. Practise with word games on your own or use Fino to find your next lesson.",
    "how.eyebrow": "DAILY ROUTINE",
    "how.title": "A daily routine with Fino",
    "how.s1Title": "Pick up where you left off",
    "how.s1Desc": "Resume your unit from the Today screen or find your next step with Fino. Follow a dialogue or story with clear German audio.",
    "how.s2Title": "Practise and review vocabulary",
    "how.s2Desc": "Get on-device assessment for writing, speaking or role-play. Review saved words with spaced repetition (SRS).",
    "how.s3Title": "Work towards your goal",
    "how.s3Desc": "Take an independent mock exam and save words from the results. For a shorter session, try a game or a Live Duel.",

    "yt.brand": "LERNFINO ON YOUTUBE · @LernfinoDeutsch",
    "yt.title": "Learn German on Our YouTube Channel",
    "yt.subtitle": "Watch and listen along with independent Goethe/ÖSD format practice videos, animated stories, and short practical lessons.",
    "yt.p1Title": "Goethe & ÖSD Exam-Format Practice:",
    "yt.p1Desc": "Timed video practice in Hören and Sprechen exam format with countdown timers and timestamped evidence walkthroughs.",
    "yt.p2Title": "Animated German Stories:",
    "yt.p2Desc": "Everyday scenes with Tim & Lea and story characters, featuring clear German narration and multilingual subtitles:",
    "yt.p3Title": "Shorts & Daily Tips:",
    "yt.p3Desc": "Short clips covering articles (der/die/das), common exam pitfalls, and everyday phrases.",
    "yt.btn": "Visit Our YouTube Channel",
    "yt.ctaNote": "Multilingual Subtitles · Independent Practice",
    "yt.disclaimer": "* Independent exam-format practice; not official material of and not affiliated with or endorsed by Goethe-Institut, ÖSD or telc gGmbH.",

    "launch.eyebrow": "LAUNCH NOTIFICATION",
    "launch.title": "Get notified at launch",
    "launch.desc": "Lernfino is coming soon to Android and iOS. Join the waitlist for an email when it launches.",
    "launch.card1Tag": "A1–C1",
    "launch.card1Title": "Learning path",
    "launch.card1Desc": "Dialogues, stories, vocabulary and grammar, with on-device assessment for writing, speaking and role-play.",
    "launch.card2Tag": "Beta",
    "launch.card2Title": "German for Healthcare",
    "launch.card2Desc": "Explore Pflege, Altenpflege, Medizin, Ergotherapie and Physiotherapie. FSP Patient Simulation is included in Pro and Exam Pass.",
    "launch.card3Tag": "Independent practice",
    "launch.card3Title": "Mock exams",
    "launch.card3Desc": "Prepare for Goethe, telc, ÖSD, DTZ, Goethe C1, telc C1 Hochschule and TestDaF with independent practice and optional AI writing and speaking feedback.",
    "launch.card4Tag": "Study tools",
    "launch.card4Title": "Practise with Fino",
    "launch.card4Desc": "Ask the Fino AI assistant for help, look up words in the book reader with one tap or listen to podcasts and use Commute Mode on the go.",
    "launch.vipNotice": "<strong>Launch Offer.</strong> Eligible Plus and Pro subscriptions get 50% off the first billing period. Check eligibility and the first charge at checkout. The free plan has daily usage limits that are removed with a subscription.",
    "launch.formTitle": "Launch Notification",
    "launch.formSub": "Get launch news and information about the first-period offer. Unsubscribe anytime.",
    "launch.emailLabel": "Your Email Address",
    "launch.emailPlaceholder": "you@example.com",
    "launch.consentHtml": "I agree to receive launch, product update, and launch discount announcement emails from Lernfino. I can unsubscribe at any time. See our <a href=\"{privacyUrl}\">Privacy Policy</a>.",
    "launch.consentError": "Please tick the consent checkbox to receive launch, product, and launch discount updates.",
    "launch.levelLabel": "Your Target German Level",
    "launch.optA1": "A1 — Beginner (Anfänger)",
    "launch.optA2": "A2 — Elementary (Grundlagen)",
    "launch.optB1": "B1 — Intermediate / Certificate (Mittelstufe)",
    "launch.optB2": "B2 — Upper-Intermediate (Gute Mittelstufe)",
    "launch.submitBtn": "Notify Me at Launch 🦊",
    "launch.pendingMsg": "Confirming your registration with the server...",
    "launch.successMsg": "Confirmed! Fino saved your email ({email}) to the launch waitlist. We will notify you when the app launches.",
    "launch.duplicateMsg": "Your request for this address is already on file. No duplicate notification will be sent.",
    "launch.errorMsg": "Could not confirm registration right now ({reason}). Your email was kept — please try again.",
    "launch.retryBtn": "Try Again",
    "launch.unsubscribeHtml": "Need to unsubscribe or delete your waitlist entry? <a href=\"mailto:support@lernfino.com?subject=Lernfino%20Waitlist%20Unsubscribe\">Unsubscribe / support@lernfino.com</a>",

    "footer.tagline": "A1–C1 German. Coming soon to Android and iOS.",
    "footer.rights": "All rights reserved.",
    "footer.toolsLabel": "Study Tools:",
    "footer.toolCalc": "Goethe/ÖSD Score Calculator",
    "footer.toolCounter": "Schreiben Word Counter",
    "footer.toolLevel": "German Level Test",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Service",
    "footer.support": "Support & FAQ",
    "footer.deleteAccount": "Delete Account",
    "footer.imprint": "Legal Notice",
    "footer.pricing": "Pricing",
    "footer.refund": "Refund Policy",
    "footer.contact": "Contact support",
    "product.exams.title": "Independent Exam Practice",
    "product.exams.desc": "Prepare for Goethe, telc, ÖSD, DTZ, Goethe C1, telc C1 Hochschule and TestDaF. Practise with exam time limits, word banks and listening replay rules. The archive grows regularly with new sets.",
    "product.learning.title": "Complete A1–C1 Learning Path",
    "product.learning.desc": "Learn from A1 through C1 with dialogues, stories, vocabulary and grammar. Save words from the contextual dictionary, review them with spaced repetition and put them into practice in games, Life in Germany scenarios and Live Duel.",
    "product.ai.title": "AI Writing, Speaking and Fino",
    "product.ai.desc": "Get optional AI feedback on writing and speaking using exam criteria. Practise with the Live AI Speaking Partner on Pro or Exam Pass. Ask Fino, the AI assistant, for study guidance and help finding your way around Lernfino.",
    "product.ai.label": "AI · EU AI Act, Article 50(1)",
    "product.health.title": "German for Healthcare Professionals (Beta)",
    "product.health.desc": "Practise professional German for Pflege, Altenpflege, Medizin, Ergotherapie and Physiotherapie. Doctors can rehearse FSP patient interviews with Pro or Exam Pass.",
    "footer.disclaimer": "Goethe-Zertifikat, ÖSD and telc are trademarks of their respective owners. Lernfino is an independent learning platform and not official material of the Goethe-Institut, ÖSD or telc gGmbH.",
    "plans.plusPrice": "€9.99 monthly · €59.99 annually",
    "plans.proPrice": "€19.99 monthly · €119.99 annually",
    "plans.passPrice": "€34.99 one time",
  },

  de: {
    pageTitle: "Lernfino · Deutsch A1–C1 und Prüfungstraining · Demnächst",
    "nav.demo": "Live-Demo",
    "nav.features": "Funktionen",
    "nav.how": "Ablauf",
    "nav.channel": "YouTube",
    "nav.launch": "Startstatus",
    "nav.tools": "Lern-Tools",
    "nav.cta": "Benachrichtigen",
    "nav.compare": "Heute in der App",
    "compare.eyebrow": "HEUTE IN DER APP",
    "compare.title": "Was dich in Lernfino erwartet",
    "compare.subtitle": "Die wichtigsten Bereiche in der App. Der öffentliche Start für Android und iOS folgt demnächst.",
    "compare.c1Title": "Lernpfad (A1–C1)",
    "compare.c1Desc": "Einheiten mit Dialogen, Geschichten, Wortschatz und Grammatik. Schreiben, Sprechen und Rollenspiele werden kostenlos direkt auf dem Gerät ausgewertet.",
    "compare.c2Title": "Deutsch für Gesundheitsberufe (Beta)",
    "compare.c2Desc": "Üben Sie Deutsch für Pflege, Altenpflege, Medizin, Ergotherapie und Physiotherapie. Die FSP-Patientensimulation ist in Pro und im Prüfungspass enthalten.",
    "compare.c3Title": "Kontextwörterbuch & SRS",
    "compare.c3Desc": "Tippen Sie auf jedes Wort in Texten oder Videotranskripten, um Artikel (der/die/das), Plural und Grammatiknotiz zu prüfen und es im SRS-Heft zu üben.",
    "compare.c4Title": "Live-Duell",
    "compare.c4Desc": "Spielen Sie in der gemischten Arena, laden Sie Freunde ein und treten Sie zur Revanche an.",
    "compare.c5Title": "Unabhängige Probeprüfungen",
    "compare.c5Desc": "Üben Sie für Goethe, telc, ÖSD, DTZ, Goethe C1, telc C1 Hochschule und TestDaF. Nutzen Sie optionales KI-Feedback zu Schreiben und Sprechen und speichern Sie Wörter aus der Ergebnisauswertung.",
    "compare.c6Title": "KI-Assistent Fino",
    "compare.c6Desc": "Fragen Sie Fino, was Sie als Nächstes lernen können oder wo Sie eine Funktion in der App finden.",
    "more.eyebrow": "WEITERE LERNWERKZEUGE",
    "more.title": "Im eigenen Tempo lernen",
    "more.subtitle": "Alltagsszenarien, Grammatikübungen, Offline-Pakete und Lernfortschritt.",
    "more.m1Title": "Grammatiktrainer",
    "more.m1Desc": "Kasus und Präpositionen, Satzbau durch Ordnen von Wörtern (auch als Sprint mit Zeitlimit) und Verben mit Präpositionen. Falsche Antworten landen in deinem Fehlerheft.",
    "more.m2Title": "Lesemodus, Podcasts und Kopfhörermodus",
    "more.m2Desc": "Lesen Sie flüssig und öffnen Sie das Wörterbuch mit einem Tipp auf ein Wort. Hören Sie Podcasts oder nutzen Sie den Kopfhörermodus, um bei gesperrtem Bildschirm im Hintergrund weiterzuhören.",
    "more.m3Title": "Leben in Deutschland",
    "more.m3Desc": "Alltagsszenarien wie Büro, Geschäft und Wohnen, mit Dialogen, Übungen und Rollenspiel.",
    "more.m4Title": "Optionales KI-Feedback",
    "more.m4Desc": "Die kostenlose automatische Auswertung auf dem Gerät läuft separat. Optionales Feedback zum Schreiben und Sprechen ist mit <strong>KI</strong> gekennzeichnet. Es ist ab 18 Jahren verfügbar, setzt ein Lernfino-Konto und eine ausdrückliche Einwilligung voraus und unterliegt den Tariflimits. Antworten werden erst nach Bestätigung übermittelt.",
    "more.m5Title": "Offline-Pakete",
    "more.m5Desc": "Lade Pakete für ausgewählte Niveaus herunter und übe auch ohne Verbindung weiter.",
    "more.m6Title": "Ziele, Serien & Fortschritt",
    "more.m6Desc": "Setze Tagesziele, halte deine Serie und behalte deinen Fortschritt im Blick.",
    "plans.eyebrow": "KOSTENLOSE UND BEZAHLTE TARIFE",
    "plans.title": "Kostenlos starten, upgraden, wenn du mehr willst",
    "plans.subtitle": "Für berechtigte Plus- und Pro-Abos gibt es zum Start 50 % Rabatt auf den ersten Abrechnungszeitraum. Auf der Preisseite finden Sie die erste Zahlung sowie die Bedingungen für Verlängerung und Kündigung.",
    "plans.freeTitle": "Kostenlos",
    "plans.freeDesc": "Beginnen Sie mit A1 und probieren Sie ausgewählte Einheiten und Buchkapitel auf höheren Niveaus aus. Es gelten tägliche Übungslimits. Je Konto sind 2 KI-Auswertungen für Schreiben und 2 für Sprechen enthalten. Werbung kann angezeigt werden.",
    "plans.plusTitle": "Plus",
    "plans.plusDesc": "Werbefreies Lernen mit dem vollständigen Lernpfad A1–C1, Büchern, Szenarien zu „Leben in Deutschland“ und grundlegenden Probeprüfungen. Pro Monat sind 5 KI-Auswertungen für Schreiben und 2 für Sprechen enthalten.",
    "plans.proTitle": "Pro",
    "plans.proDesc": "Enthält vollständige Prüfungen für Goethe C1 und telc C1 Hochschule, TestDaF, die FSP-Patientensimulation und den Live-KI-Sprechpartner. Pro Monat sind 45 KI-Auswertungen für Schreiben und 15 für Sprechen enthalten.",
    "plans.passTitle": "Prüfungspass",
    "plans.passDesc": "Einmalzahlung für 12 Wochen werbefreien Pro-Zugang mit insgesamt 120 Schreiben- und 40 Sprechen-KI-Auswertungen. Verlängert sich nicht automatisch.",
    "plans.cta": "Preise ansehen",

    "hero.badge": "Demnächst · Android und iOS",
    "hero.title": "Mit Fino Schritt für Schritt <span class=\"highlight-gold\">Deutsch</span> lernen",
    "hero.subtitle": "Lernen Sie Deutsch auf dem vollständigen Lernpfad A1–C1, einschließlich C1. Bereiten Sie sich mit Probeprüfungen unter Zeitvorgabe und optionalem KI-Feedback zu Schreiben und Sprechen vor.",
    "hero.ctaPrimary": "Zum Start benachrichtigen",
    "hero.ctaSecondary": "Live-Demo ausprobieren",
    "hero.stat1Num": "A1–C1",
    "hero.stat1Label": "Lernpfad",
    "hero.stat1Sub": "Dialoge, Geschichten, Wortschatz und Grammatik",
    "hero.stat2Num": "A1–C1",
    "hero.stat2Label": "Unabhängiges Prüfungstraining",
    "hero.stat2Sub": "Unabhängige Vorbereitung auf Goethe, telc, ÖSD, DTZ, telc C1 Hochschule und TestDaF",
    "hero.stat3Label": "Mehrsprachige App",
    "hero.stat3Sub": "Unter anderem auf Deutsch, Englisch und Türkisch verfügbar.",
    "hero.floatLevels": "Geschichten nach Niveau",
    "hero.floatVideoTitle": "Interaktives Video",
    "hero.floatVideoSub": "Interaktive Episode · Shorts",
    "hero.floatDictTitle": 'der Brief · <span class="muted-inline">die Briefe</span>',
    "hero.floatDict": "Tipp-Wörterbuch",
    "hero.floatExamTitle": "Probeprüfungen",
    "hero.floatExam": "Unabhängige Prüfungsvorbereitung",

    "store.soon": "Demnächst",
    "store.web": "Web-Version",

    "demo.eyebrow": "INTERAKTIVE APP-VORSCHAU",
    "demo.title": "Probieren Sie Lernfino direkt hier aus",
    "demo.subtitle": "Wechseln Sie zwischen den Beispielstufen, tippen Sie für Grammatikdetails auf ein Wort oder hören Sie sich die deutsche Aufnahme an.",
    "demo.storyTag": "GESCHICHTE & VIDEO-EPISODE",
    "demo.modeRead": "Wort-synchrones Lesen",
    "demo.modeListenFirst": "🎧 Zuerst-Hören-Modus",
    "demo.modeRoleplay": "🎭 Rolle sprechen",
    "demo.listenBtn": "Satz anhören",
    "demo.tapHint": "Tipp: Jedes Wort im Satz ist anklickbar. Tippen Sie ein Wort an, um Artikel, Grammatik und die deutsche Aussprache zu sehen.",
    "demo.dictHeader": "KONTEXTWÖRTERBUCH & GRAMMATIK",
    "demo.grammarTitle": "Grammatik- & Kontexthinweis:",
    "demo.exampleTitle": "BEISPIELSATZ",
    "demo.saveBtn": "Zum Vokabelheft hinzufügen (SRS)",
    "demo.savedBtn": "✓ Im SRS-Vokabelheft gespeichert",
    "demo.listenWord": "Wort-Audio",

    "features.eyebrow": "FUNKTIONEN",
    "features.title": "Deutsch lernen und für Prüfungen üben",
    "features.subtitle": "Folgen Sie dem Lernpfad, üben Sie Deutsch für Gesundheitsberufe oder wählen Sie eine passende Probeprüfung.",

    "f1.badge": "LERNPFAD A1–C1",
    "f1.title": "Von A1 bis C1",
    "f1.desc": "Der vollständige Lernpfad A1–C1 umfasst Einheiten mit Dialogen, Geschichten, Wortschatz und Grammatik bis einschließlich C1.",
    "f1.b1": "Verständliches Deutsch zum Anhören mit Wortmarkierung und einstellbarem Tempo",
    "f1.b2": "Modus „Zuerst hören“, Satzübersetzungen und Verständnisfragen",
    "f1.b3": "Kostenlose automatische Auswertung direkt auf dem Gerät für Schreiben, Sprechen und Rollenspiele",
    "f1.b4": "Optionales KI-Feedback ist separat verfügbar und mit <strong>KI</strong> gekennzeichnet.",
    "f1.b5": "Übungen zu Artikeln, Präpositionen, Verben und Satzbau",

    "f2.badge": "BÜCHER, PODCASTS UND VIDEOS",
    "f2.title": "Lesen, hören und ansehen",
    "f2.desc": "Üben Sie Deutsch im Kontext mit Büchern nach Sprachniveau, Podcasts, interaktiven Videos und kurzen Lektionen.",
    "f2.b1": "Automatische Zwischenfragen am Ende jeder Szene",
    "f2.b2": "Jedes Wort im Videotranskript ist direkt anklickbar",
    "f2.b3": "Vertikale <strong>Shorts</strong> mit kompakten Mini-Tests",
    "f2.b4": "<strong>Leben in Deutschland:</strong> Alltagsszenarien mit Dialogen, Übungen und Rollenspielen",

    "f3.badge": "KONTEXTWÖRTERBUCH UND SRS",
    "f3.title": "Kontextbasiertes Vokabelheft",
    "f3.desc": "Artikel (<em>der/die/das</em>), Pluralformen und Verbformen sofort griffbereit. Jedes gespeicherte Wort bewahrt die Sätze aus Geschichten und Videos.",
    "f3.statPill": "WÖRTERBUCH MIT AUDIO",
    "f3.statHighlight": "Das Lernfino-Wortschatzarchiv bietet Wort-Audiodateien mit Artikelhilfe, Pluralformen und Beispielsätzen von A1 bis B2.",
    "f3.b1": "Intelligente Wiederholungsintervalle (SRS) für tägliches Lernen",
    "f3.b2": "Gespeicherte Kontextsätze direkt auf der Karteikarte ansehen",
    "f3.b3": "Verständliche Grammatikerklärungen im jeweiligen Satzkontext",
    "f3.b4": "Übernehmen Sie Wörter mit einem Tipp aus der Ergebnisauswertung ins Vokabelheft.",
    "f3.b5": "15 App-Sprachen, darunter Deutsch, Englisch und Türkisch",

    "f4.badge": "UNABHÄNGIGE PRÜFUNGSVORBEREITUNG",
    "f4.title": "Probeprüfungen und Übungssätze",
    "f4.desc": "Unabhängiges Training im Prüfungsformat für Goethe, telc, ÖSD, DTZ, C1 und TestDaF.",
    "f4.b1": "Probeprüfungen zum Lesen und Hören",
    "f4.b2": "Aufgaben zum Schreiben und Sprechen",
    "f4.b3": "Gezielte Übungen zu Wortschatz und Grammatik",
    "f4.b4": "Probeprüfungen mit Zeitlimit und freies Üben im eigenen Tempo",
    "f4.b5": "<strong>Wörter mit einem Tipp aus der Ergebnisauswertung ins Vokabelheft übernehmen.</strong>",
    "f4.disclaimer": "Lernfino ist eine unabhängige Lern-App. Die Probeprüfungen sind keine offiziellen Prüfungsmaterialien. Es besteht keine Verbindung zum Goethe-Institut, zur telc gGmbH, zum ÖSD oder zu anderen Prüfungsanbietern. Lernfino garantiert keine Prüfungsergebnisse.",

    "f5.title": "Deutsch für Gesundheitsberufe (Beta)",
    "f5.desc": "Üben Sie berufsbezogenes Deutsch für Pflege, Altenpflege, Medizin, Ergotherapie, Physiotherapie und die Fachsprachprüfung (FSP).",
    "f6.title": "Live-Duell und Spiele",
    "f6.desc": "Treten Sie in der gemischten Arena an, laden Sie Freunde ein oder spielen Sie eine Revanche. Üben Sie allein mit Wortspielen oder finden Sie mit Fino Ihre nächste Lektion.",
    "how.eyebrow": "TÄGLICHE LERNROUTINE",
    "how.title": "Täglich mit Fino lernen",
    "how.s1Title": "In der Einheit weiterlernen",
    "how.s1Desc": "Setzen Sie Ihre Einheit im Bereich „Heute“ fort oder wählen Sie mit Fino den nächsten Schritt. Folgen Sie einem Dialog oder einer Geschichte mit verständlicher deutscher Vertonung.",
    "how.s2Title": "Üben und Wörter wiederholen",
    "how.s2Desc": "Lassen Sie Schreib-, Sprech- oder Rollenspielübungen auf dem Gerät auswerten. Wiederholen Sie gespeicherte Wörter in zeitlichen Abständen (SRS).",
    "how.s3Title": "Auf Ihr Ziel hinarbeiten",
    "how.s3Desc": "Machen Sie eine unabhängige Probeprüfung und übernehmen Sie Wörter aus den Ergebnissen. Für eine kurze Einheit können Sie ein Spiel oder ein Live-Duell wählen.",

    "yt.brand": "LERNFINO AUF YOUTUBE · @LernfinoDeutsch",
    "yt.title": "Deutsch lernen auf unserem YouTube-Kanal",
    "yt.subtitle": "Vertiefen Sie Ihr Deutsch mit unabhängigen Übungsvideos im Goethe-/ÖSD-Format, animierten Geschichten und kurzen Praxislektionen.",
    "yt.p1Title": "Übungen im Goethe- & ÖSD-Prüfungsformat:",
    "yt.p1Desc": "Unabhängige Übungsvideos für Hören und Sprechen mit Countdown und Lösungen mit Belegstellen.",
    "yt.p2Title": "Animierte Geschichten:",
    "yt.p2Desc": "Alltagsszenen mit Tim & Lea und weiteren Figuren – mit klarer deutscher Vertonung und mehrsprachigen Untertiteln:",
    "yt.p3Title": "Shorts & Alltagstipps:",
    "yt.p3Desc": "Kurze Clips zu Artikeln (der/die/das), typischen Prüfungsfallen und nützlichen Redewendungen.",
    "yt.btn": "Unseren YouTube-Kanal besuchen",
    "yt.ctaNote": "Mehrsprachige Untertitel · Unabhängiges Training",
    "yt.disclaimer": "* Unabhängiges Training im Prüfungsformat; kein offizielles Produkt des Goethe-Instituts, des ÖSD oder der telc gGmbH und nicht mit diesen verbunden.",

    "launch.eyebrow": "START-BENACHRICHTIGUNG",
    "launch.title": "Zum Start benachrichtigt werden",
    "launch.desc": "Lernfino erscheint demnächst für Android und iOS. Tragen Sie sich in die Warteliste ein, um zum Start eine E-Mail zu erhalten.",
    "launch.card1Tag": "A1–C1",
    "launch.card1Title": "Lernpfad",
    "launch.card1Desc": "Dialoge, Geschichten, Wortschatz und Grammatik mit Auswertung auf dem Gerät für Schreiben, Sprechen und Rollenspiele.",
    "launch.card2Tag": "Beta",
    "launch.card2Title": "Deutsch für Gesundheitsberufe",
    "launch.card2Desc": "Pflege, Altenpflege, Medizin, Ergotherapie, Physiotherapie und FSP.",
    "launch.card3Tag": "Unabhängiges Training",
    "launch.card3Title": "Probeprüfungen",
    "launch.card3Desc": "Üben Sie für Goethe, telc, ÖSD, DTZ, Goethe C1, telc C1 Hochschule und TestDaF mit unabhängigen Probeprüfungen und optionalem KI-Feedback zu Schreiben und Sprechen.",
    "launch.card4Tag": "Lernwerkzeuge",
    "launch.card4Title": "Mit Fino üben",
    "launch.card4Desc": "Fragen Sie den KI-Assistenten Fino, öffnen Sie beim Lesen das Wörterbuch mit einem Tipp oder hören Sie Podcasts und nutzen Sie unterwegs den Kopfhörermodus.",
    "launch.vipNotice": "<strong>Startangebot.</strong> Für berechtigte Plus- und Pro-Abos gibt es 50 % Rabatt auf den ersten Abrechnungszeitraum. Berechtigung und erster Zahlbetrag werden beim Bezahlen angezeigt. Die täglichen Limits des kostenlosen Tarifs entfallen mit einem Abo.",
    "launch.formTitle": "Start-Benachrichtigung",
    "launch.formSub": "Erhalten Sie Neuigkeiten zum Start und Informationen zum Angebot für den ersten Abrechnungszeitraum. Sie können sich jederzeit abmelden.",
    "launch.emailLabel": "Ihre E-Mail-Adresse",
    "launch.emailPlaceholder": "name@beispiel.de",
    "launch.consentHtml": "Ich möchte Start-, Produkt- und Startrabatt-Ankündigungen von Lernfino per E-Mail erhalten. Ich kann mich jederzeit abmelden. Hinweise in der <a href=\"{privacyUrl}\">Datenschutzerklärung</a>.",
    "launch.consentError": "Bitte aktivieren Sie das Einwilligungsfeld, um Start-, Produkt- und Startrabatt-Nachrichten zu erhalten.",
    "launch.levelLabel": "Ihr gewünschtes Sprachniveau",
    "launch.optA1": "A1 — Anfänger (A1)",
    "launch.optA2": "A2 — Grundlagen (A2)",
    "launch.optB1": "B1 — Mittelstufe / Zertifikat (B1)",
    "launch.optB2": "B2 — Gute Mittelstufe (B2)",
    "launch.submitBtn": "Zum Start benachrichtigen 🦊",
    "launch.pendingMsg": "Ihre Anmeldung wird über den Server bestätigt...",
    "launch.successMsg": "Bestätigt! Fino hat Ihre E-Mail-Adresse ({email}) eingetragen. Wir benachrichtigen Sie zum Start.",
    "launch.duplicateMsg": "Für diese E-Mail-Adresse liegt bereits eine Anmeldung vor. Es wird keine doppelte Nachricht gesendet.",
    "launch.errorMsg": "Anmeldung konnte gerade nicht bestätigt werden ({reason}). Ihre Eingabe blieb erhalten – bitte erneut versuchen.",
    "launch.retryBtn": "Erneut versuchen",
    "launch.unsubscribeHtml": "Möchten Sie sich abmelden oder Ihren Eintrag löschen lassen? <a href=\"mailto:support@lernfino.com?subject=Lernfino%20Warteliste%20Abmelden\">Abmelden / support@lernfino.com</a>",

    "footer.tagline": "Deutsch A1–C1. Demnächst für Android und iOS.",
    "footer.rights": "Alle Rechte vorbehalten.",
    "footer.toolsLabel": "Lern-Tools:",
    "footer.toolCalc": "Goethe/ÖSD-Punkterechner",
    "footer.toolCounter": "Schreiben-Wortzähler",
    "footer.toolLevel": "Deutsch-Einstufungstest",
    "footer.privacy": "Datenschutz",
    "footer.terms": "Nutzungsbedingungen",
    "footer.support": "Support & FAQ",
    "footer.deleteAccount": "Konto löschen",
    "footer.imprint": "Impressum",
    "footer.pricing": "Preise",
    "footer.refund": "Erstattungsrichtlinie",
    "footer.contact": "support@lernfino.com",
    "footer.disclaimer": "Goethe-Zertifikat, ÖSD und telc sind Marken der jeweiligen Inhaber. Lernfino ist ein unabhängiges Bildungsangebot und kein offizielles Prüfungsmaterial des Goethe-Instituts, des ÖSD oder der telc gGmbH.",
    "plans.plusPrice": "9,99 € monatlich · 59,99 € jährlich",
    "plans.proPrice": "19,99 € monatlich · 119,99 € jährlich",
    "plans.passPrice": "Einmalig 34,99 €",
  }
};

/* WEB2-LANGS-START */
Object.assign(I18N, {
  es: {
    "pageTitle": "Lernfino — Un poco de alemán en cada página con Fino | Próximamente",
    "nav.demo": "Demo en vivo",
    "nav.features": "¿Qué incluye?",
    "nav.how": "Cómo funciona",
    "nav.channel": "YouTube",
    "nav.launch": "Estado del lanzamiento",
    "nav.tools": "Herramientas de estudio",
    "nav.cta": "Avísame",
    "nav.compare": "Ya en la app",
    "compare.eyebrow": "YA DISPONIBLE EN LA APP",
    "compare.title": "Lo que Lernfino ofrece hoy",
    "compare.subtitle": "Todo lo que ves aquí ya forma parte de Lernfino: unidades de la ruta de aprendizaje A1–C1, historias de audio por niveles, un diccionario contextual y práctica independiente en formato Goethe/ÖSD.",
    "compare.c1Title": "Historias por niveles (A1–C1)",
    "compare.c1Desc": "Versiones de las historias de A1 a B2 con resaltado sincronizado palabra por palabra, traducciones de las frases y cuestionarios de comprensión.",
    "compare.c2Title": "Cada frase y cada palabra con audio",
    "compare.c2Desc": "Audios de palabras, narraciones de historias y pistas de escucha con velocidad de reproducción ajustable y modo «Escuchar primero».",
    "compare.c3Title": "Diccionario contextual y SRS",
    "compare.c3Desc": "Toca cualquier palabra de las historias o de las transcripciones de vídeo para ver artículos (der/die/das), plurales y notas gramaticales, y repasa las palabras guardadas con repetición espaciada.",
    "compare.c4Title": "Vídeo interactivo y unidades de la ruta",
    "compare.c4Desc": "Unidades estructuradas de A1 a B2, vídeo interactivo con puntos de control por escena, lecciones Shorts y herramientas para artículos, números y errores.",
    "compare.c5Title": "Práctica en formato Goethe y ÖSD",
    "compare.c5Desc": "Exámenes de práctica de Hören y Lesen con tiempo, series de ejercicios, tareas de Schreiben y series de Sprechen. Formato de práctica independiente; no es material oficial del Goethe-Institut ni del ÖSD.",
    "compare.c6Title": "Empieza gratis · Planes de pago en las tiendas",
    "compare.c6Desc": "Empieza gratis con las historias A1 y capítulos de muestra de A2–B2; el plan gratuito tiene límites de uso diarios que se eliminan con una suscripción.",
    "hero.badge": "PRÓXIMAMENTE · iOS y Android (versión web próximamente)",
    "hero.title": "Un poco de <span class=\"highlight-gold\">alemán</span> en cada página con Fino. Pasos pequeños, grandes historias.",
    "hero.subtitle": "Aprende alemán con historias de audio por niveles (A1–C1), un episodio de vídeo interactivo, un diccionario contextual de un toque y exámenes de práctica y series de ejercicios independientes en formato Goethe/ÖSD. Empieza gratis; el plan gratuito tiene límites de uso diarios que se eliminan con una suscripción.",
    "hero.ctaPrimary": "Avísame en el lanzamiento",
    "hero.ctaSecondary": "Probar la demo interactiva",
    "hero.stat1Num": "A1–C1",
    "hero.stat1Label": "Diccionario con audio",
    "hero.stat1Sub": "Diccionario contextual con audio de palabras",
    "hero.stat2Num": "A1–C1",
    "hero.stat2Label": "Cientos de módulos en formatos oficiales de examen",
    "hero.stat2Sub": "Preparación independiente para Goethe, telc, ÖSD, DTZ, telc C1 Hochschule y TestDaF",
    "hero.stat3Num": "Formato",
    "hero.stat3Label": "Formato Goethe y ÖSD",
    "hero.stat3Sub": "Exámenes de práctica de Hören y Lesen (independientes)",
    "hero.floatLevels": "Historias por niveles",
    "hero.floatVideoTitle": "Vídeo interactivo",
    "hero.floatVideoSub": "Episodio interactivo · Shorts",
    "hero.floatDictTitle": "der Brief · <span class=\"muted-inline\">die Briefe</span>",
    "hero.floatDict": "Diccionario de un toque",
    "hero.floatExamTitle": "Formato Goethe y ÖSD",
    "hero.floatExam": "Hören · Lesen (independiente)",
    "store.soon": "Próximamente",
    "store.web": "Versión web",
    "demo.eyebrow": "VISTA PREVIA INTERACTIVA DE LA APP",
    "demo.title": "Descubre ahora mismo cómo funciona Lernfino",
    "demo.subtitle": "Cambia el nivel MCER (A1–B2) en la frase de la historia, toca cualquier palabra para ver su ficha gramatical contextual o escucha el audio en alemán.",
    "demo.storyTag": "HISTORIA Y EPISODIO DE VÍDEO",
    "demo.modeRead": "Lectura sincronizada",
    "demo.modeListenFirst": "🎧 Modo «Escuchar primero»",
    "demo.modeRoleplay": "🎭 Personaje de rol",
    "demo.listenBtn": "Escuchar la frase",
    "demo.tapHint": "Consejo: cada palabra de la frase es pulsable. Toca una palabra para ver al instante su artículo, su nota gramatical y su pronunciación en alemán.",
    "demo.dictHeader": "DICCIONARIO CONTEXTUAL Y GRAMÁTICA",
    "demo.grammarTitle": "Nota de gramática y contexto:",
    "demo.exampleTitle": "FRASE DE EJEMPLO",
    "demo.saveBtn": "Añadir a mi vocabulario (SRS)",
    "demo.savedBtn": "✓ Guardada en el vocabulario SRS",
    "demo.listenWord": "Escuchar",
    "features.eyebrow": "¿QUÉ INCLUYE LERNFINO?",
    "features.title": "Un ecosistema completo para aprender alemán",
    "features.subtitle": "Historias de lectura graduadas, lecciones de vídeo interactivas, un diccionario contextual y práctica en formato de examen Goethe/ÖSD reunidos en una sola app.",
    "f1.badge": "BIBLIOTECA GRADUADA A1 · A2 · B1 · B2",
    "f1.title": "Historias y libros de audio por niveles",
    "f1.desc": "Sigue un itinerario de aprendizaje estructurado de A1 a B2 con historias y artículos narrados en alemán.",
    "f1.b1": "Resaltado de audio sincronizado palabra por palabra y control de la velocidad de reproducción",
    "f1.b2": "Modo <strong>«Escuchar primero»</strong> para entrenar el oído antes de ver el texto",
    "f1.b3": "Modo <strong>«Personaje de rol»</strong> para hablar por turnos en los diálogos de las historias",
    "f1.b4": "Traducciones de las frases y cuestionarios de comprensión al final de cada capítulo",
    "f1.b5": "<strong>Empieza desde cero:</strong> una ruta de aprendizaje paso a paso de A1 a B2 con lecciones breves",
    "f2.badge": "LECCIONES DE VÍDEO Y SHORTS",
    "f2.title": "Vídeo interactivo y Shorts",
    "f2.desc": "Mira el episodio interactivo <em>Brief im falschen Kasten</em> (Tim y Lea, A2) y clips verticales Shorts, o cambia al modo <strong>«Estudiar como lección»</strong> con puntos de control escena por escena.",
    "f2.b1": "Preguntas de comprensión interactivas que se detienen automáticamente al final de cada escena",
    "f2.b2": "Toca cualquier palabra de la transcripción del vídeo para abrir su ficha del diccionario",
    "f2.b3": "Lecciones <strong>Shorts</strong> verticales con minicuestionarios rápidos",
    "f2.b4": "<strong>La vida en Alemania:</strong> situaciones cotidianas con diálogos, ejercicios y juegos de rol",
    "f3.badge": "DICCIONARIO INTELIGENTE Y SRS",
    "f3.title": "Cuaderno de vocabulario contextual",
    "f3.desc": "Artículos de los sustantivos (<em>der/die/das</em>), plurales y conjugaciones verbales al alcance de la mano. Cada palabra guardada conserva las frases de las historias y los vídeos donde la encontraste.",
    "f3.statPill": "DICCIONARIO CON AUDIO",
    "f3.statHighlight": "El archivo de vocabulario de Lernfino incluye audio de palabras, guías de artículos, plurales y ejemplos reales de las historias de A1 a B2.",
    "f3.b1": "Algoritmo de repetición espaciada (SRS) para un repaso diario estructurado",
    "f3.b2": "Consulta los contextos de las historias guardadas directamente en tu tarjeta",
    "f3.b3": "Notas de gramática claras y pensadas para quien aprende",
    "f3.b4": "<strong>Entrenadores de gramática:</strong> artículos, casos y preposiciones, construcción de frases y verbos",
    "f3.b5": "<strong>Interfaz en 15 idiomas:</strong> usa la app en tu propio idioma",
    "f4.badge": "PRÁCTICA EN FORMATO GOETHE Y ÖSD",
    "f4.title": "Práctica en formato de examen Goethe/ÖSD",
    "f4.desc": "Exámenes de práctica de Hören y Lesen con tiempo en formato Goethe/ÖSD de A1 a B2, series de ejercicios, tareas de escritura y series de expresión oral, además de comentarios opcionales de IA (se requiere consentimiento explícito de personas adultas, mayores de 18 años).",
    "f4.b1": "<strong>Exámenes de práctica de Hören y Lesen:</strong> exámenes de Hören y Lesen con tiempo de A1 a B2, con navegación por pasos y saltos a la prueba en el audio",
    "f4.b2": "<strong>Tareas de Schreiben y Sprechen:</strong> tareas de escritura de Schreiben y series de expresión oral de Sprechen con textos modelo y evaluación opcional con IA para mayores de 18 años (con consentimiento y sujeta a los límites del plan)",
    "f4.b3": "<strong>Series de ejercicios de examen:</strong> series de A1 a B2 de Grammatik, Hören, Lesen y Wortschatz",
    "f4.b4": "<strong>Modo examen y modo estudio:</strong> practica con los tiempos del formato o estudia libremente con tus propios ajustes",
    "f4.b5": "<strong>8 exámenes de práctica completos y series en formato telc:</strong> ocho simulacros completos en formato Goethe/ÖSD y series de ejercicios independientes en formato telc",
    "f4.disclaimer": "* No es material oficial de examen del Goethe-Institut, del ÖSD ni de telc gGmbH. Práctica independiente en formato de examen; no implica ningún resultado en un examen.",
    "how.eyebrow": "FLUJO DE APRENDIZAJE DIARIO",
    "how.title": "Una rutina diaria tranquila con Fino",
    "how.s1Title": "Elige tu nivel, lee y escucha",
    "how.s1Desc": "Retoma tu unidad o tu historia desde el panel «Hoy». Sigue el audio claro en alemán palabra por palabra y toca sin esfuerzo las palabras que no conozcas.",
    "how.s2Title": "Mira episodios y repasa con SRS",
    "how.s2Desc": "Responde a las preguntas de control de escena en las lecciones de vídeo y refuerza las palabras guardadas con las tarjetas diarias de repetición espaciada de Fino.",
    "how.s3Title": "Practica en formato de examen",
    "how.s3Desc": "Trabaja los exámenes de práctica de Hören y Lesen y las series de ejercicios de A1 a B2 en formato Goethe/ÖSD (práctica independiente, no material oficial de examen).",
    "yt.brand": "LERNFINO EN YOUTUBE · @LernfinoDeutsch",
    "yt.title": "Aprende alemán en nuestro canal de YouTube",
    "yt.subtitle": "Mira y escucha vídeos de práctica independientes en formato Goethe/ÖSD, historias animadas y lecciones prácticas breves.",
    "yt.p1Title": "Práctica en formato Goethe y ÖSD:",
    "yt.p1Desc": "Práctica en vídeo con tiempo, en formato de examen de Hören y Sprechen de A1 a B2, con cuenta atrás y explicaciones con marcas de tiempo de dónde está la respuesta.",
    "yt.p2Title": "Historias animadas en alemán:",
    "yt.p2Desc": "Escenas cotidianas con Tim y Lea y otros personajes, con narración clara en alemán y subtítulos en varios idiomas:",
    "yt.p3Title": "Shorts y consejos diarios:",
    "yt.p3Desc": "Clips cortos sobre los artículos (der/die/das), errores frecuentes en los exámenes y frases de uso cotidiano.",
    "yt.btn": "Visita nuestro canal de YouTube",
    "yt.ctaNote": "Subtítulos en varios idiomas · Práctica independiente",
    "yt.disclaimer": "* Práctica independiente en formato de examen; no es material oficial ni está afiliada ni respaldada por el Goethe-Institut, el ÖSD ni telc gGmbH.",
    "launch.eyebrow": "AVISO DE LANZAMIENTO",
    "launch.title": "¡Entérate el primero del lanzamiento!",
    "launch.desc": "Lernfino reúne historias de audio por niveles, lecciones de vídeo interactivas, un diccionario contextual y práctica independiente en formato de examen. El plan gratuito tiene límites de uso diarios que se eliminan con una suscripción.",
    "launch.card1Tag": "A1 · A2 · B1 · B2",
    "launch.card1Title": "Historias y lectura por niveles",
    "launch.card1Desc": "Historias de A1 a B2 con una pronunciación clara en alemán.",
    "launch.card2Tag": "Práctica interactiva",
    "launch.card2Title": "Episodio de vídeo y Shorts",
    "launch.card2Desc": "Episodio de vídeo interactivo con puntos de control por escena y minicuestionarios en los Shorts.",
    "launch.card3Tag": "Formato de examen · A1–C1",
    "launch.card3Title": "Práctica en formato Goethe y ÖSD",
    "launch.card3Desc": "Exámenes de práctica de Hören y Lesen, series de ejercicios de A1 a B2 y tareas de escritura y expresión oral (independientes).",
    "launch.card4Tag": "Diccionario con audio · A1–C1",
    "launch.card4Title": "Diccionario contextual y SRS",
    "launch.card4Desc": "Audio de palabras, guía de artículos y SRS.",
    "launch.vipNotice": "<strong>Descuento especial de lanzamiento:</strong> las personas de la lista de espera recibirán un descuento especial de lanzamiento en su primera suscripción. El porcentaje, la duración y la forma de canjearlo se anunciarán en esta página y por correo electrónico antes del lanzamiento. El plan gratuito tiene límites de uso diarios que se eliminan con una suscripción.",
    "launch.formTitle": "Aviso de lanzamiento",
    "launch.formSub": "Las personas de la lista de espera recibirán un descuento especial de lanzamiento en su primera suscripción. El porcentaje, la duración y la forma de canjearlo se anunciarán en esta página y por correo electrónico antes del lanzamiento. Sin spam; puedes darte de baja en cualquier momento.",
    "launch.emailLabel": "Tu correo electrónico",
    "launch.emailPlaceholder": "tu@ejemplo.com",
    "launch.consentHtml": "Acepto recibir de Lernfino correos con anuncios del lanzamiento, novedades del producto y del descuento de lanzamiento. Puedo darme de baja en cualquier momento. Consulta nuestra <a href=\"{privacyUrl}\">Política de privacidad</a>.",
    "launch.consentError": "Marca la casilla de consentimiento para recibir las novedades del lanzamiento, del producto y del descuento de lanzamiento.",
    "launch.levelLabel": "Tu nivel de alemán objetivo",
    "launch.optA1": "A1 — Principiante (Anfänger)",
    "launch.optA2": "A2 — Elemental (Grundlagen)",
    "launch.optB1": "B1 — Intermedio / Certificado (Mittelstufe)",
    "launch.optB2": "B2 — Intermedio alto (Gute Mittelstufe)",
    "launch.submitBtn": "Avísame en el lanzamiento 🦊",
    "launch.pendingMsg": "Confirmando tu registro con el servidor...",
    "launch.successMsg": "¡Confirmado! Fino ha guardado tu correo ({email}) en la lista de espera del lanzamiento. Te avisaremos cuando salga la app.",
    "launch.duplicateMsg": "Ya tenemos tu solicitud para esta dirección. No se enviará ningún aviso duplicado.",
    "launch.errorMsg": "No se pudo confirmar el registro en este momento ({reason}). Tu correo se ha conservado; inténtalo de nuevo.",
    "launch.retryBtn": "Intentar de nuevo",
    "launch.unsubscribeHtml": "¿Quieres darte de baja o eliminar tu registro de la lista de espera? <a href=\"mailto:support@lernfino.com?subject=Lernfino%20Waitlist%20Unsubscribe\">Darse de baja / support@lernfino.com</a>",
    "footer.tagline": "Una página cálida que se abre al alemán. Próximamente en iOS y Android (web próximamente).",
    "footer.rights": "Todos los derechos reservados.",
    "footer.toolsLabel": "Herramientas de estudio:",
    "footer.toolCalc": "Calculadora de puntuación Goethe/ÖSD",
    "footer.toolCounter": "Contador de palabras para Schreiben",
    "footer.toolLevel": "Test de nivel A1–B2",
    "footer.privacy": "Política de privacidad",
    "footer.terms": "Condiciones de uso",
    "footer.support": "Soporte y preguntas frecuentes",
    "footer.deleteAccount": "Eliminar cuenta",
    "footer.imprint": "Aviso legal",
    "footer.pricing": "Precios",
    "footer.refund": "Política de reembolsos",
    "footer.contact": "Contacto: support@lernfino.com",
    "footer.disclaimer": "Goethe-Zertifikat, ÖSD y telc son marcas de sus respectivos titulares. Lernfino es una plataforma de aprendizaje independiente y no es material oficial del Goethe-Institut, del ÖSD ni de telc gGmbH."
  },
  pt: {
    "pageTitle": "Lernfino — Um pouco de alemão em cada página com o Fino | Em breve",
    "nav.demo": "Demo ao vivo",
    "nav.features": "O que tem dentro?",
    "nav.how": "Como funciona",
    "nav.channel": "YouTube",
    "nav.launch": "Status do lançamento",
    "nav.tools": "Ferramentas de estudo",
    "nav.cta": "Avise-me",
    "nav.compare": "Já no app",
    "compare.eyebrow": "JÁ DISPONÍVEL NO APP",
    "compare.title": "O que o Lernfino oferece hoje",
    "compare.subtitle": "Tudo o que está aqui já faz parte do Lernfino: unidades da trilha de aprendizagem A1–C1, histórias em áudio por níveis, um dicionário contextual e prática independente no formato Goethe/ÖSD.",
    "compare.c1Title": "Histórias por níveis (A1–C1)",
    "compare.c1Desc": "Versões das histórias de A1 a B2 com destaque sincronizado palavra por palavra, traduções das frases e questionários de compreensão.",
    "compare.c2Title": "Cada frase e cada palavra com áudio",
    "compare.c2Desc": "Áudios de palavras, narrações das histórias e faixas de escuta com velocidade de reprodução ajustável e modo «Ouvir primeiro».",
    "compare.c3Title": "Dicionário contextual e SRS",
    "compare.c3Desc": "Toque em qualquer palavra das histórias ou das transcrições de vídeo para ver artigos (der/die/das), plurais e notas gramaticais, e revise as palavras salvas com repetição espaçada.",
    "compare.c4Title": "Vídeo interativo e unidades da trilha",
    "compare.c4Desc": "Unidades estruturadas de A1 a B2, vídeo interativo com pontos de verificação por cena, lições em Shorts e ferramentas para artigos, números e erros.",
    "compare.c5Title": "Prática no formato Goethe e ÖSD",
    "compare.c5Desc": "Simulados cronometrados de Hören e Lesen, séries de exercícios, tarefas de Schreiben e séries de Sprechen. Formato de prática independente; não é material oficial do Goethe-Institut nem do ÖSD.",
    "compare.c6Title": "Comece grátis · Planos pagos pelas lojas",
    "compare.c6Desc": "Comece grátis com as histórias A1 e capítulos de amostra de A2–B2; o plano gratuito tem limites diários de uso, que são removidos com uma assinatura.",
    "hero.badge": "EM BREVE · iOS e Android (versão web em breve)",
    "hero.title": "Um pouco de <span class=\"highlight-gold\">alemão</span> em cada página com o Fino. Passos pequenos, grandes histórias.",
    "hero.subtitle": "Aprenda alemão com histórias em áudio por níveis (A1–C1), um episódio de vídeo interativo, um dicionário contextual de um toque e simulados e séries de exercícios independentes no formato Goethe/ÖSD. Comece grátis; o plano gratuito tem limites diários de uso, que são removidos com uma assinatura.",
    "hero.ctaPrimary": "Avise-me no lançamento",
    "hero.ctaSecondary": "Experimentar a demo interativa",
    "hero.stat1Num": "A1–C1",
    "hero.stat1Label": "Dicionário com áudio",
    "hero.stat1Sub": "Dicionário contextual com áudio das palavras",
    "hero.stat2Num": "A1–C1",
    "hero.stat2Label": "Centenas de módulos nos formatos oficiais dos exames",
    "hero.stat2Sub": "Preparação independente para Goethe, telc, ÖSD, DTZ, telc C1 Hochschule e TestDaF",
    "hero.stat3Num": "Formato",
    "hero.stat3Label": "Formato Goethe e ÖSD",
    "hero.stat3Sub": "Simulados de Hören e Lesen (independentes)",
    "hero.floatLevels": "Histórias por níveis",
    "hero.floatVideoTitle": "Vídeo interativo",
    "hero.floatVideoSub": "Episódio interativo · Shorts",
    "hero.floatDictTitle": "der Brief · <span class=\"muted-inline\">die Briefe</span>",
    "hero.floatDict": "Dicionário de um toque",
    "hero.floatExamTitle": "Formato Goethe e ÖSD",
    "hero.floatExam": "Hören · Lesen (independente)",
    "store.soon": "Em breve",
    "store.web": "Versão web",
    "demo.eyebrow": "PRÉVIA INTERATIVA DO APP",
    "demo.title": "Veja agora como o Lernfino funciona",
    "demo.subtitle": "Troque o nível do QECR (A1–B2) na frase da história, toque em qualquer palavra para ver a ficha gramatical contextual ou ouça o áudio em alemão.",
    "demo.storyTag": "HISTÓRIA E EPISÓDIO DE VÍDEO",
    "demo.modeRead": "Leitura sincronizada",
    "demo.modeListenFirst": "🎧 Modo «Ouvir primeiro»",
    "demo.modeRoleplay": "🎭 Personagem de role-play",
    "demo.listenBtn": "Ouvir a frase",
    "demo.tapHint": "Dica: cada palavra da frase é clicável. Toque em uma palavra para ver na hora o artigo, a nota gramatical e a pronúncia em alemão.",
    "demo.dictHeader": "DICIONÁRIO CONTEXTUAL E GRAMÁTICA",
    "demo.grammarTitle": "Nota de gramática e contexto:",
    "demo.exampleTitle": "FRASE DE EXEMPLO",
    "demo.saveBtn": "Adicionar ao meu vocabulário (SRS)",
    "demo.savedBtn": "✓ Salva no vocabulário SRS",
    "demo.listenWord": "Ouvir",
    "features.eyebrow": "O QUE TEM NO LERNFINO?",
    "features.title": "Um ecossistema completo para aprender alemão",
    "features.subtitle": "Histórias de leitura graduadas, lições de vídeo interativas, um dicionário contextual e prática no formato de prova Goethe/ÖSD reunidos em um só app.",
    "f1.badge": "BIBLIOTECA GRADUADA A1 · A2 · B1 · B2",
    "f1.title": "Histórias e livros em áudio por níveis",
    "f1.desc": "Siga um percurso de aprendizagem estruturado de A1 a B2 com histórias e artigos narrados em alemão.",
    "f1.b1": "Destaque de áudio sincronizado palavra por palavra e controle da velocidade de reprodução",
    "f1.b2": "Modo <strong>«Ouvir primeiro»</strong> para treinar o ouvido antes de mostrar o texto",
    "f1.b3": "Modo <strong>«Personagem de role-play»</strong> para falar em turnos nos diálogos das histórias",
    "f1.b4": "Traduções das frases e questionários de compreensão no fim de cada capítulo",
    "f1.b5": "<strong>Comece do zero:</strong> uma trilha de aprendizagem passo a passo de A1 a B2 com lições curtas",
    "f2.badge": "LIÇÕES EM VÍDEO E SHORTS",
    "f2.title": "Vídeo interativo e Shorts",
    "f2.desc": "Assista ao episódio interativo <em>Brief im falschen Kasten</em> (Tim e Lea, A2) e a clipes verticais em Shorts, ou mude para o modo <strong>«Estudar como lição»</strong> com pontos de verificação cena a cena.",
    "f2.b1": "Perguntas interativas de compreensão que pausam automaticamente no fim das cenas",
    "f2.b2": "Toque em qualquer palavra da transcrição do vídeo para abrir a ficha do dicionário",
    "f2.b3": "Lições verticais em <strong>Shorts</strong> com minitestes rápidos",
    "f2.b4": "<strong>A vida na Alemanha:</strong> situações do dia a dia com diálogos, exercícios e role-play",
    "f3.badge": "DICIONÁRIO INTELIGENTE E SRS",
    "f3.title": "Caderno de vocabulário contextual",
    "f3.desc": "Artigos dos substantivos (<em>der/die/das</em>), plurais e conjugações verbais ao seu alcance. Cada palavra salva guarda as frases das histórias e dos vídeos em que você a encontrou.",
    "f3.statPill": "DICIONÁRIO COM ÁUDIO",
    "f3.statHighlight": "O acervo de vocabulário do Lernfino inclui áudio das palavras, guias de artigos, plurais e exemplos reais das histórias de A1 a B2.",
    "f3.b1": "Algoritmo de repetição espaçada (SRS) para uma revisão diária estruturada",
    "f3.b2": "Veja os contextos das histórias salvas diretamente no seu flashcard",
    "f3.b3": "Notas de gramática claras e pensadas para quem está aprendendo",
    "f3.b4": "<strong>Treinadores de gramática:</strong> artigos, casos e preposições, construção de frases e verbos",
    "f3.b5": "<strong>Interface em 15 idiomas:</strong> use o app no seu próprio idioma",
    "f4.badge": "PRÁTICA NO FORMATO GOETHE E ÖSD",
    "f4.title": "Prática no formato de prova Goethe/ÖSD",
    "f4.desc": "Simulados cronometrados de Hören e Lesen no formato Goethe/ÖSD de A1 a B2, séries de exercícios, tarefas de escrita e séries de fala, além de feedback opcional de IA (exige consentimento explícito de pessoas adultas, maiores de 18 anos).",
    "f4.b1": "<strong>Simulados de Hören e Lesen:</strong> provas cronometradas de Hören e Lesen de A1 a B2, com navegação por etapas e saltos para o trecho do áudio que contém a resposta",
    "f4.b2": "<strong>Tarefas de Schreiben e Sprechen:</strong> tarefas de escrita de Schreiben e séries de fala de Sprechen com textos-modelo e avaliação opcional por IA para maiores de 18 anos (com consentimento explícito, sujeita aos limites do plano)",
    "f4.b3": "<strong>Séries de exercícios de prova:</strong> séries de A1 a B2 de Grammatik, Hören, Lesen e Wortschatz",
    "f4.b4": "<strong>Modo prova e modo estudo:</strong> pratique com os tempos do formato ou estude livremente com suas próprias configurações",
    "f4.b5": "<strong>8 simulados completos e séries no formato telc:</strong> oito simulados completos no formato Goethe/ÖSD e séries de exercícios independentes no formato telc",
    "f4.disclaimer": "* Não é material oficial de prova do Goethe-Institut, do ÖSD nem da telc gGmbH. Prática independente no formato de prova; não implica nenhum resultado em exames.",
    "how.eyebrow": "FLUXO DIÁRIO DE APRENDIZAGEM",
    "how.title": "Uma rotina diária tranquila com o Fino",
    "how.s1Title": "Escolha seu nível, leia e ouça",
    "how.s1Desc": "Retome sua unidade ou história pelo painel «Hoje». Acompanhe o áudio claro em alemão palavra por palavra e toque sem esforço nas palavras desconhecidas.",
    "how.s2Title": "Assista a episódios e revise com SRS",
    "how.s2Desc": "Responda às perguntas de verificação de cena nas lições em vídeo e reforce as palavras salvas com os cartões diários de repetição espaçada do Fino.",
    "how.s3Title": "Pratique no formato de prova",
    "how.s3Desc": "Faça os simulados de Hören e Lesen e as séries de exercícios de A1 a B2 no formato Goethe/ÖSD (prática independente, não é material oficial de prova).",
    "yt.brand": "LERNFINO NO YOUTUBE · @LernfinoDeutsch",
    "yt.title": "Aprenda alemão no nosso canal do YouTube",
    "yt.subtitle": "Assista e ouça vídeos de prática independentes no formato Goethe/ÖSD, histórias animadas e lições práticas curtas.",
    "yt.p1Title": "Prática no formato Goethe e ÖSD:",
    "yt.p1Desc": "Prática em vídeo cronometrada no formato de prova de Hören e Sprechen de A1 a B2, com contagem regressiva e explicações com marcação de tempo de onde está a resposta.",
    "yt.p2Title": "Histórias animadas em alemão:",
    "yt.p2Desc": "Cenas do dia a dia com Tim e Lea e outros personagens, com narração clara em alemão e legendas em vários idiomas:",
    "yt.p3Title": "Shorts e dicas diárias:",
    "yt.p3Desc": "Vídeos curtos sobre os artigos (der/die/das), erros comuns em provas e frases do cotidiano.",
    "yt.btn": "Visite nosso canal do YouTube",
    "yt.ctaNote": "Legendas em vários idiomas · Prática independente",
    "yt.disclaimer": "* Prática independente no formato de prova; não é material oficial nem é afiliada ou endossada pelo Goethe-Institut, pelo ÖSD ou pela telc gGmbH.",
    "launch.eyebrow": "AVISO DE LANÇAMENTO",
    "launch.title": "Seja a primeira pessoa a saber do lançamento!",
    "launch.desc": "O Lernfino reúne histórias em áudio por níveis, lições em vídeo interativas, um dicionário contextual e prática independente no formato de prova. O plano gratuito tem limites diários de uso, que são removidos com uma assinatura.",
    "launch.card1Tag": "A1 · A2 · B1 · B2",
    "launch.card1Title": "Histórias e leitura por níveis",
    "launch.card1Desc": "Histórias de A1 a B2 com pronúncia clara em alemão.",
    "launch.card2Tag": "Prática interativa",
    "launch.card2Title": "Episódio em vídeo e Shorts",
    "launch.card2Desc": "Episódio em vídeo interativo com pontos de verificação por cena e minitestes nos Shorts.",
    "launch.card3Tag": "Formato de prova · A1–C1",
    "launch.card3Title": "Prática no formato Goethe e ÖSD",
    "launch.card3Desc": "Simulados de Hören e Lesen, séries de exercícios de A1 a B2 e tarefas de escrita e fala (independentes).",
    "launch.card4Tag": "Dicionário com áudio · A1–C1",
    "launch.card4Title": "Dicionário contextual e SRS",
    "launch.card4Desc": "Áudio das palavras, guia de artigos e SRS.",
    "launch.vipNotice": "<strong>Desconto especial de lançamento:</strong> quem estiver na lista de espera receberá um desconto especial de lançamento na primeira assinatura. O percentual, a duração e a forma de resgatá-lo serão anunciados nesta página e por e-mail antes do lançamento. O plano gratuito tem limites diários de uso, que são removidos com uma assinatura.",
    "launch.formTitle": "Aviso de lançamento",
    "launch.formSub": "Quem estiver na lista de espera receberá um desconto especial de lançamento na primeira assinatura. O percentual, a duração e a forma de resgatá-lo serão anunciados nesta página e por e-mail antes do lançamento. Sem spam; cancele quando quiser.",
    "launch.emailLabel": "Seu e-mail",
    "launch.emailPlaceholder": "voce@exemplo.com",
    "launch.consentHtml": "Concordo em receber e-mails do Lernfino com anúncios do lançamento, novidades do produto e do desconto de lançamento. Posso cancelar a qualquer momento. Veja nossa <a href=\"{privacyUrl}\">Política de Privacidade</a>.",
    "launch.consentError": "Marque a caixa de consentimento para receber as novidades do lançamento, do produto e do desconto de lançamento.",
    "launch.levelLabel": "Seu nível de alemão desejado",
    "launch.optA1": "A1 — Iniciante (Anfänger)",
    "launch.optA2": "A2 — Elementar (Grundlagen)",
    "launch.optB1": "B1 — Intermediário / Certificado (Mittelstufe)",
    "launch.optB2": "B2 — Intermediário avançado (Gute Mittelstufe)",
    "launch.submitBtn": "Avise-me no lançamento 🦊",
    "launch.pendingMsg": "Confirmando seu cadastro com o servidor...",
    "launch.successMsg": "Confirmado! O Fino salvou seu e-mail ({email}) na lista de espera do lançamento. Avisaremos quando o app for lançado.",
    "launch.duplicateMsg": "Seu pedido para este endereço já está registrado. Nenhum aviso duplicado será enviado.",
    "launch.errorMsg": "Não foi possível confirmar o cadastro agora ({reason}). Seu e-mail foi mantido; tente novamente.",
    "launch.retryBtn": "Tentar novamente",
    "launch.unsubscribeHtml": "Quer cancelar ou excluir seu cadastro na lista de espera? <a href=\"mailto:support@lernfino.com?subject=Lernfino%20Waitlist%20Unsubscribe\">Cancelar / support@lernfino.com</a>",
    "footer.tagline": "Uma página acolhedora que se abre para o alemão. Em breve para iOS e Android (web em breve).",
    "footer.rights": "Todos os direitos reservados.",
    "footer.toolsLabel": "Ferramentas de estudo:",
    "footer.toolCalc": "Calculadora de pontuação Goethe/ÖSD",
    "footer.toolCounter": "Contador de palavras para Schreiben",
    "footer.toolLevel": "Teste de nível A1–B2",
    "footer.privacy": "Política de Privacidade",
    "footer.terms": "Termos de Uso",
    "footer.support": "Suporte e perguntas frequentes",
    "footer.deleteAccount": "Excluir conta",
    "footer.imprint": "Aviso legal",
    "footer.pricing": "Preços",
    "footer.refund": "Política de Reembolso",
    "footer.contact": "Contato: support@lernfino.com",
    "footer.disclaimer": "Goethe-Zertifikat, ÖSD e telc são marcas de seus respectivos titulares. O Lernfino é uma plataforma de aprendizagem independente e não é material oficial do Goethe-Institut, do ÖSD nem da telc gGmbH."
  },
  fr: {
    "pageTitle": "Lernfino — Un peu d'allemand sur chaque page avec Fino | Bientôt disponible",
    "nav.demo": "Démo en direct",
    "nav.features": "Au programme",
    "nav.how": "Comment ça marche",
    "nav.channel": "YouTube",
    "nav.launch": "État du lancement",
    "nav.tools": "Outils d'étude",
    "nav.cta": "Me prévenir",
    "nav.compare": "Déjà dans l'app",
    "compare.eyebrow": "DÉJÀ DANS L'APP AUJOURD'HUI",
    "compare.title": "Ce que Lernfino propose aujourd'hui",
    "compare.subtitle": "Tout ce qui suit fait déjà partie de Lernfino : unités du parcours d'apprentissage A1–C1, histoires audio par niveaux, dictionnaire contextuel et entraînement indépendant au format Goethe/ÖSD.",
    "compare.c1Title": "Histoires par niveaux (A1–C1)",
    "compare.c1Desc": "Versions des histoires de A1 à B2 avec surlignage synchronisé mot par mot, traductions des phrases et quiz de compréhension.",
    "compare.c2Title": "Chaque phrase et chaque mot en audio",
    "compare.c2Desc": "Audios des mots, narrations des histoires et pistes d'écoute avec vitesse de lecture réglable et mode « Écouter d'abord ».",
    "compare.c3Title": "Dictionnaire contextuel et SRS",
    "compare.c3Desc": "Touchez n'importe quel mot des histoires ou des transcriptions vidéo pour voir les articles (der/die/das), les pluriels et les notes de grammaire, puis révisez les mots enregistrés par répétition espacée.",
    "compare.c4Title": "Vidéo interactive et unités du parcours",
    "compare.c4Desc": "Unités structurées de A1 à B2, vidéo interactive avec points de contrôle par scène, leçons Shorts, ainsi que des outils pour les articles, les nombres et les erreurs.",
    "compare.c5Title": "Entraînement au format Goethe et ÖSD",
    "compare.c5Desc": "Examens blancs chronométrés de Hören et Lesen, séries d'exercices, tâches de Schreiben et séries de Sprechen. Format d'entraînement indépendant ; ce n'est pas du matériel officiel du Goethe-Institut ni de l'ÖSD.",
    "compare.c6Title": "Commencez gratuitement · Abonnements via les stores",
    "compare.c6Desc": "Commencez gratuitement avec les histoires A1 et des chapitres d'essai A2–B2 ; l'offre gratuite a des limites d'utilisation quotidiennes, levées avec un abonnement.",
    "hero.badge": "BIENTÔT · iOS et Android (version web bientôt)",
    "hero.title": "Un peu d'<span class=\"highlight-gold\">allemand</span> sur chaque page avec Fino. Petits pas, grandes histoires.",
    "hero.subtitle": "Apprenez l'allemand avec des histoires audio par niveaux (A1–C1), un épisode vidéo interactif, un dictionnaire contextuel en un clic et des examens blancs et séries d'exercices indépendants au format Goethe/ÖSD. Commencez gratuitement ; l'offre gratuite a des limites d'utilisation quotidiennes, levées avec un abonnement.",
    "hero.ctaPrimary": "Me prévenir au lancement",
    "hero.ctaSecondary": "Essayer la démo interactive",
    "hero.stat1Num": "A1–C1",
    "hero.stat1Label": "Dictionnaire audio",
    "hero.stat1Sub": "Dictionnaire contextuel avec audio des mots",
    "hero.stat2Num": "A1–C1",
    "hero.stat2Label": "Des centaines de modules aux formats officiels des examens",
    "hero.stat2Sub": "Préparation indépendante aux examens Goethe, telc, ÖSD, DTZ, telc C1 Hochschule et TestDaF",
    "hero.stat3Num": "Format",
    "hero.stat3Label": "Format Goethe et ÖSD",
    "hero.stat3Sub": "Examens blancs de Hören et Lesen (indépendants)",
    "hero.floatLevels": "Histoires par niveaux",
    "hero.floatVideoTitle": "Vidéo interactive",
    "hero.floatVideoSub": "Épisode interactif · Shorts",
    "hero.floatDictTitle": "der Brief · <span class=\"muted-inline\">die Briefe</span>",
    "hero.floatDict": "Dictionnaire en un clic",
    "hero.floatExamTitle": "Format Goethe et ÖSD",
    "hero.floatExam": "Hören · Lesen (indépendant)",
    "store.soon": "Bientôt",
    "store.web": "Version web",
    "demo.eyebrow": "APERÇU INTERACTIF DE L'APP",
    "demo.title": "Découvrez dès maintenant comment fonctionne Lernfino",
    "demo.subtitle": "Changez de niveau CECR (A1–B2) dans la phrase de l'histoire, touchez n'importe quel mot pour voir sa fiche de grammaire contextuelle, ou écoutez l'audio en allemand.",
    "demo.storyTag": "HISTOIRE ET ÉPISODE VIDÉO",
    "demo.modeRead": "Lecture synchronisée",
    "demo.modeListenFirst": "🎧 Mode « Écouter d'abord »",
    "demo.modeRoleplay": "🎭 Personnage de jeu de rôle",
    "demo.listenBtn": "Écouter la phrase",
    "demo.tapHint": "Astuce : chaque mot de la phrase est cliquable. Touchez un mot pour voir aussitôt son article, sa note de grammaire et sa prononciation allemande.",
    "demo.dictHeader": "DICTIONNAIRE CONTEXTUEL ET GRAMMAIRE",
    "demo.grammarTitle": "Note de grammaire et de contexte :",
    "demo.exampleTitle": "PHRASE D'EXEMPLE",
    "demo.saveBtn": "Ajouter à mon vocabulaire (SRS)",
    "demo.savedBtn": "✓ Enregistré dans le vocabulaire SRS",
    "demo.listenWord": "Écouter",
    "features.eyebrow": "QU'Y A-T-IL DANS LERNFINO ?",
    "features.title": "Un écosystème complet pour apprendre l'allemand",
    "features.subtitle": "Histoires de lecture graduées, leçons vidéo interactives, dictionnaire contextuel et entraînement au format d'examen Goethe/ÖSD réunis dans une seule app.",
    "f1.badge": "BIBLIOTHÈQUE GRADUÉE A1 · A2 · B1 · B2",
    "f1.title": "Histoires et livres audio par niveaux",
    "f1.desc": "Suivez un parcours d’apprentissage structuré de A1 à B2 avec des histoires et des articles lus en allemand.",
    "f1.b1": "Surlignage audio synchronisé mot par mot et réglage de la vitesse de lecture",
    "f1.b2": "Mode <strong>« Écouter d'abord »</strong> pour entraîner l'oreille avant d'afficher le texte",
    "f1.b3": "Mode <strong>« Personnage de jeu de rôle »</strong> pour prendre la parole à tour de rôle dans les dialogues des histoires",
    "f1.b4": "Traductions des phrases et quiz de compréhension en fin de chapitre",
    "f1.b5": "<strong>Partez de zéro :</strong> un parcours d'apprentissage pas à pas de A1 à B2 avec de courtes leçons",
    "f2.badge": "LEÇONS VIDÉO ET SHORTS",
    "f2.title": "Vidéo interactive et Shorts",
    "f2.desc": "Regardez l'épisode interactif <em>Brief im falschen Kasten</em> (Tim et Lea, A2) et des clips verticaux Shorts, ou passez en mode <strong>« Étudier comme une leçon »</strong> avec des points de contrôle scène par scène.",
    "f2.b1": "Questions de compréhension interactives qui s'arrêtent automatiquement à la fin des scènes",
    "f2.b2": "Touchez n'importe quel mot de la transcription vidéo pour ouvrir sa fiche du dictionnaire",
    "f2.b3": "Leçons <strong>Shorts</strong> verticales avec de petits quiz rapides",
    "f2.b4": "<strong>La vie en Allemagne :</strong> des situations du quotidien avec dialogues, exercices et jeux de rôle",
    "f3.badge": "DICTIONNAIRE INTELLIGENT ET SRS",
    "f3.title": "Carnet de vocabulaire contextuel",
    "f3.desc": "Articles des noms (<em>der/die/das</em>), pluriels et conjugaisons à portée de main. Chaque mot enregistré garde les phrases des histoires et des vidéos où vous l'avez rencontré.",
    "f3.statPill": "DICTIONNAIRE AUDIO",
    "f3.statHighlight": "Les archives de vocabulaire de Lernfino comprennent l'audio des mots, des guides d'articles, des pluriels et de vrais exemples tirés des histoires de A1 à B2.",
    "f3.b1": "Algorithme de répétition espacée (SRS) pour une révision quotidienne structurée",
    "f3.b2": "Consultez les contextes des histoires enregistrées directement sur votre carte mémoire",
    "f3.b3": "Notes de grammaire claires, pensées pour les apprenants",
    "f3.b4": "<strong>Entraîneurs de grammaire :</strong> articles, cas et prépositions, construction de phrases et verbes",
    "f3.b5": "<strong>Interface en 15 langues :</strong> utilisez l'app dans votre propre langue",
    "f4.badge": "ENTRAÎNEMENT AU FORMAT GOETHE ET ÖSD",
    "f4.title": "Entraînement au format d'examen Goethe/ÖSD",
    "f4.desc": "Examens blancs chronométrés de Hören et Lesen au format Goethe/ÖSD de A1 à B2, séries d'exercices, tâches d'écriture et séries d'expression orale, plus un retour IA facultatif (consentement explicite requis, pour les adultes de 18 ans et plus).",
    "f4.b1": "<strong>Examens blancs de Hören et Lesen :</strong> épreuves chronométrées de Hören et Lesen de A1 à B2, avec navigation par étapes et sauts vers l'extrait audio qui contient la réponse",
    "f4.b2": "<strong>Tâches de Schreiben et Sprechen :</strong> tâches d'écriture de Schreiben et séries d'expression orale de Sprechen avec textes modèles et évaluation IA facultative pour les 18 ans et plus (avec consentement explicite, dans les limites de l'offre)",
    "f4.b3": "<strong>Séries d'exercices d'examen :</strong> séries de A1 à B2 couvrant Grammatik, Hören, Lesen et Wortschatz",
    "f4.b4": "<strong>Mode examen et mode étude :</strong> entraînez-vous avec les minuteurs du format ou étudiez librement selon vos réglages",
    "f4.b5": "<strong>8 examens blancs complets et séries au format telc :</strong> huit examens blancs complets au format Goethe/ÖSD, ainsi que des séries d'exercices indépendantes au format telc",
    "f4.disclaimer": "* Ce n'est pas du matériel d'examen officiel du Goethe-Institut, de l'ÖSD ou de telc gGmbH. Entraînement indépendant au format d'examen ; aucun résultat d'examen n'est garanti.",
    "how.eyebrow": "PARCOURS D'APPRENTISSAGE QUOTIDIEN",
    "how.title": "Une routine quotidienne sereine avec Fino",
    "how.s1Title": "Choisissez votre niveau, lisez et écoutez",
    "how.s1Desc": "Reprenez votre unité ou votre histoire depuis le tableau de bord « Aujourd'hui ». Suivez l'audio allemand clair mot par mot et touchez sans effort les mots inconnus.",
    "how.s2Title": "Regardez des épisodes et révisez avec le SRS",
    "how.s2Desc": "Répondez aux questions de contrôle de scène dans les leçons vidéo et consolidez les mots enregistrés avec les cartes quotidiennes de répétition espacée de Fino.",
    "how.s3Title": "Entraînez-vous au format d'examen",
    "how.s3Desc": "Travaillez les examens blancs de Hören et Lesen et les séries d'exercices de A1 à B2 au format Goethe/ÖSD (entraînement indépendant, pas du matériel d'examen officiel).",
    "yt.brand": "LERNFINO SUR YOUTUBE · @LernfinoDeutsch",
    "yt.title": "Apprenez l'allemand sur notre chaîne YouTube",
    "yt.subtitle": "Regardez et écoutez des vidéos d'entraînement indépendantes au format Goethe/ÖSD, des histoires animées et de courtes leçons pratiques.",
    "yt.p1Title": "Entraînement au format Goethe et ÖSD :",
    "yt.p1Desc": "Entraînement vidéo chronométré au format d'examen de Hören et Sprechen de A1 à B2, avec compte à rebours et explications horodatées de l'endroit où se trouve la réponse.",
    "yt.p2Title": "Histoires animées en allemand :",
    "yt.p2Desc": "Scènes du quotidien avec Tim et Lea et d'autres personnages, avec une narration claire en allemand et des sous-titres en plusieurs langues :",
    "yt.p3Title": "Shorts et astuces du jour :",
    "yt.p3Desc": "Courts clips sur les articles (der/die/das), les pièges fréquents des examens et les expressions du quotidien.",
    "yt.btn": "Visitez notre chaîne YouTube",
    "yt.ctaNote": "Sous-titres en plusieurs langues · Entraînement indépendant",
    "yt.disclaimer": "* Entraînement indépendant au format d'examen ; ce n'est pas du matériel officiel et il n'est ni affilié ni approuvé par le Goethe-Institut, l'ÖSD ou telc gGmbH.",
    "launch.eyebrow": "NOTIFICATION DE LANCEMENT",
    "launch.title": "Soyez les premiers informés du lancement !",
    "launch.desc": "Lernfino réunit des histoires audio par niveaux, des leçons vidéo interactives, un dictionnaire contextuel et un entraînement indépendant au format d'examen. L'offre gratuite a des limites d'utilisation quotidiennes, levées avec un abonnement.",
    "launch.card1Tag": "A1 · A2 · B1 · B2",
    "launch.card1Title": "Histoires et lecture par niveaux",
    "launch.card1Desc": "Histoires de A1 à B2 avec une prononciation allemande claire.",
    "launch.card2Tag": "Pratique interactive",
    "launch.card2Title": "Épisode vidéo et Shorts",
    "launch.card2Desc": "Épisode vidéo interactif avec points de contrôle par scène et mini-quiz dans les Shorts.",
    "launch.card3Tag": "Format d'examen · A1–C1",
    "launch.card3Title": "Entraînement au format Goethe et ÖSD",
    "launch.card3Desc": "Examens blancs de Hören et Lesen, séries d'exercices de A1 à B2 et tâches d'écriture et d'expression orale (indépendants).",
    "launch.card4Tag": "Dictionnaire audio · A1–C1",
    "launch.card4Title": "Dictionnaire contextuel et SRS",
    "launch.card4Desc": "Audio des mots, guide des articles et SRS.",
    "launch.vipNotice": "<strong>Remise spéciale de lancement :</strong> les personnes inscrites sur la liste d'attente bénéficieront d'une remise spéciale de lancement sur leur premier abonnement. Le taux, la durée et les modalités d'utilisation seront annoncés sur cette page et par e-mail avant le lancement. L'offre gratuite a des limites d'utilisation quotidiennes, levées avec un abonnement.",
    "launch.formTitle": "Notification de lancement",
    "launch.formSub": "Les personnes inscrites sur la liste d'attente bénéficieront d'une remise spéciale de lancement sur leur premier abonnement. Le taux, la durée et les modalités d'utilisation seront annoncés sur cette page et par e-mail avant le lancement. Pas de spam ; désinscription à tout moment.",
    "launch.emailLabel": "Votre adresse e-mail",
    "launch.emailPlaceholder": "vous@exemple.com",
    "launch.consentHtml": "J'accepte de recevoir de Lernfino des e-mails d'annonce du lancement, de nouveautés du produit et de la remise de lancement. Je peux me désinscrire à tout moment. Consultez notre <a href=\"{privacyUrl}\">Politique de confidentialité</a>.",
    "launch.consentError": "Veuillez cocher la case de consentement pour recevoir les informations sur le lancement, le produit et la remise de lancement.",
    "launch.levelLabel": "Votre niveau d'allemand visé",
    "launch.optA1": "A1 — Débutant (Anfänger)",
    "launch.optA2": "A2 — Élémentaire (Grundlagen)",
    "launch.optB1": "B1 — Intermédiaire / Certificat (Mittelstufe)",
    "launch.optB2": "B2 — Intermédiaire avancé (Gute Mittelstufe)",
    "launch.submitBtn": "Me prévenir au lancement 🦊",
    "launch.pendingMsg": "Confirmation de votre inscription auprès du serveur...",
    "launch.successMsg": "Confirmé ! Fino a enregistré votre e-mail ({email}) sur la liste d'attente du lancement. Nous vous préviendrons à la sortie de l'app.",
    "launch.duplicateMsg": "Votre demande pour cette adresse est déjà enregistrée. Aucune notification en double ne sera envoyée.",
    "launch.errorMsg": "Impossible de confirmer l'inscription pour le moment ({reason}). Votre e-mail a été conservé ; veuillez réessayer.",
    "launch.retryBtn": "Réessayer",
    "launch.unsubscribeHtml": "Besoin de vous désinscrire ou de supprimer votre inscription à la liste d'attente ? <a href=\"mailto:support@lernfino.com?subject=Lernfino%20Waitlist%20Unsubscribe\">Se désinscrire / support@lernfino.com</a>",
    "footer.tagline": "Une page chaleureuse qui s'ouvre sur l'allemand. Bientôt sur iOS et Android (web bientôt).",
    "footer.rights": "Tous droits réservés.",
    "footer.toolsLabel": "Outils d'étude :",
    "footer.toolCalc": "Calculateur de points Goethe/ÖSD",
    "footer.toolCounter": "Compteur de mots pour Schreiben",
    "footer.toolLevel": "Test de niveau A1–B2",
    "footer.privacy": "Politique de confidentialité",
    "footer.terms": "Conditions d'utilisation",
    "footer.support": "Assistance et FAQ",
    "footer.deleteAccount": "Supprimer le compte",
    "footer.imprint": "Mentions légales",
    "footer.pricing": "Tarifs",
    "footer.refund": "Politique de remboursement",
    "footer.contact": "Contact : support@lernfino.com",
    "footer.disclaimer": "Goethe-Zertifikat, ÖSD et telc sont des marques de leurs détenteurs respectifs. Lernfino est une plateforme d'apprentissage indépendante et non un matériel officiel du Goethe-Institut, de l'ÖSD ou de telc gGmbH."
  },
  it: {
    "pageTitle": "Lernfino — Un po' di tedesco in ogni pagina con Fino | In arrivo",
    "nav.demo": "Demo dal vivo",
    "nav.features": "Cosa contiene",
    "nav.how": "Come funziona",
    "nav.channel": "YouTube",
    "nav.launch": "Stato del lancio",
    "nav.tools": "Strumenti di studio",
    "nav.cta": "Avvisami",
    "nav.compare": "Già nell'app",
    "compare.eyebrow": "GIÀ NELL'APP OGGI",
    "compare.title": "Cosa offre Lernfino oggi",
    "compare.subtitle": "Tutto ciò che trovi qui fa già parte di Lernfino: unità del percorso di apprendimento A1–C1, storie audio per livelli, un dizionario contestuale e pratica indipendente nel formato Goethe/ÖSD.",
    "compare.c1Title": "Storie per livelli (A1–C1)",
    "compare.c1Desc": "Versioni delle storie da A1 a B2 con evidenziazione sincronizzata parola per parola, traduzioni delle frasi e quiz di comprensione.",
    "compare.c2Title": "Ogni frase e ogni parola con audio",
    "compare.c2Desc": "Audio delle parole, narrazioni delle storie e tracce di ascolto con velocità di riproduzione regolabile e modalità «Prima ascolta».",
    "compare.c3Title": "Dizionario contestuale e SRS",
    "compare.c3Desc": "Tocca qualsiasi parola nelle storie o nelle trascrizioni dei video per vedere articoli (der/die/das), plurali e note grammaticali, e ripassa le parole salvate con la ripetizione dilazionata.",
    "compare.c4Title": "Video interattivo e unità del percorso",
    "compare.c4Desc": "Unità strutturate da A1 a B2, video interattivo con punti di verifica per scena, lezioni Shorts e strumenti per articoli, numeri ed errori.",
    "compare.c5Title": "Pratica nel formato Goethe e ÖSD",
    "compare.c5Desc": "Esami di prova a tempo di Hören e Lesen, serie di esercizi, compiti di Schreiben e serie di Sprechen. Formato di pratica indipendente; non è materiale ufficiale del Goethe-Institut né dell'ÖSD.",
    "compare.c6Title": "Inizia gratis · Piani a pagamento tramite gli store",
    "compare.c6Desc": "Inizia gratis con le storie A1 e capitoli di prova A2–B2; il piano gratuito ha limiti di utilizzo giornalieri che vengono rimossi con un abbonamento.",
    "hero.badge": "IN ARRIVO · iOS e Android (versione web in arrivo)",
    "hero.title": "Un po' di <span class=\"highlight-gold\">tedesco</span> in ogni pagina con Fino. Piccoli passi, grandi storie.",
    "hero.subtitle": "Impara il tedesco con storie audio per livelli (A1–C1), un episodio video interattivo, un dizionario contestuale con un tocco ed esami di prova e serie di esercizi indipendenti nel formato Goethe/ÖSD. Inizia gratis; il piano gratuito ha limiti di utilizzo giornalieri che vengono rimossi con un abbonamento.",
    "hero.ctaPrimary": "Avvisami al lancio",
    "hero.ctaSecondary": "Prova la demo interattiva",
    "hero.stat1Num": "A1–C1",
    "hero.stat1Label": "Dizionario audio",
    "hero.stat1Sub": "Dizionario contestuale con audio delle parole",
    "hero.stat2Num": "A1–C1",
    "hero.stat2Label": "Centinaia di moduli nei formati ufficiali degli esami",
    "hero.stat2Sub": "Preparazione indipendente per Goethe, telc, ÖSD, DTZ, telc C1 Hochschule e TestDaF",
    "hero.stat3Num": "Formato",
    "hero.stat3Label": "Formato Goethe e ÖSD",
    "hero.stat3Sub": "Esami di prova di Hören e Lesen (indipendenti)",
    "hero.floatLevels": "Storie per livelli",
    "hero.floatVideoTitle": "Video interattivo",
    "hero.floatVideoSub": "Episodio interattivo · Shorts",
    "hero.floatDictTitle": "der Brief · <span class=\"muted-inline\">die Briefe</span>",
    "hero.floatDict": "Dizionario con un tocco",
    "hero.floatExamTitle": "Formato Goethe e ÖSD",
    "hero.floatExam": "Hören · Lesen (indipendente)",
    "store.soon": "In arrivo",
    "store.web": "Versione web",
    "demo.eyebrow": "ANTEPRIMA INTERATTIVA DELL'APP",
    "demo.title": "Scopri subito come funziona Lernfino",
    "demo.subtitle": "Cambia il livello QCER (A1–B2) nella frase della storia, tocca una parola qualsiasi per vedere la sua scheda grammaticale contestuale oppure ascolta l'audio in tedesco.",
    "demo.storyTag": "STORIA ED EPISODIO VIDEO",
    "demo.modeRead": "Lettura sincronizzata",
    "demo.modeListenFirst": "🎧 Modalità «Prima ascolta»",
    "demo.modeRoleplay": "🎭 Personaggio da recitare",
    "demo.listenBtn": "Ascolta la frase",
    "demo.tapHint": "Suggerimento: ogni parola della frase è cliccabile. Tocca una parola per vedere subito articolo, nota grammaticale e pronuncia tedesca.",
    "demo.dictHeader": "DIZIONARIO CONTESTUALE E GRAMMATICA",
    "demo.grammarTitle": "Nota di grammatica e contesto:",
    "demo.exampleTitle": "FRASE DI ESEMPIO",
    "demo.saveBtn": "Aggiungi al mio vocabolario (SRS)",
    "demo.savedBtn": "✓ Salvata nel vocabolario SRS",
    "demo.listenWord": "Ascolta",
    "features.eyebrow": "COSA C'È IN LERNFINO?",
    "features.title": "Un ecosistema completo per imparare il tedesco",
    "features.subtitle": "Storie di lettura graduate, lezioni video interattive, un dizionario contestuale e pratica nel formato d'esame Goethe/ÖSD riuniti in un'unica app.",
    "f1.badge": "BIBLIOTECA GRADUATA A1 · A2 · B1 · B2",
    "f1.title": "Storie e libri audio per livelli",
    "f1.desc": "Segui un percorso di apprendimento strutturato da A1 a B2 con storie e articoli narrati in tedesco.",
    "f1.b1": "Evidenziazione audio sincronizzata parola per parola e controllo della velocità di riproduzione",
    "f1.b2": "Modalità <strong>«Prima ascolta»</strong> per allenare l'orecchio prima di mostrare il testo",
    "f1.b3": "Modalità <strong>«Personaggio da recitare»</strong> per parlare a turno nei dialoghi delle storie",
    "f1.b4": "Traduzioni delle frasi e quiz di comprensione a fine capitolo",
    "f1.b5": "<strong>Parti da zero:</strong> un percorso di apprendimento passo dopo passo da A1 a B2 con brevi lezioni",
    "f2.badge": "LEZIONI VIDEO E SHORTS",
    "f2.title": "Video interattivo e Shorts",
    "f2.desc": "Guarda l'episodio interattivo <em>Brief im falschen Kasten</em> (Tim e Lea, A2) e le clip verticali Shorts, oppure passa alla modalità <strong>«Studia come lezione»</strong> con punti di verifica scena per scena.",
    "f2.b1": "Domande di comprensione interattive che si fermano automaticamente alla fine delle scene",
    "f2.b2": "Tocca qualsiasi parola della trascrizione del video per aprire la sua scheda del dizionario",
    "f2.b3": "Lezioni <strong>Shorts</strong> verticali con mini quiz veloci",
    "f2.b4": "<strong>La vita in Germania:</strong> situazioni quotidiane con dialoghi, esercizi e giochi di ruolo",
    "f3.badge": "DIZIONARIO INTELLIGENTE E SRS",
    "f3.title": "Quaderno di vocabolario contestuale",
    "f3.desc": "Articoli dei sostantivi (<em>der/die/das</em>), plurali e coniugazioni verbali a portata di mano. Ogni parola salvata conserva le frasi delle storie e dei video in cui l'hai incontrata.",
    "f3.statPill": "DIZIONARIO AUDIO",
    "f3.statHighlight": "L'archivio di vocabolario di Lernfino comprende audio delle parole, guide agli articoli, plurali ed esempi reali dalle storie da A1 a B2.",
    "f3.b1": "Algoritmo di ripetizione dilazionata (SRS) per un ripasso quotidiano strutturato",
    "f3.b2": "Consulta i contesti delle storie salvate direttamente sulla tua flashcard",
    "f3.b3": "Note di grammatica chiare, pensate per chi studia",
    "f3.b4": "<strong>Allenatori di grammatica:</strong> articoli, casi e preposizioni, costruzione di frasi e verbi",
    "f3.b5": "<strong>Interfaccia in 15 lingue:</strong> usa l'app nella tua lingua",
    "f4.badge": "PRATICA NEL FORMATO GOETHE E ÖSD",
    "f4.title": "Pratica nel formato d'esame Goethe/ÖSD",
    "f4.desc": "Esami di prova a tempo di Hören e Lesen nel formato Goethe/ÖSD da A1 a B2, serie di esercizi, compiti di scrittura e serie di produzione orale, più un feedback facoltativo dell'IA (richiesto il consenso esplicito di persone adulte, dai 18 anni).",
    "f4.b1": "<strong>Esami di prova di Hören e Lesen:</strong> prove a tempo di Hören e Lesen da A1 a B2, con navigazione per passaggi e salti al punto dell'audio che contiene la risposta",
    "f4.b2": "<strong>Compiti di Schreiben e Sprechen:</strong> compiti di scrittura di Schreiben e serie di produzione orale di Sprechen con testi modello e valutazione facoltativa con IA dai 18 anni (con consenso esplicito, nei limiti del piano)",
    "f4.b3": "<strong>Serie di esercizi d'esame:</strong> serie da A1 a B2 su Grammatik, Hören, Lesen e Wortschatz",
    "f4.b4": "<strong>Modalità esame e modalità studio:</strong> esercitati con i tempi del formato o studia liberamente con le tue impostazioni",
    "f4.b5": "<strong>8 esami di prova completi e serie nel formato telc:</strong> otto simulazioni complete nel formato Goethe/ÖSD e serie di esercizi indipendenti nel formato telc",
    "f4.disclaimer": "* Non è materiale d'esame ufficiale del Goethe-Institut, dell'ÖSD né di telc gGmbH. Pratica indipendente nel formato d'esame; non implica alcun risultato d'esame.",
    "how.eyebrow": "ROUTINE DI APPRENDIMENTO QUOTIDIANA",
    "how.title": "Una routine quotidiana serena con Fino",
    "how.s1Title": "Scegli il livello, leggi e ascolta",
    "how.s1Desc": "Riprendi la tua unità o la tua storia dalla schermata «Oggi». Segui l'audio tedesco chiaro parola per parola e tocca senza fatica le parole che non conosci.",
    "how.s2Title": "Guarda gli episodi e ripassa con l'SRS",
    "how.s2Desc": "Rispondi alle domande di verifica di scena nelle lezioni video e rinforza le parole salvate con le carte quotidiane di ripetizione dilazionata di Fino.",
    "how.s3Title": "Esercitati nel formato d'esame",
    "how.s3Desc": "Lavora sugli esami di prova di Hören e Lesen e sulle serie di esercizi da A1 a B2 nel formato Goethe/ÖSD (pratica indipendente, non materiale d'esame ufficiale).",
    "yt.brand": "LERNFINO SU YOUTUBE · @LernfinoDeutsch",
    "yt.title": "Impara il tedesco sul nostro canale YouTube",
    "yt.subtitle": "Guarda e ascolta video di pratica indipendenti nel formato Goethe/ÖSD, storie animate e brevi lezioni pratiche.",
    "yt.p1Title": "Pratica nel formato Goethe e ÖSD:",
    "yt.p1Desc": "Pratica video a tempo nel formato d'esame di Hören e Sprechen da A1 a B2, con conto alla rovescia e spiegazioni con indicazione dei minuti in cui si trova la risposta.",
    "yt.p2Title": "Storie animate in tedesco:",
    "yt.p2Desc": "Scene di vita quotidiana con Tim e Lea e altri personaggi, con narrazione chiara in tedesco e sottotitoli in più lingue:",
    "yt.p3Title": "Shorts e consigli quotidiani:",
    "yt.p3Desc": "Brevi clip su articoli (der/die/das), errori frequenti negli esami e frasi di uso quotidiano.",
    "yt.btn": "Visita il nostro canale YouTube",
    "yt.ctaNote": "Sottotitoli in più lingue · Pratica indipendente",
    "yt.disclaimer": "* Pratica indipendente nel formato d'esame; non è materiale ufficiale e non è affiliata né approvata dal Goethe-Institut, dall'ÖSD o da telc gGmbH.",
    "launch.eyebrow": "NOTIFICA DI LANCIO",
    "launch.title": "Scopri per primo quando arriva il lancio!",
    "launch.desc": "Lernfino riunisce storie audio per livelli, lezioni video interattive, un dizionario contestuale e pratica indipendente nel formato d'esame. Il piano gratuito ha limiti di utilizzo giornalieri che vengono rimossi con un abbonamento.",
    "launch.card1Tag": "A1 · A2 · B1 · B2",
    "launch.card1Title": "Storie e lettura per livelli",
    "launch.card1Desc": "Storie da A1 a B2 con una pronuncia tedesca chiara.",
    "launch.card2Tag": "Pratica interattiva",
    "launch.card2Title": "Episodio video e Shorts",
    "launch.card2Desc": "Episodio video interattivo con punti di verifica per scena e mini quiz negli Shorts.",
    "launch.card3Tag": "Formato d'esame · A1–C1",
    "launch.card3Title": "Pratica nel formato Goethe e ÖSD",
    "launch.card3Desc": "Esami di prova di Hören e Lesen, serie di esercizi da A1 a B2 e compiti di scrittura e produzione orale (indipendenti).",
    "launch.card4Tag": "Dizionario audio · A1–C1",
    "launch.card4Title": "Dizionario contestuale e SRS",
    "launch.card4Desc": "Audio delle parole, guida agli articoli e SRS.",
    "launch.vipNotice": "<strong>Sconto speciale di lancio:</strong> chi è in lista d'attesa riceverà uno sconto speciale di lancio sul primo abbonamento. La percentuale, la durata e le modalità di riscatto saranno annunciate su questa pagina e via e-mail prima del lancio. Il piano gratuito ha limiti di utilizzo giornalieri che vengono rimossi con un abbonamento.",
    "launch.formTitle": "Notifica di lancio",
    "launch.formSub": "Chi è in lista d'attesa riceverà uno sconto speciale di lancio sul primo abbonamento. La percentuale, la durata e le modalità di riscatto saranno annunciate su questa pagina e via e-mail prima del lancio. Niente spam; puoi annullare l'iscrizione in qualsiasi momento.",
    "launch.emailLabel": "Il tuo indirizzo e-mail",
    "launch.emailPlaceholder": "tu@esempio.com",
    "launch.consentHtml": "Accetto di ricevere da Lernfino e-mail con annunci sul lancio, aggiornamenti sul prodotto e sullo sconto di lancio. Posso annullare l'iscrizione in qualsiasi momento. Consulta la nostra <a href=\"{privacyUrl}\">Informativa sulla privacy</a>.",
    "launch.consentError": "Seleziona la casella del consenso per ricevere aggiornamenti sul lancio, sul prodotto e sullo sconto di lancio.",
    "launch.levelLabel": "Il tuo livello di tedesco obiettivo",
    "launch.optA1": "A1 — Principiante (Anfänger)",
    "launch.optA2": "A2 — Elementare (Grundlagen)",
    "launch.optB1": "B1 — Intermedio / Certificato (Mittelstufe)",
    "launch.optB2": "B2 — Intermedio avanzato (Gute Mittelstufe)",
    "launch.submitBtn": "Avvisami al lancio 🦊",
    "launch.pendingMsg": "Conferma della tua registrazione con il server in corso...",
    "launch.successMsg": "Confermato! Fino ha salvato il tuo indirizzo ({email}) nella lista d'attesa del lancio. Ti avviseremo quando l'app sarà disponibile.",
    "launch.duplicateMsg": "La tua richiesta per questo indirizzo è già registrata. Non verrà inviata alcuna notifica duplicata.",
    "launch.errorMsg": "Al momento non è stato possibile confermare la registrazione ({reason}). Il tuo indirizzo è stato conservato; riprova.",
    "launch.retryBtn": "Riprova",
    "launch.unsubscribeHtml": "Vuoi annullare l'iscrizione o eliminare la tua registrazione dalla lista d'attesa? <a href=\"mailto:support@lernfino.com?subject=Lernfino%20Waitlist%20Unsubscribe\">Annulla l'iscrizione / support@lernfino.com</a>",
    "footer.tagline": "Una pagina accogliente che si apre al tedesco. In arrivo su iOS e Android (web in arrivo).",
    "footer.rights": "Tutti i diritti riservati.",
    "footer.toolsLabel": "Strumenti di studio:",
    "footer.toolCalc": "Calcolatore di punteggio Goethe/ÖSD",
    "footer.toolCounter": "Contaparole per Schreiben",
    "footer.toolLevel": "Test di livello A1–B2",
    "footer.privacy": "Informativa sulla privacy",
    "footer.terms": "Termini di servizio",
    "footer.support": "Assistenza e FAQ",
    "footer.deleteAccount": "Elimina account",
    "footer.imprint": "Note legali",
    "footer.pricing": "Prezzi",
    "footer.refund": "Politica sui rimborsi",
    "footer.contact": "Contatti: support@lernfino.com",
    "footer.disclaimer": "Goethe-Zertifikat, ÖSD e telc sono marchi dei rispettivi titolari. Lernfino è una piattaforma di apprendimento indipendente e non è materiale ufficiale del Goethe-Institut, dell'ÖSD né di telc gGmbH."
  },
  pl: {
    "pageTitle": "Lernfino — Trochę niemieckiego na każdej stronie z Fino | Wkrótce",
    "nav.demo": "Demo na żywo",
    "nav.features": "Co jest w środku?",
    "nav.how": "Jak to działa",
    "nav.channel": "YouTube",
    "nav.launch": "Status premiery",
    "nav.tools": "Narzędzia do nauki",
    "nav.cta": "Powiadom mnie",
    "nav.compare": "Już w aplikacji",
    "compare.eyebrow": "JUŻ DZIŚ W APLIKACJI",
    "compare.title": "Co Lernfino oferuje już dziś",
    "compare.subtitle": "Wszystko, co tu widzisz, jest już częścią Lernfino: jednostki ścieżki nauki A1–C1, historie audio na poziomach, słownik kontekstowy i niezależne ćwiczenia w formacie Goethe/ÖSD.",
    "compare.c1Title": "Historie na poziomach (A1–C1)",
    "compare.c1Desc": "Wersje historii od A1 do B2 z podświetlaniem zsynchronizowanym ze słowami, tłumaczeniami zdań i quizami na rozumienie.",
    "compare.c2Title": "Każde zdanie i słowo z dźwiękiem",
    "compare.c2Desc": "Nagrania słów, narracje historii i ścieżki do słuchania z regulowaną prędkością odtwarzania i trybem „Najpierw słuchaj”.",
    "compare.c3Title": "Słownik kontekstowy i SRS",
    "compare.c3Desc": "Dotknij dowolnego słowa w historiach lub transkrypcjach wideo, aby zobaczyć rodzajniki (der/die/das), liczby mnogie i uwagi gramatyczne, a zapisane słowa powtarzaj metodą powtórek w odstępach.",
    "compare.c4Title": "Wideo interaktywne i jednostki ścieżki",
    "compare.c4Desc": "Uporządkowane jednostki od A1 do B2, wideo interaktywne z punktami kontrolnymi w scenach, lekcje Shorts oraz narzędzia do rodzajników, liczebników i błędów.",
    "compare.c5Title": "Ćwiczenia w formacie Goethe i ÖSD",
    "compare.c5Desc": "Egzaminy próbne z Hören i Lesen na czas, zestawy ćwiczeń, zadania Schreiben i zestawy Sprechen. Niezależny format ćwiczeń; to nie jest oficjalny materiał Goethe-Institut ani ÖSD.",
    "compare.c6Title": "Zacznij za darmo · Plany płatne przez sklepy",
    "compare.c6Desc": "Zacznij za darmo od historii A1 i przykładowych rozdziałów A2–B2; plan bezpłatny ma dzienne limity użycia, które znikają po wykupieniu subskrypcji.",
    "hero.badge": "WKRÓTCE · iOS i Android (wersja webowa wkrótce)",
    "hero.title": "Trochę <span class=\"highlight-gold\">niemieckiego</span> na każdej stronie z Fino. Małe kroki, wielkie historie.",
    "hero.subtitle": "Ucz się niemieckiego dzięki historiom audio na poziomach (A1–C1), interaktywnemu odcinkowi wideo, słownikowi kontekstowemu jednym dotknięciem oraz niezależnym egzaminom próbnym i zestawom ćwiczeń w formacie Goethe/ÖSD. Zacznij za darmo; plan bezpłatny ma dzienne limity użycia, które znikają po wykupieniu subskrypcji.",
    "hero.ctaPrimary": "Powiadom mnie o premierze",
    "hero.ctaSecondary": "Wypróbuj demo interaktywne",
    "hero.stat1Num": "A1–C1",
    "hero.stat1Label": "Słownik z dźwiękiem",
    "hero.stat1Sub": "Słownik kontekstowy z nagraniami słów",
    "hero.stat2Num": "A1–C1",
    "hero.stat2Label": "Setki modułów w oficjalnych formatach egzaminów",
    "hero.stat2Sub": "Niezależne przygotowanie do egzaminów Goethe, telc, ÖSD, DTZ, telc C1 Hochschule i TestDaF",
    "hero.stat3Num": "Format",
    "hero.stat3Label": "Format Goethe i ÖSD",
    "hero.stat3Sub": "Egzaminy próbne z Hören i Lesen (niezależne)",
    "hero.floatLevels": "Historie na poziomach",
    "hero.floatVideoTitle": "Wideo interaktywne",
    "hero.floatVideoSub": "Odcinek interaktywny · Shorts",
    "hero.floatDictTitle": "der Brief · <span class=\"muted-inline\">die Briefe</span>",
    "hero.floatDict": "Słownik jednym dotknięciem",
    "hero.floatExamTitle": "Format Goethe i ÖSD",
    "hero.floatExam": "Hören · Lesen (niezależne)",
    "store.soon": "Wkrótce",
    "store.web": "Wersja webowa",
    "demo.eyebrow": "INTERAKTYWNY PODGLĄD APLIKACJI",
    "demo.title": "Zobacz od razu, jak działa Lernfino",
    "demo.subtitle": "Zmień poziom CEFR (A1–B2) w zdaniu z historii, dotknij dowolnego słowa, aby zobaczyć jego kontekstową kartę gramatyczną, albo posłuchaj nagrania po niemiecku.",
    "demo.storyTag": "HISTORIA I ODCINEK WIDEO",
    "demo.modeRead": "Czytanie zsynchronizowane",
    "demo.modeListenFirst": "🎧 Tryb „Najpierw słuchaj”",
    "demo.modeRoleplay": "🎭 Postać do odegrania",
    "demo.listenBtn": "Posłuchaj zdania",
    "demo.tapHint": "Wskazówka: każde słowo w zdaniu można kliknąć. Dotknij słowa, aby od razu zobaczyć jego rodzajnik, uwagę gramatyczną i niemiecką wymowę.",
    "demo.dictHeader": "SŁOWNIK KONTEKSTOWY I GRAMATYKA",
    "demo.grammarTitle": "Uwaga gramatyczna i kontekst:",
    "demo.exampleTitle": "PRZYKŁADOWE ZDANIE",
    "demo.saveBtn": "Dodaj do mojego słownictwa (SRS)",
    "demo.savedBtn": "✓ Zapisano w słownictwie SRS",
    "demo.listenWord": "Posłuchaj",
    "features.eyebrow": "CO JEST W LERNFINO?",
    "features.title": "Kompletny ekosystem do nauki niemieckiego",
    "features.subtitle": "Stopniowane historie do czytania, interaktywne lekcje wideo, słownik kontekstowy i ćwiczenia w formacie egzaminów Goethe/ÖSD w jednej aplikacji.",
    "f1.badge": "BIBLIOTEKA STOPNIOWANA A1 · A2 · B1 · B2",
    "f1.title": "Historie i książki audio na poziomach",
    "f1.desc": "Ucz się według uporządkowanej ścieżki od A1 do B2, korzystając z opowiadań i artykułów z nagraniami po niemiecku.",
    "f1.b1": "Podświetlanie audio zsynchronizowane ze słowami i regulacja prędkości odtwarzania",
    "f1.b2": "Tryb <strong>„Najpierw słuchaj”</strong>, by wytrenować ucho, zanim pokażesz tekst",
    "f1.b3": "Tryb <strong>„Postać do odegrania”</strong>, by mówić na zmianę w dialogach z historii",
    "f1.b4": "Tłumaczenia zdań i quizy na rozumienie na końcu rozdziału",
    "f1.b5": "<strong>Zacznij od zera:</strong> ścieżka nauki krok po kroku od A1 do B2 z krótkimi lekcjami",
    "f2.badge": "LEKCJE WIDEO I SHORTS",
    "f2.title": "Wideo interaktywne i Shorts",
    "f2.desc": "Oglądaj interaktywny odcinek <em>Brief im falschen Kasten</em> (Tim i Lea, A2) oraz pionowe klipy Shorts albo przełącz się na tryb <strong>„Ucz się jak na lekcji”</strong> z punktami kontrolnymi scena po scenie.",
    "f2.b1": "Interaktywne pytania na rozumienie, które automatycznie zatrzymują się na końcu scen",
    "f2.b2": "Dotknij dowolnego słowa w transkrypcji wideo, aby otworzyć jego kartę słownika",
    "f2.b3": "Pionowe lekcje <strong>Shorts</strong> z szybkimi miniquizami",
    "f2.b4": "<strong>Życie w Niemczech:</strong> codzienne sytuacje z dialogami, ćwiczeniami i odgrywaniem ról",
    "f3.badge": "INTELIGENTNY SŁOWNIK I SRS",
    "f3.title": "Kontekstowy zeszyt słownictwa",
    "f3.desc": "Rodzajniki rzeczowników (<em>der/die/das</em>), liczby mnogie i odmiany czasowników pod ręką. Każde zapisane słowo zachowuje zdania z historii i filmów, w których je spotkano.",
    "f3.statPill": "SŁOWNIK Z DŹWIĘKIEM",
    "f3.statHighlight": "Zasoby słownictwa Lernfino obejmują nagrania słów, przewodniki po rodzajnikach, liczby mnogie i prawdziwe przykłady z historii od A1 do B2.",
    "f3.b1": "Algorytm powtórek w odstępach (SRS) do uporządkowanej codziennej powtórki",
    "f3.b2": "Zobacz zapisane konteksty z historii bezpośrednio na swojej fiszce",
    "f3.b3": "Jasne notatki gramatyczne przyjazne osobom uczącym się",
    "f3.b4": "<strong>Trenerzy gramatyki:</strong> rodzajniki, przypadki i przyimki, budowanie zdań oraz czasowniki",
    "f3.b5": "<strong>Interfejs w 15 językach:</strong> korzystaj z aplikacji w swoim języku",
    "f4.badge": "ĆWICZENIA W FORMACIE GOETHE I ÖSD",
    "f4.title": "Ćwiczenia w formacie egzaminów Goethe/ÖSD",
    "f4.desc": "Egzaminy próbne z Hören i Lesen na czas w formacie Goethe/ÖSD od A1 do B2, zestawy ćwiczeń, zadania pisemne i zestawy do mówienia oraz opcjonalna informacja zwrotna od AI (wymagana wyraźna zgoda osoby dorosłej, od 18 lat).",
    "f4.b1": "<strong>Egzaminy próbne z Hören i Lesen:</strong> egzaminy z Hören i Lesen na czas od A1 do B2, z nawigacją krok po kroku i skokami do fragmentu nagrania z odpowiedzią",
    "f4.b2": "<strong>Zadania Schreiben i Sprechen:</strong> zadania pisemne Schreiben i zestawy do mówienia Sprechen z tekstami wzorcowymi oraz opcjonalną oceną AI dla osób od 18 lat (za wyraźną zgodą, w ramach limitów planu)",
    "f4.b3": "<strong>Zestawy ćwiczeń egzaminacyjnych:</strong> zestawy od A1 do B2 obejmujące Grammatik, Hören, Lesen i Wortschatz",
    "f4.b4": "<strong>Tryb egzaminu i tryb nauki:</strong> ćwicz z czasomierzami formatu albo ucz się swobodnie według własnych ustawień",
    "f4.b5": "<strong>8 pełnych egzaminów próbnych i zestawy w formacie telc:</strong> osiem kompletnych egzaminów próbnych w formacie Goethe/ÖSD oraz niezależne zestawy ćwiczeń w formacie telc",
    "f4.disclaimer": "* To nie jest oficjalny materiał egzaminacyjny Goethe-Institut, ÖSD ani telc gGmbH. Niezależne ćwiczenia w formacie egzaminu; nie wskazują na żaden wynik egzaminu.",
    "how.eyebrow": "CODZIENNY PRZEBIEG NAUKI",
    "how.title": "Spokojna codzienna rutyna z Fino",
    "how.s1Title": "Wybierz poziom, czytaj i słuchaj",
    "how.s1Desc": "Wróć do swojej jednostki lub historii z panelu „Dziś”. Śledź wyraźne niemieckie nagranie słowo po słowie i bez wysiłku dotykaj nieznanych słów.",
    "how.s2Title": "Oglądaj odcinki i powtarzaj z SRS",
    "how.s2Desc": "Odpowiadaj na pytania kontrolne do scen w lekcjach wideo i utrwalaj zapisane słowa dzięki codziennym fiszkom powtórek w odstępach od Fino.",
    "how.s3Title": "Ćwicz w formacie egzaminu",
    "how.s3Desc": "Przerabiaj egzaminy próbne z Hören i Lesen oraz zestawy ćwiczeń od A1 do B2 w formacie Goethe/ÖSD (niezależne ćwiczenia, nie oficjalny materiał egzaminacyjny).",
    "yt.brand": "LERNFINO NA YOUTUBE · @LernfinoDeutsch",
    "yt.title": "Ucz się niemieckiego na naszym kanale YouTube",
    "yt.subtitle": "Oglądaj i słuchaj niezależnych filmów do ćwiczeń w formacie Goethe/ÖSD, animowanych historii i krótkich lekcji praktycznych.",
    "yt.p1Title": "Ćwiczenia w formacie Goethe i ÖSD:",
    "yt.p1Desc": "Ćwiczenia wideo na czas w formacie egzaminu z Hören i Sprechen od A1 do B2, z odliczaniem i omówieniami ze znacznikami czasu pokazującymi, gdzie jest odpowiedź.",
    "yt.p2Title": "Animowane historie po niemiecku:",
    "yt.p2Desc": "Codzienne sceny z Timem i Leą oraz innymi postaciami, z wyraźną niemiecką narracją i napisami w wielu językach:",
    "yt.p3Title": "Shorts i codzienne wskazówki:",
    "yt.p3Desc": "Krótkie klipy o rodzajnikach (der/die/das), typowych pułapkach egzaminacyjnych i zwrotach z życia codziennego.",
    "yt.btn": "Odwiedź nasz kanał YouTube",
    "yt.ctaNote": "Napisy w wielu językach · Niezależne ćwiczenia",
    "yt.disclaimer": "* Niezależne ćwiczenia w formacie egzaminu; to nie jest oficjalny materiał i nie jest powiązane ani zatwierdzone przez Goethe-Institut, ÖSD ani telc gGmbH.",
    "launch.eyebrow": "POWIADOMIENIE O PREMIERZE",
    "launch.title": "Dowiedz się o premierze jako pierwszy!",
    "launch.desc": "Lernfino łączy historie audio na poziomach, interaktywne lekcje wideo, słownik kontekstowy i niezależne ćwiczenia w formacie egzaminu. Plan bezpłatny ma dzienne limity użycia, które znikają po wykupieniu subskrypcji.",
    "launch.card1Tag": "A1 · A2 · B1 · B2",
    "launch.card1Title": "Historie i czytanie na poziomach",
    "launch.card1Desc": "Historie od A1 do B2 z wyraźną niemiecką wymową.",
    "launch.card2Tag": "Interaktywna praktyka",
    "launch.card2Title": "Odcinek wideo i Shorts",
    "launch.card2Desc": "Interaktywny odcinek wideo z punktami kontrolnymi w scenach oraz miniquizami w Shorts.",
    "launch.card3Tag": "Format egzaminu · A1–C1",
    "launch.card3Title": "Ćwiczenia w formacie Goethe i ÖSD",
    "launch.card3Desc": "Egzaminy próbne z Hören i Lesen, zestawy ćwiczeń od A1 do B2 oraz zadania pisemne i do mówienia (niezależne).",
    "launch.card4Tag": "Słownik z dźwiękiem · A1–C1",
    "launch.card4Title": "Słownik kontekstowy i SRS",
    "launch.card4Desc": "Nagrania słów, przewodnik po rodzajnikach i SRS.",
    "launch.vipNotice": "<strong>Specjalny rabat premierowy:</strong> osoby z listy oczekujących otrzymają specjalny rabat premierowy na pierwszą subskrypcję. Wysokość rabatu, czas jego trwania i sposób skorzystania zostaną ogłoszone na tej stronie oraz e-mailem przed premierą. Plan bezpłatny ma dzienne limity użycia, które znikają po wykupieniu subskrypcji.",
    "launch.formTitle": "Powiadomienie o premierze",
    "launch.formSub": "Osoby z listy oczekujących otrzymają specjalny rabat premierowy na pierwszą subskrypcję. Wysokość rabatu, czas jego trwania i sposób skorzystania zostaną ogłoszone na tej stronie oraz e-mailem przed premierą. Bez spamu; wypisać się można w dowolnym momencie.",
    "launch.emailLabel": "Twój adres e-mail",
    "launch.emailPlaceholder": "ty@example.com",
    "launch.consentHtml": "Wyrażam zgodę na otrzymywanie od Lernfino e-maili z informacjami o premierze, nowościach w produkcie i rabacie premierowym. Mogę się wypisać w dowolnym momencie. Zobacz naszą <a href=\"{privacyUrl}\">Politykę prywatności</a>.",
    "launch.consentError": "Zaznacz pole zgody, aby otrzymywać informacje o premierze, produkcie i rabacie premierowym.",
    "launch.levelLabel": "Twój docelowy poziom niemieckiego",
    "launch.optA1": "A1 — Początkujący (Anfänger)",
    "launch.optA2": "A2 — Podstawowy (Grundlagen)",
    "launch.optB1": "B1 — Średniozaawansowany / Certyfikat (Mittelstufe)",
    "launch.optB2": "B2 — Wyższy średnio zaawansowany (Gute Mittelstufe)",
    "launch.submitBtn": "Powiadom mnie o premierze 🦊",
    "launch.pendingMsg": "Potwierdzanie rejestracji na serwerze...",
    "launch.successMsg": "Potwierdzone! Fino zapisał Twój adres e-mail ({email}) na liście oczekujących na premierę. Powiadomimy Cię, gdy aplikacja wystartuje.",
    "launch.duplicateMsg": "Zgłoszenie dla tego adresu jest już zapisane. Nie zostanie wysłane duplikujące się powiadomienie.",
    "launch.errorMsg": "Nie udało się teraz potwierdzić rejestracji ({reason}). Twój adres e-mail został zachowany — spróbuj ponownie.",
    "launch.retryBtn": "Spróbuj ponownie",
    "launch.unsubscribeHtml": "Chcesz się wypisać lub usunąć wpis z listy oczekujących? <a href=\"mailto:support@lernfino.com?subject=Lernfino%20Waitlist%20Unsubscribe\">Wypisz się / support@lernfino.com</a>",
    "footer.tagline": "Ciepła strona otwierająca drzwi do niemieckiego. Wkrótce na iOS i Androidzie (wersja webowa wkrótce).",
    "footer.rights": "Wszelkie prawa zastrzeżone.",
    "footer.toolsLabel": "Narzędzia do nauki:",
    "footer.toolCalc": "Kalkulator punktów Goethe/ÖSD",
    "footer.toolCounter": "Licznik słów do Schreiben",
    "footer.toolLevel": "Test poziomu A1–B2",
    "footer.privacy": "Polityka prywatności",
    "footer.terms": "Regulamin",
    "footer.support": "Pomoc i FAQ",
    "footer.deleteAccount": "Usuń konto",
    "footer.imprint": "Nota prawna",
    "footer.pricing": "Cennik",
    "footer.refund": "Polityka zwrotów",
    "footer.contact": "Kontakt: support@lernfino.com",
    "footer.disclaimer": "Goethe-Zertifikat, ÖSD i telc są znakami towarowymi ich właścicieli. Lernfino to niezależna platforma edukacyjna i nie jest oficjalnym materiałem Goethe-Institut, ÖSD ani telc gGmbH."
  },
  ar: {
    "pageTitle": "Lernfino — قليل من الألمانية في كل صفحة مع فينو | قريبًا",
    "nav.demo": "عرض مباشر",
    "nav.features": "ما الذي في الداخل؟",
    "nav.how": "كيف يعمل",
    "nav.channel": "YouTube",
    "nav.launch": "حالة الإطلاق",
    "nav.tools": "أدوات الدراسة",
    "nav.cta": "أخبرونا بالإطلاق",
    "nav.compare": "متاح الآن في التطبيق",
    "compare.eyebrow": "متاح اليوم في التطبيق",
    "compare.title": "ما يقدّمه Lernfino اليوم",
    "compare.subtitle": "كل ما يلي موجود فعلًا في Lernfino اليوم: وحدات مسار التعلّم من A1 إلى B2، وقصص صوتية حسب المستوى، وقاموس سياقي، وتدريب مستقل بصيغة Goethe/ÖSD.",
    "compare.c1Title": "قصص حسب المستوى (A1–C1)",
    "compare.c1Desc": "نسخ من القصص من A1 إلى B2 مع تظليل متزامن كلمةً بكلمة، وترجمات للجمل، واختبارات قصيرة لفهم المقروء.",
    "compare.c2Title": "كل جملة وكل كلمة بالصوت",
    "compare.c2Desc": "تسجيلات صوتية للكلمات، وسرد صوتي للقصص، ومقاطع استماع مع سرعة تشغيل قابلة للضبط ووضع «استمع أولًا».",
    "compare.c3Title": "قاموس سياقي وSRS",
    "compare.c3Desc": "المس أي كلمة في القصص أو في نصوص الفيديو لتعرض أداة التعريف (<bdi dir=\"ltr\">der/die/das</bdi>) والجمع والملاحظات النحوية، وراجع الكلمات المحفوظة بالتكرار المتباعد.",
    "compare.c4Title": "فيديو تفاعلي ووحدات المسار",
    "compare.c4Desc": "وحدات منظّمة من A1 إلى B2، وفيديو تفاعلي بنقاط تحقق عند كل مشهد، ودروس Shorts، إضافةً إلى أدوات لأدوات التعريف والأعداد والأخطاء.",
    "compare.c5Title": "تدريب بصيغة Goethe وÖSD",
    "compare.c5Desc": "اختبارات تجريبية موقوتة في <bdi dir=\"ltr\">Hören</bdi> و<bdi dir=\"ltr\">Lesen</bdi>، ومجموعات تمارين، ومهام <bdi dir=\"ltr\">Schreiben</bdi>، ومجموعات <bdi dir=\"ltr\">Sprechen</bdi>. صيغة تدريب مستقلة؛ وليست مادة رسمية من Goethe-Institut أو ÖSD.",
    "compare.c6Title": "ابدأ مجانًا · خطط مدفوعة عبر المتاجر",
    "compare.c6Desc": "ابدأ مجانًا مع قصص A1 وفصول تجريبية من A2–B2؛ وللخطة المجانية حدود استخدام يومية تُرفع عند الاشتراك.",
    "hero.badge": "قريبًا · iOS وAndroid (نسخة الويب قريبًا)",
    "hero.title": "قليل من <span class=\"highlight-gold\">الألمانية</span> في كل صفحة مع فينو. خطوات صغيرة، قصص كبيرة.",
    "hero.subtitle": "تعلّم الألمانية بقصص صوتية حسب المستوى (A1–C1)، وحلقة فيديو تفاعلية، وقاموس سياقي بلمسة واحدة، واختبارات تجريبية ومجموعات تمارين مستقلة بصيغة Goethe/ÖSD. ابدأ مجانًا؛ وللخطة المجانية حدود استخدام يومية تُرفع عند الاشتراك.",
    "hero.ctaPrimary": "أخبرونا عند الإطلاق",
    "hero.ctaSecondary": "جرّب العرض التفاعلي",
    "hero.stat1Num": "A1–C1",
    "hero.stat1Label": "قاموس صوتي",
    "hero.stat1Sub": "قاموس سياقي مع تسجيل صوتي للكلمات",
    "hero.stat2Num": "A1–C1",
    "hero.stat2Label": "مئات الوحدات بصيغ الامتحانات الرسمية",
    "hero.stat2Sub": "تحضير مستقل لامتحانات <bdi dir=\"ltr\">Goethe</bdi> و<bdi dir=\"ltr\">telc</bdi> و<bdi dir=\"ltr\">ÖSD</bdi> و<bdi dir=\"ltr\">DTZ</bdi> و<bdi dir=\"ltr\">telc C1 Hochschule</bdi> و<bdi dir=\"ltr\">TestDaF</bdi>",
    "hero.stat3Num": "الصيغة",
    "hero.stat3Label": "صيغة Goethe وÖSD",
    "hero.stat3Sub": "اختبارات تجريبية في <bdi dir=\"ltr\">Hören</bdi> و<bdi dir=\"ltr\">Lesen</bdi> (مستقلة)",
    "hero.floatLevels": "قصص حسب المستوى",
    "hero.floatVideoTitle": "فيديو تفاعلي",
    "hero.floatVideoSub": "حلقة تفاعلية · Shorts",
    "hero.floatDictTitle": "<bdi dir=\"ltr\">der Brief · <span class=\"muted-inline\">die Briefe</span></bdi>",
    "hero.floatDict": "قاموس بلمسة واحدة",
    "hero.floatExamTitle": "صيغة Goethe وÖSD",
    "hero.floatExam": "<bdi dir=\"ltr\">Hören · Lesen</bdi> (مستقلة)",
    "store.soon": "قريبًا",
    "store.web": "نسخة الويب",
    "demo.eyebrow": "معاينة تفاعلية للتطبيق",
    "demo.title": "اطّلع الآن على طريقة عمل Lernfino",
    "demo.subtitle": "غيّر مستوى الإطار الأوروبي (A1–B2) في جملة القصة، والمس أي كلمة لعرض بطاقتها النحوية السياقية، أو استمع إلى التسجيل الصوتي بالألمانية.",
    "demo.storyTag": "قصة وحلقة فيديو",
    "demo.modeRead": "قراءة متزامنة",
    "demo.modeListenFirst": "🎧 وضع «استمع أولًا»",
    "demo.modeRoleplay": "🎭 شخصية لتمثيل الدور",
    "demo.listenBtn": "الاستماع إلى الجملة",
    "demo.tapHint": "نصيحة: كل كلمة في الجملة قابلة للّمس. المس أي كلمة لتظهر فورًا أداة التعريف والملاحظة النحوية والنطق الألماني.",
    "demo.dictHeader": "قاموس سياقي ونحو",
    "demo.grammarTitle": "ملاحظة نحوية وسياقية:",
    "demo.exampleTitle": "جملة مثال",
    "demo.saveBtn": "إضافة إلى مفرداتي (SRS)",
    "demo.savedBtn": "✓ تم الحفظ في مفردات SRS",
    "demo.listenWord": "استماع",
    "features.eyebrow": "ما الذي في Lernfino؟",
    "features.title": "منظومة متكاملة لتعلّم الألمانية",
    "features.subtitle": "قصص قراءة متدرجة، ودروس فيديو تفاعلية، وقاموس سياقي، وتدريب بصيغة امتحانات Goethe/ÖSD في تطبيق واحد.",
    "f1.badge": "مكتبة متدرجة A1 · A2 · B1 · B2",
    "f1.title": "قصص وكتب صوتية حسب المستوى",
    "f1.desc": "اتبعوا مسارًا تعليميًا منظّمًا من <bdi dir=\"ltr\">A1</bdi> إلى <bdi dir=\"ltr\">B2</bdi> مع قصص ومقالات تُقرأ بالألمانية.",
    "f1.b1": "تظليل صوتي متزامن كلمةً بكلمة مع التحكم في سرعة التشغيل",
    "f1.b2": "وضع <strong>«استمع أولًا»</strong> لتدريب الأذن قبل إظهار النص",
    "f1.b3": "وضع <strong>«شخصية لتمثيل الدور»</strong> للتناوب على الكلام في حوارات القصص",
    "f1.b4": "ترجمات للجمل واختبارات قصيرة لفهم المقروء في نهاية كل فصل",
    "f1.b5": "<strong>البدء من الصفر:</strong> مسار تعلّم خطوة بخطوة من A1 إلى B2 بدروس قصيرة",
    "f2.badge": "دروس فيديو وShorts",
    "f2.title": "فيديو تفاعلي وShorts",
    "f2.desc": "شاهدوا الحلقة التفاعلية <em><bdi dir=\"ltr\">Brief im falschen Kasten</bdi></em> (تيم وليا، A2) ومقاطع Shorts العمودية، أو انتقلوا إلى وضع <strong>«الدراسة كدرس»</strong> مع نقاط تحقق مشهدًا بمشهد.",
    "f2.b1": "أسئلة فهم تفاعلية تتوقف تلقائيًا عند نهاية المشاهد",
    "f2.b2": "المس أي كلمة في نص الفيديو لفتح بطاقتها في القاموس",
    "f2.b3": "دروس <strong>Shorts</strong> عمودية مع اختبارات قصيرة سريعة",
    "f2.b4": "<strong>الحياة في ألمانيا:</strong> مواقف يومية مع حوارات وتمارين وتمثيل أدوار",
    "f3.badge": "قاموس ذكي وSRS",
    "f3.title": "دفتر مفردات سياقي",
    "f3.desc": "أدوات تعريف الأسماء (<em><bdi dir=\"ltr\">der/die/das</bdi></em>) والجموع وتصريفات الأفعال في متناول اليد. تحتفظ كل كلمة محفوظة بجمل القصص والفيديو التي صادفتها فيها.",
    "f3.statPill": "قاموس صوتي",
    "f3.statHighlight": "يضم أرشيف مفردات Lernfino تسجيلات صوتية للكلمات وأدلة أدوات التعريف والجموع وأمثلة حقيقية من القصص من A1 إلى B2.",
    "f3.b1": "خوارزمية التكرار المتباعد (SRS) لمراجعة يومية منظّمة",
    "f3.b2": "عرض سياقات القصص المحفوظة مباشرةً على بطاقة المراجعة",
    "f3.b3": "ملاحظات نحوية واضحة ومناسبة للمتعلّمين",
    "f3.b4": "<strong>مدرّبات النحو:</strong> أدوات التعريف، والحالات وحروف الجر، وبناء الجمل، والأفعال",
    "f3.b5": "<strong>واجهة بـ 15 لغة:</strong> استخدام التطبيق بلغتك الخاصة",
    "f4.badge": "تدريب بصيغة GOETHE وÖSD",
    "f4.title": "تدريب بصيغة امتحانات Goethe/ÖSD",
    "f4.desc": "اختبارات تجريبية موقوتة في <bdi dir=\"ltr\">Hören</bdi> و<bdi dir=\"ltr\">Lesen</bdi> بصيغة Goethe/ÖSD من A1 إلى B2، ومجموعات تمارين، ومهام كتابة، ومجموعات تحدّث، مع ملاحظات اختيارية من الذكاء الاصطناعي (تُشترط موافقة صريحة من البالغين بعمر 18 عامًا فأكثر).",
    "f4.b1": "<strong>اختبارات <bdi dir=\"ltr\">Hören</bdi> و<bdi dir=\"ltr\">Lesen</bdi> التجريبية:</strong> اختبارات موقوتة في <bdi dir=\"ltr\">Hören</bdi> و<bdi dir=\"ltr\">Lesen</bdi> من A1 إلى B2 مع تنقّل بين الخطوات وقفزات إلى موضع الإجابة في التسجيل الصوتي",
    "f4.b2": "<strong>مهام <bdi dir=\"ltr\">Schreiben</bdi> و<bdi dir=\"ltr\">Sprechen</bdi>:</strong> مهام كتابة <bdi dir=\"ltr\">Schreiben</bdi> ومجموعات تحدّث <bdi dir=\"ltr\">Sprechen</bdi> مع نصوص نموذجية وتقييم اختياري بالذكاء الاصطناعي لمن بلغ 18 عامًا فأكثر (بموافقة صريحة وضمن حدود الخطة)",
    "f4.b3": "<strong>مجموعات تمارين الامتحان:</strong> مجموعات من A1 إلى B2 تغطي <bdi dir=\"ltr\">Grammatik</bdi> و<bdi dir=\"ltr\">Hören</bdi> و<bdi dir=\"ltr\">Lesen</bdi> و<bdi dir=\"ltr\">Wortschatz</bdi>",
    "f4.b4": "<strong>وضع الامتحان ووضع الدراسة:</strong> تدرّب بمؤقتات الصيغة أو ادرس بحرية وفق إعداداتك",
    "f4.b5": "<strong>8 اختبارات تجريبية كاملة ومجموعات بصيغة telc:</strong> ثمانية اختبارات تجريبية كاملة بصيغة Goethe/ÖSD إضافةً إلى مجموعات تمارين مستقلة بصيغة telc",
    "f4.disclaimer": "* ليست مادة امتحان رسمية من Goethe-Institut أو ÖSD أو telc gGmbH. تدريب مستقل بصيغة الامتحان؛ ولا يعني ضمان أي نتيجة في الامتحان.",
    "how.eyebrow": "مسار التعلّم اليومي",
    "how.title": "روتين يومي هادئ مع فينو",
    "how.s1Title": "اختيار المستوى والقراءة والاستماع",
    "how.s1Desc": "متابعة الوحدة أو القصة من لوحة «اليوم». تابعوا الصوت الألماني الواضح كلمةً بكلمة، والمسوا الكلمات غير المألوفة بسهولة.",
    "how.s2Title": "مشاهدة الحلقات ومراجعة SRS",
    "how.s2Desc": "الإجابة عن أسئلة التحقق في دروس الفيديو وتثبيت الكلمات المحفوظة ببطاقات فينو اليومية للتكرار المتباعد.",
    "how.s3Title": "التدريب بصيغة الامتحان",
    "how.s3Desc": "العمل على الاختبارات التجريبية في <bdi dir=\"ltr\">Hören</bdi> و<bdi dir=\"ltr\">Lesen</bdi> ومجموعات التمارين من A1 إلى B2 بصيغة Goethe/ÖSD (تدريب مستقل، وليس مادة امتحان رسمية).",
    "yt.brand": "LERNFINO على YOUTUBE · @LernfinoDeutsch",
    "yt.title": "تعلّموا الألمانية على قناتنا في YouTube",
    "yt.subtitle": "شاهدوا واستمعوا إلى فيديوهات تدريب مستقلة بصيغة Goethe/ÖSD، وقصص متحركة، ودروس عملية قصيرة.",
    "yt.p1Title": "تدريب بصيغة Goethe وÖSD:",
    "yt.p1Desc": "تدريب بالفيديو موقوت بصيغة امتحانَي <bdi dir=\"ltr\">Hören</bdi> و<bdi dir=\"ltr\">Sprechen</bdi> من A1 إلى B2 مع عدّ تنازلي وشروح بعلامات زمنية توضّح موضع الإجابة.",
    "yt.p2Title": "قصص ألمانية متحركة:",
    "yt.p2Desc": "مشاهد يومية مع تيم وليا وشخصيات أخرى، بسرد ألماني واضح وترجمات بعدة لغات:",
    "yt.p3Title": "Shorts ونصائح يومية:",
    "yt.p3Desc": "مقاطع قصيرة عن أدوات التعريف (<bdi dir=\"ltr\">der/die/das</bdi>) وأخطاء الامتحانات الشائعة وعبارات الحياة اليومية.",
    "yt.btn": "زيارة قناتنا في YouTube",
    "yt.ctaNote": "ترجمات بعدة لغات · تدريب مستقل",
    "yt.disclaimer": "* تدريب مستقل بصيغة الامتحان؛ وليس مادة رسمية ولا ينتمي إلى Goethe-Institut أو ÖSD أو telc gGmbH ولا يحظى بتأييدها.",
    "launch.eyebrow": "إشعار الإطلاق",
    "launch.title": "لتكن أول من يعلم بالإطلاق!",
    "launch.desc": "يجمع Lernfino قصصًا صوتية حسب المستوى، ودروس فيديو تفاعلية، وقاموسًا سياقيًا، وتدريبًا مستقلًا بصيغة الامتحان. وللخطة المجانية حدود استخدام يومية تُرفع عند الاشتراك.",
    "launch.card1Tag": "A1 · A2 · B1 · B2",
    "launch.card1Title": "قصص وقراءة حسب المستوى",
    "launch.card1Desc": "قصص من A1 إلى B2 بنطق ألماني واضح.",
    "launch.card2Tag": "ممارسة تفاعلية",
    "launch.card2Title": "حلقة فيديو وShorts",
    "launch.card2Desc": "حلقة فيديو تفاعلية بنقاط تحقق عند كل مشهد واختبارات قصيرة في Shorts.",
    "launch.card3Tag": "صيغة الامتحان · A1–C1",
    "launch.card3Title": "تدريب بصيغة Goethe وÖSD",
    "launch.card3Desc": "اختبارات تجريبية في <bdi dir=\"ltr\">Hören</bdi> و<bdi dir=\"ltr\">Lesen</bdi>، ومجموعات تمارين من A1 إلى B2، ومهام كتابة وتحدّث (مستقلة).",
    "launch.card4Tag": "قاموس صوتي · A1–C1",
    "launch.card4Title": "قاموس سياقي وSRS",
    "launch.card4Desc": "تسجيلات صوتية للكلمات ودليل أدوات التعريف وSRS.",
    "launch.vipNotice": "<strong>خصم إطلاق خاص:</strong> يحصل المسجَّلون في قائمة الانتظار على خصم إطلاق خاص على اشتراكهم الأول. سيُعلن عن نسبة الخصم ومدته وطريقة الاستفادة منه في هذه الصفحة وبالبريد الإلكتروني قبل الإطلاق. وللخطة المجانية حدود استخدام يومية تُرفع عند الاشتراك.",
    "launch.formTitle": "إشعار الإطلاق",
    "launch.formSub": "يحصل المسجَّلون في قائمة الانتظار على خصم إطلاق خاص على اشتراكهم الأول. سيُعلن عن نسبة الخصم ومدته وطريقة الاستفادة منه في هذه الصفحة وبالبريد الإلكتروني قبل الإطلاق. بلا رسائل مزعجة؛ ويمكن إلغاء الاشتراك في أي وقت.",
    "launch.emailLabel": "عنوان بريدك الإلكتروني",
    "launch.emailPlaceholder": "you@example.com",
    "launch.consentHtml": "أوافق على تلقّي رسائل من Lernfino بإعلانات الإطلاق وتحديثات المنتج وخصم الإطلاق. ويمكنني إلغاء الاشتراك في أي وقت. اطّلع على <a href=\"{privacyUrl}\">سياسة الخصوصية</a>.",
    "launch.consentError": "يُرجى تحديد خانة الموافقة لتلقّي تحديثات الإطلاق والمنتج وخصم الإطلاق.",
    "launch.levelLabel": "مستواك المستهدف في الألمانية",
    "launch.optA1": "A1 — مبتدئ (Anfänger)",
    "launch.optA2": "A2 — أساسي (Grundlagen)",
    "launch.optB1": "B1 — متوسط / شهادة (Mittelstufe)",
    "launch.optB2": "B2 — متوسط متقدم (Gute Mittelstufe)",
    "launch.submitBtn": "أخبرونا عند الإطلاق 🦊",
    "launch.pendingMsg": "جارٍ تأكيد تسجيلك مع الخادم...",
    "launch.successMsg": "تم التأكيد! حفظ فينو بريدك الإلكتروني ({email}) في قائمة انتظار الإطلاق. سنُعلمك عند إطلاق التطبيق.",
    "launch.duplicateMsg": "طلبك لهذا العنوان مسجَّل لدينا بالفعل. لن يُرسل إشعار مكرر.",
    "launch.errorMsg": "تعذّر تأكيد التسجيل الآن ({reason}). تم الاحتفاظ ببريدك الإلكتروني؛ يُرجى المحاولة مرة أخرى.",
    "launch.retryBtn": "إعادة المحاولة",
    "launch.unsubscribeHtml": "هل تريد إلغاء الاشتراك أو حذف تسجيلك من قائمة الانتظار؟ <a href=\"mailto:support@lernfino.com?subject=Lernfino%20Waitlist%20Unsubscribe\">إلغاء الاشتراك / support@lernfino.com</a>",
    "footer.tagline": "صفحة دافئة تُفتح على الألمانية. قريبًا على iOS وAndroid (الويب قريبًا).",
    "footer.rights": "جميع الحقوق محفوظة.",
    "footer.toolsLabel": "أدوات الدراسة:",
    "footer.toolCalc": "حاسبة درجات Goethe/ÖSD",
    "footer.toolCounter": "عدّاد كلمات <bdi dir=\"ltr\">Schreiben</bdi>",
    "footer.toolLevel": "اختبار تحديد المستوى A1–B2",
    "footer.privacy": "سياسة الخصوصية",
    "footer.terms": "شروط الخدمة",
    "footer.support": "الدعم والأسئلة الشائعة",
    "footer.deleteAccount": "حذف الحساب",
    "footer.imprint": "الإشعار القانوني",
    "footer.pricing": "الأسعار",
    "footer.refund": "سياسة استرداد الأموال",
    "footer.contact": "التواصل: support@lernfino.com",
    "footer.disclaimer": "Goethe-Zertifikat وÖSD وtelc علامات تجارية تعود إلى أصحابها. Lernfino منصة تعلّم مستقلة وليست مادة رسمية من Goethe-Institut أو ÖSD أو telc gGmbH."
  },
  ru: {
    "pageTitle": "Lernfino — Немного немецкого на каждой странице с Фино | Скоро",
    "nav.demo": "Демо",
    "nav.features": "Что внутри?",
    "nav.how": "Как это работает",
    "nav.channel": "YouTube",
    "nav.launch": "Статус запуска",
    "nav.tools": "Инструменты для учёбы",
    "nav.cta": "Сообщите мне",
    "nav.compare": "Уже в приложении",
    "compare.eyebrow": "УЖЕ СЕГОДНЯ В ПРИЛОЖЕНИИ",
    "compare.title": "Что Lernfino предлагает сегодня",
    "compare.subtitle": "Всё перечисленное ниже уже есть в Lernfino: блоки учебного пути A1–C1, аудиоистории по уровням, контекстный словарь и независимая подготовка в формате Goethe/ÖSD.",
    "compare.c1Title": "Истории по уровням (A1–C1)",
    "compare.c1Desc": "Версии историй от A1 до B2 с пословной подсветкой, синхронной со звуком, переводами предложений и тестами на понимание.",
    "compare.c2Title": "Каждое предложение и слово со звуком",
    "compare.c2Desc": "Озвучка слов, дикторское чтение историй и аудиодорожки для аудирования с регулируемой скоростью и режимом «Сначала слушай».",
    "compare.c3Title": "Контекстный словарь и SRS",
    "compare.c3Desc": "Коснитесь любого слова в историях или в транскрипциях видео, чтобы увидеть артикли (der/die/das), множественное число и грамматические заметки, а сохранённые слова повторяйте по интервальной системе.",
    "compare.c4Title": "Интерактивное видео и блоки пути",
    "compare.c4Desc": "Структурированные блоки от A1 до B2, интерактивное видео с контрольными точками по сценам, уроки Shorts, а также инструменты для артиклей, чисел и работы над ошибками.",
    "compare.c5Title": "Подготовка в формате Goethe и ÖSD",
    "compare.c5Desc": "Пробные экзамены Hören и Lesen на время, наборы упражнений, задания Schreiben и наборы Sprechen. Независимый формат тренировки; это не официальный материал Goethe-Institut или ÖSD.",
    "compare.c6Title": "Начните бесплатно · Платные планы через магазины",
    "compare.c6Desc": "Начните бесплатно с историй A1 и пробных глав A2–B2; в бесплатном плане действуют дневные лимиты, которые снимаются с подпиской.",
    "hero.badge": "СКОРО · iOS и Android (веб-версия скоро)",
    "hero.title": "Немного <span class=\"highlight-gold\">немецкого</span> на каждой странице с Фино. Маленькие шаги, большие истории.",
    "hero.subtitle": "Учите немецкий с аудиоисториями по уровням (A1–C1), интерактивным видеоэпизодом, контекстным словарём в одно касание, а также независимыми пробными экзаменами и наборами упражнений в формате Goethe/ÖSD. Начните бесплатно; в бесплатном плане действуют дневные лимиты, которые снимаются с подпиской.",
    "hero.ctaPrimary": "Сообщите мне о запуске",
    "hero.ctaSecondary": "Попробовать интерактивное демо",
    "hero.stat1Num": "A1–C1",
    "hero.stat1Label": "Аудиословарь",
    "hero.stat1Sub": "Контекстный словарь с озвучкой слов",
    "hero.stat2Num": "A1–C1",
    "hero.stat2Label": "Сотни модулей в официальных форматах экзаменов",
    "hero.stat2Sub": "Независимая подготовка к экзаменам Goethe, telc, ÖSD, DTZ, telc C1 Hochschule и TestDaF",
    "hero.stat3Num": "Формат",
    "hero.stat3Label": "Формат Goethe и ÖSD",
    "hero.stat3Sub": "Пробные экзамены Hören и Lesen (независимые)",
    "hero.floatLevels": "Истории по уровням",
    "hero.floatVideoTitle": "Интерактивное видео",
    "hero.floatVideoSub": "Интерактивный эпизод · Shorts",
    "hero.floatDictTitle": "der Brief · <span class=\"muted-inline\">die Briefe</span>",
    "hero.floatDict": "Словарь в одно касание",
    "hero.floatExamTitle": "Формат Goethe и ÖSD",
    "hero.floatExam": "Hören · Lesen (независимо)",
    "store.soon": "Скоро",
    "store.web": "Веб-версия",
    "demo.eyebrow": "ИНТЕРАКТИВНЫЙ ПРЕДПРОСМОТР ПРИЛОЖЕНИЯ",
    "demo.title": "Узнайте прямо сейчас, как работает Lernfino",
    "demo.subtitle": "Переключайте уровень CEFR (A1–B2) в предложении из истории, коснитесь любого слова, чтобы увидеть его контекстную грамматическую карточку, или послушайте аудио на немецком.",
    "demo.storyTag": "ИСТОРИЯ И ВИДЕОЭПИЗОД",
    "demo.modeRead": "Чтение с синхронной подсветкой",
    "demo.modeListenFirst": "🎧 Режим «Сначала слушай»",
    "demo.modeRoleplay": "🎭 Роль персонажа",
    "demo.listenBtn": "Прослушать предложение",
    "demo.tapHint": "Подсказка: каждое слово в предложении можно нажать. Коснитесь слова, чтобы сразу увидеть артикль, грамматическую заметку и немецкое произношение.",
    "demo.dictHeader": "КОНТЕКСТНЫЙ СЛОВАРЬ И ГРАММАТИКА",
    "demo.grammarTitle": "Грамматическая и контекстная заметка:",
    "demo.exampleTitle": "ПРИМЕР ПРЕДЛОЖЕНИЯ",
    "demo.saveBtn": "Добавить в мой словарный запас (SRS)",
    "demo.savedBtn": "✓ Сохранено в словарный запас SRS",
    "demo.listenWord": "Слушать",
    "features.eyebrow": "ЧТО ВНУТРИ LERNFINO?",
    "features.title": "Полная экосистема для изучения немецкого",
    "features.subtitle": "Градуированные истории для чтения, интерактивные видеоуроки, контекстный словарь и подготовка в формате экзаменов Goethe/ÖSD в одном приложении.",
    "f1.badge": "ГРАДУИРОВАННАЯ БИБЛИОТЕКА A1 · A2 · B1 · B2",
    "f1.title": "Аудиоистории и книги по уровням",
    "f1.desc": "Учитесь по структурированной программе от A1 до B2 с рассказами и статьями, озвученными на немецком.",
    "f1.b1": "Пословная подсветка, синхронная со звуком, и регулировка скорости воспроизведения",
    "f1.b2": "Режим <strong>«Сначала слушай»</strong>, чтобы тренировать слух до показа текста",
    "f1.b3": "Режим <strong>«Роль персонажа»</strong>, чтобы по очереди говорить в диалогах историй",
    "f1.b4": "Переводы предложений и тесты на понимание в конце главы",
    "f1.b5": "<strong>Старт с нуля:</strong> учебный путь шаг за шагом от A1 до B2 с короткими уроками",
    "f2.badge": "ВИДЕОУРОКИ И SHORTS",
    "f2.title": "Интерактивное видео и Shorts",
    "f2.desc": "Смотрите интерактивный эпизод <em>Brief im falschen Kasten</em> (Тим и Леа, A2) и вертикальные ролики Shorts или переключитесь в режим <strong>«Учиться как на уроке»</strong> с контрольными точками по сценам.",
    "f2.b1": "Интерактивные вопросы на понимание, которые автоматически останавливают видео в конце сцен",
    "f2.b2": "Коснитесь любого слова в транскрипции видео, чтобы открыть его карточку в словаре",
    "f2.b3": "Вертикальные уроки <strong>Shorts</strong> с быстрыми мини-тестами",
    "f2.b4": "<strong>Жизнь в Германии:</strong> повседневные ситуации с диалогами, упражнениями и ролевыми играми",
    "f3.badge": "УМНЫЙ СЛОВАРЬ И SRS",
    "f3.title": "Контекстная словарная тетрадь",
    "f3.desc": "Артикли существительных (<em>der/die/das</em>), множественное число и спряжения глаголов всегда под рукой. Каждое сохранённое слово хранит предложения из историй и видео, где вы его встретили.",
    "f3.statPill": "АУДИОСЛОВАРЬ",
    "f3.statHighlight": "В словарной базе Lernfino есть озвучка слов, справочники по артиклям, формы множественного числа и реальные примеры из историй от A1 до B2.",
    "f3.b1": "Алгоритм интервальных повторений (SRS) для структурированного ежедневного повторения",
    "f3.b2": "Контексты сохранённых историй прямо на карточке слова",
    "f3.b3": "Понятные грамматические заметки для изучающих язык",
    "f3.b4": "<strong>Грамматические тренажёры:</strong> артикли, падежи и предлоги, построение предложений и глаголы",
    "f3.b5": "<strong>Интерфейс на 15 языках:</strong> пользуйтесь приложением на своём языке",
    "f4.badge": "ПОДГОТОВКА В ФОРМАТЕ GOETHE И ÖSD",
    "f4.title": "Подготовка в формате экзаменов Goethe/ÖSD",
    "f4.desc": "Пробные экзамены Hören и Lesen на время в формате Goethe/ÖSD от A1 до B2, наборы упражнений, письменные задания и наборы для говорения, а также необязательная обратная связь от ИИ (требуется явное согласие совершеннолетних, от 18 лет).",
    "f4.b1": "<strong>Пробные экзамены Hören и Lesen:</strong> экзамены Hören и Lesen на время от A1 до B2 с пошаговой навигацией и переходами к месту в аудио, где находится ответ",
    "f4.b2": "<strong>Задания Schreiben и Sprechen:</strong> письменные задания Schreiben и наборы для говорения Sprechen с образцами текстов и необязательной оценкой ИИ для пользователей от 18 лет (при явном согласии и в рамках лимитов плана)",
    "f4.b3": "<strong>Наборы экзаменационных упражнений:</strong> наборы от A1 до B2 по Grammatik, Hören, Lesen и Wortschatz",
    "f4.b4": "<strong>Режимы экзамена и учёбы:</strong> тренируйтесь с таймерами формата или занимайтесь свободно по своим настройкам",
    "f4.b5": "<strong>8 полных пробных экзаменов и наборы в формате telc:</strong> восемь полных пробных экзаменов в формате Goethe/ÖSD и независимые наборы упражнений в формате telc",
    "f4.disclaimer": "* Не является официальным экзаменационным материалом Goethe-Institut, ÖSD или telc gGmbH. Независимая подготовка в формате экзамена; не гарантирует никакого результата на экзамене.",
    "how.eyebrow": "ЕЖЕДНЕВНЫЙ ПУТЬ ОБУЧЕНИЯ",
    "how.title": "Спокойный ежедневный ритм с Фино",
    "how.s1Title": "Выберите уровень, читайте и слушайте",
    "how.s1Desc": "Продолжайте свой блок или историю с панели «Сегодня». Следите за чёткой немецкой озвучкой слово за словом и легко касайтесь незнакомых слов.",
    "how.s2Title": "Смотрите эпизоды и повторяйте по SRS",
    "how.s2Desc": "Отвечайте на контрольные вопросы по сценам в видеоуроках и закрепляйте сохранённые слова ежедневными карточками интервальных повторений от Фино.",
    "how.s3Title": "Тренируйтесь в формате экзамена",
    "how.s3Desc": "Проходите пробные экзамены Hören и Lesen и наборы упражнений от A1 до B2 в формате Goethe/ÖSD (независимая подготовка, не официальный экзаменационный материал).",
    "yt.brand": "LERNFINO НА YOUTUBE · @LernfinoDeutsch",
    "yt.title": "Учите немецкий на нашем канале YouTube",
    "yt.subtitle": "Смотрите и слушайте независимые тренировочные видео в формате Goethe/ÖSD, анимированные истории и короткие практические уроки.",
    "yt.p1Title": "Подготовка в формате Goethe и ÖSD:",
    "yt.p1Desc": "Тренировки на время в формате экзаменов Hören и Sprechen от A1 до B2 с обратным отсчётом и разборами с таймкодами, где находится ответ.",
    "yt.p2Title": "Анимированные истории на немецком:",
    "yt.p2Desc": "Повседневные сцены с Тимом и Леа и другими героями, с чётким немецким озвучиванием и субтитрами на нескольких языках:",
    "yt.p3Title": "Shorts и советы на каждый день:",
    "yt.p3Desc": "Короткие ролики про артикли (der/die/das), частые ошибки на экзаменах и повседневные фразы.",
    "yt.btn": "Перейти на наш канал YouTube",
    "yt.ctaNote": "Субтитры на нескольких языках · Независимая подготовка",
    "yt.disclaimer": "* Независимая подготовка в формате экзамена; не является официальным материалом и не связана с Goethe-Institut, ÖSD или telc gGmbH и не одобрена ими.",
    "launch.eyebrow": "УВЕДОМЛЕНИЕ О ЗАПУСКЕ",
    "launch.title": "Узнайте о запуске первыми!",
    "launch.desc": "Lernfino объединяет аудиоистории по уровням, интерактивные видеоуроки, контекстный словарь и независимую подготовку в формате экзамена. В бесплатном плане действуют дневные лимиты, которые снимаются с подпиской.",
    "launch.card1Tag": "A1 · A2 · B1 · B2",
    "launch.card1Title": "Истории и чтение по уровням",
    "launch.card1Desc": "Истории от A1 до B2 с чётким немецким произношением.",
    "launch.card2Tag": "Интерактивная практика",
    "launch.card2Title": "Видеоэпизод и Shorts",
    "launch.card2Desc": "Интерактивный видеоэпизод с контрольными точками по сценам и мини-тестами в Shorts.",
    "launch.card3Tag": "Формат экзамена · A1–C1",
    "launch.card3Title": "Подготовка в формате Goethe и ÖSD",
    "launch.card3Desc": "Пробные экзамены Hören и Lesen, наборы упражнений A1–C1, письменные и устные задания (независимые).",
    "launch.card4Tag": "Аудиословарь · A1–C1",
    "launch.card4Title": "Контекстный словарь и SRS",
    "launch.card4Desc": "Озвучка слов, справочник по артиклям и SRS.",
    "launch.vipNotice": "<strong>Специальная скидка к запуску:</strong> участники списка ожидания получат специальную скидку на первую подписку. Размер скидки, срок и порядок её использования будут объявлены на этой странице и по электронной почте до запуска. В бесплатном плане действуют дневные лимиты, которые снимаются с подпиской.",
    "launch.formTitle": "Уведомление о запуске",
    "launch.formSub": "Участники списка ожидания получат специальную скидку на первую подписку. Размер скидки, срок и порядок её использования будут объявлены на этой странице и по электронной почте до запуска. Без спама; отписаться можно в любой момент.",
    "launch.emailLabel": "Ваш адрес электронной почты",
    "launch.emailPlaceholder": "you@example.com",
    "launch.consentHtml": "Даю согласие на получение от Lernfino писем с объявлениями о запуске, новостями продукта и скидкой к запуску. Отписаться можно в любой момент. См. нашу <a href=\"{privacyUrl}\">Политику конфиденциальности</a>.",
    "launch.consentError": "Отметьте флажок согласия, чтобы получать новости о запуске, продукте и скидке к запуску.",
    "launch.levelLabel": "Ваш целевой уровень немецкого",
    "launch.optA1": "A1 — Начальный (Anfänger)",
    "launch.optA2": "A2 — Элементарный (Grundlagen)",
    "launch.optB1": "B1 — Средний / Сертификат (Mittelstufe)",
    "launch.optB2": "B2 — Выше среднего (Gute Mittelstufe)",
    "launch.submitBtn": "Сообщите мне о запуске 🦊",
    "launch.pendingMsg": "Подтверждаем вашу регистрацию на сервере...",
    "launch.successMsg": "Подтверждено! Фино сохранил ваш адрес ({email}) в списке ожидания запуска. Мы сообщим, когда приложение выйдет.",
    "launch.duplicateMsg": "Ваша заявка для этого адреса уже есть. Повторное уведомление отправлено не будет.",
    "launch.errorMsg": "Сейчас не удалось подтвердить регистрацию ({reason}). Ваш адрес сохранён — попробуйте ещё раз.",
    "launch.retryBtn": "Повторить",
    "launch.unsubscribeHtml": "Нужно отписаться или удалить запись из списка ожидания? <a href=\"mailto:support@lernfino.com?subject=Lernfino%20Waitlist%20Unsubscribe\">Отписаться / support@lernfino.com</a>",
    "footer.tagline": "Тёплая страница, открывающая дверь в немецкий. Скоро на iOS и Android (веб скоро).",
    "footer.rights": "Все права защищены.",
    "footer.toolsLabel": "Инструменты для учёбы:",
    "footer.toolCalc": "Калькулятор баллов Goethe/ÖSD",
    "footer.toolCounter": "Счётчик слов для Schreiben",
    "footer.toolLevel": "Тест уровня A1–B2",
    "footer.privacy": "Политика конфиденциальности",
    "footer.terms": "Условия использования",
    "footer.support": "Поддержка и FAQ",
    "footer.deleteAccount": "Удалить аккаунт",
    "footer.imprint": "Правовая информация",
    "footer.pricing": "Цены",
    "footer.refund": "Политика возврата средств",
    "footer.contact": "Контакты: support@lernfino.com",
    "footer.disclaimer": "Goethe-Zertifikat, ÖSD и telc — товарные знаки их владельцев. Lernfino — независимая образовательная платформа и не является официальным материалом Goethe-Institut, ÖSD или telc gGmbH."
  },
  uk: {
    "pageTitle": "Lernfino — Трохи німецької на кожній сторінці з Фіно | Незабаром",
    "nav.demo": "Демо",
    "nav.features": "Що всередині?",
    "nav.how": "Як це працює",
    "nav.channel": "YouTube",
    "nav.launch": "Статус запуску",
    "nav.tools": "Інструменти для навчання",
    "nav.cta": "Повідомте мене",
    "nav.compare": "Уже в застосунку",
    "compare.eyebrow": "УЖЕ СЬОГОДНІ В ЗАСТОСУНКУ",
    "compare.title": "Що Lernfino пропонує сьогодні",
    "compare.subtitle": "Усе, що наведено нижче, уже є в Lernfino: блоки навчального шляху A1–C1, аудіоісторії за рівнями, контекстний словник і незалежна підготовка у форматі Goethe/ÖSD.",
    "compare.c1Title": "Історії за рівнями (A1–C1)",
    "compare.c1Desc": "Версії історій від A1 до B2 з пословним підсвічуванням, синхронним зі звуком, перекладами речень і тестами на розуміння.",
    "compare.c2Title": "Кожне речення і слово зі звуком",
    "compare.c2Desc": "Озвучення слів, дикторське читання історій і аудіодоріжки для аудіювання з регульованою швидкістю та режимом «Спершу слухай».",
    "compare.c3Title": "Контекстний словник і SRS",
    "compare.c3Desc": "Торкніться будь-якого слова в історіях чи транскрипціях відео, щоб побачити артиклі (der/die/das), множину та граматичні нотатки, а збережені слова повторюйте за інтервальною системою.",
    "compare.c4Title": "Інтерактивне відео та блоки шляху",
    "compare.c4Desc": "Структуровані блоки від A1 до B2, інтерактивне відео з контрольними точками за сценами, уроки Shorts, а також інструменти для артиклів, чисел і роботи над помилками.",
    "compare.c5Title": "Підготовка у форматі Goethe та ÖSD",
    "compare.c5Desc": "Пробні іспити Hören і Lesen на час, набори вправ, завдання Schreiben і набори Sprechen. Незалежний формат тренування; це не офіційний матеріал Goethe-Institut чи ÖSD.",
    "compare.c6Title": "Почніть безкоштовно · Платні плани через крамниці застосунків",
    "compare.c6Desc": "Почніть безкоштовно з історій A1 і пробних розділів A2–B2; у безкоштовному плані діють денні ліміти, які знімаються з підпискою.",
    "hero.badge": "НЕЗАБАРОМ · iOS та Android (веб-версія незабаром)",
    "hero.title": "Трохи <span class=\"highlight-gold\">німецької</span> на кожній сторінці з Фіно. Маленькі кроки, великі історії.",
    "hero.subtitle": "Вивчайте німецьку з аудіоісторіями за рівнями (A1–C1), інтерактивним відеоепізодом, контекстним словником в один дотик, а також незалежними пробними іспитами та наборами вправ у форматі Goethe/ÖSD. Почніть безкоштовно; у безкоштовному плані діють денні ліміти, які знімаються з підпискою.",
    "hero.ctaPrimary": "Повідомте мене про запуск",
    "hero.ctaSecondary": "Спробувати інтерактивне демо",
    "hero.stat1Num": "A1–C1",
    "hero.stat1Label": "Аудіословник",
    "hero.stat1Sub": "Контекстний словник з озвученням слів",
    "hero.stat2Num": "A1–C1",
    "hero.stat2Label": "Сотні модулів в офіційних форматах іспитів",
    "hero.stat2Sub": "Незалежна підготовка до іспитів Goethe, telc, ÖSD, DTZ, telc C1 Hochschule і TestDaF",
    "hero.stat3Num": "Формат",
    "hero.stat3Label": "Формат Goethe та ÖSD",
    "hero.stat3Sub": "Пробні іспити Hören і Lesen (незалежні)",
    "hero.floatLevels": "Історії за рівнями",
    "hero.floatVideoTitle": "Інтерактивне відео",
    "hero.floatVideoSub": "Інтерактивний епізод · Shorts",
    "hero.floatDictTitle": "der Brief · <span class=\"muted-inline\">die Briefe</span>",
    "hero.floatDict": "Словник в один дотик",
    "hero.floatExamTitle": "Формат Goethe та ÖSD",
    "hero.floatExam": "Hören · Lesen (незалежно)",
    "store.soon": "Незабаром",
    "store.web": "Веб-версія",
    "demo.eyebrow": "ІНТЕРАКТИВНИЙ ПОПЕРЕДНІЙ ПЕРЕГЛЯД ЗАСТОСУНКУ",
    "demo.title": "Дізнайтеся просто зараз, як працює Lernfino",
    "demo.subtitle": "Перемикайте рівень CEFR (A1–B2) у реченні з історії, торкніться будь-якого слова, щоб побачити його контекстну граматичну картку, або послухайте аудіо німецькою.",
    "demo.storyTag": "ІСТОРІЯ ТА ВІДЕОЕПІЗОД",
    "demo.modeRead": "Читання із синхронним підсвічуванням",
    "demo.modeListenFirst": "🎧 Режим «Спершу слухай»",
    "demo.modeRoleplay": "🎭 Роль персонажа",
    "demo.listenBtn": "Прослухати речення",
    "demo.tapHint": "Підказка: кожне слово в реченні можна натиснути. Торкніться слова, щоб одразу побачити артикль, граматичну нотатку та німецьку вимову.",
    "demo.dictHeader": "КОНТЕКСТНИЙ СЛОВНИК І ГРАМАТИКА",
    "demo.grammarTitle": "Граматична та контекстна нотатка:",
    "demo.exampleTitle": "ПРИКЛАД РЕЧЕННЯ",
    "demo.saveBtn": "Додати до мого словникового запасу (SRS)",
    "demo.savedBtn": "✓ Збережено в словниковому запасі SRS",
    "demo.listenWord": "Слухати",
    "features.eyebrow": "ЩО ВСЕРЕДИНІ LERNFINO?",
    "features.title": "Повна екосистема для вивчення німецької",
    "features.subtitle": "Градуйовані історії для читання, інтерактивні відеоуроки, контекстний словник і підготовка у форматі іспитів Goethe/ÖSD в одному застосунку.",
    "f1.badge": "ГРАДУЙОВАНА БІБЛІОТЕКА A1 · A2 · B1 · B2",
    "f1.title": "Аудіоісторії та книги за рівнями",
    "f1.desc": "Навчайтеся за структурованою програмою від A1 до B2 з оповіданнями й статтями, озвученими німецькою.",
    "f1.b1": "Пословне підсвічування, синхронне зі звуком, і регулювання швидкості відтворення",
    "f1.b2": "Режим <strong>«Спершу слухай»</strong>, щоб тренувати слух до показу тексту",
    "f1.b3": "Режим <strong>«Роль персонажа»</strong>, щоб по черзі говорити в діалогах історій",
    "f1.b4": "Переклади речень і тести на розуміння наприкінці розділу",
    "f1.b5": "<strong>Старт з нуля:</strong> навчальний шлях крок за кроком від A1 до B2 з короткими уроками",
    "f2.badge": "ВІДЕОУРОКИ ТА SHORTS",
    "f2.title": "Інтерактивне відео та Shorts",
    "f2.desc": "Дивіться інтерактивний епізод <em>Brief im falschen Kasten</em> (Тім і Леа, A2) та вертикальні ролики Shorts або перемкніться в режим <strong>«Вчитися як на уроці»</strong> з контрольними точками за сценами.",
    "f2.b1": "Інтерактивні запитання на розуміння, що автоматично зупиняють відео наприкінці сцен",
    "f2.b2": "Торкніться будь-якого слова в транскрипції відео, щоб відкрити його картку в словнику",
    "f2.b3": "Вертикальні уроки <strong>Shorts</strong> зі швидкими міні-тестами",
    "f2.b4": "<strong>Життя в Німеччині:</strong> повсякденні ситуації з діалогами, вправами та рольовими іграми",
    "f3.badge": "РОЗУМНИЙ СЛОВНИК І SRS",
    "f3.title": "Контекстний словниковий зошит",
    "f3.desc": "Артиклі іменників (<em>der/die/das</em>), множина та дієвідміни завжди під рукою. Кожне збережене слово зберігає речення з історій і відео, де ви його зустріли.",
    "f3.statPill": "АУДІОСЛОВНИК",
    "f3.statHighlight": "У словниковій базі Lernfino є озвучення слів, довідники з артиклів, форми множини та реальні приклади з історій від A1 до B2.",
    "f3.b1": "Алгоритм інтервальних повторень (SRS) для структурованого щоденного повторення",
    "f3.b2": "Контексти збережених історій одразу на картці слова",
    "f3.b3": "Зрозумілі граматичні нотатки для тих, хто вчиться",
    "f3.b4": "<strong>Граматичні тренажери:</strong> артиклі, відмінки та прийменники, побудова речень і дієслова",
    "f3.b5": "<strong>Інтерфейс 15 мовами:</strong> користуйтеся застосунком своєю мовою",
    "f4.badge": "ПІДГОТОВКА У ФОРМАТІ GOETHE ТА ÖSD",
    "f4.title": "Підготовка у форматі іспитів Goethe/ÖSD",
    "f4.desc": "Пробні іспити Hören і Lesen на час у форматі Goethe/ÖSD від A1 до B2, набори вправ, письмові завдання та набори для говоріння, а також необов'язковий відгук від ШІ (потрібна явна згода повнолітніх, від 18 років).",
    "f4.b1": "<strong>Пробні іспити Hören і Lesen:</strong> іспити Hören і Lesen на час від A1 до B2 з покроковою навігацією та переходами до місця в аудіо, де міститься відповідь",
    "f4.b2": "<strong>Завдання Schreiben і Sprechen:</strong> письмові завдання Schreiben та набори для говоріння Sprechen із зразками текстів і необов'язковим оцінюванням ШІ для користувачів від 18 років (за явної згоди та в межах лімітів плану)",
    "f4.b3": "<strong>Набори екзаменаційних вправ:</strong> набори від A1 до B2 з Grammatik, Hören, Lesen і Wortschatz",
    "f4.b4": "<strong>Режими іспиту й навчання:</strong> тренуйтеся з таймерами формату або навчайтеся вільно за власними налаштуваннями",
    "f4.b5": "<strong>8 повних пробних іспитів і набори у форматі telc:</strong> вісім повних пробних іспитів у форматі Goethe/ÖSD та незалежні набори вправ у форматі telc",
    "f4.disclaimer": "* Не є офіційним екзаменаційним матеріалом Goethe-Institut, ÖSD чи telc gGmbH. Незалежна підготовка у форматі іспиту; не гарантує жодного результату на іспиті.",
    "how.eyebrow": "ЩОДЕННИЙ ШЛЯХ НАВЧАННЯ",
    "how.title": "Спокійний щоденний ритм з Фіно",
    "how.s1Title": "Оберіть рівень, читайте й слухайте",
    "how.s1Desc": "Продовжуйте свій блок або історію з панелі «Сьогодні». Стежте за чітким німецьким озвученням слово за словом і легко торкайтеся незнайомих слів.",
    "how.s2Title": "Дивіться епізоди й повторюйте за SRS",
    "how.s2Desc": "Відповідайте на контрольні запитання до сцен у відеоуроках і закріплюйте збережені слова щоденними картками інтервальних повторень від Фіно.",
    "how.s3Title": "Тренуйтеся у форматі іспиту",
    "how.s3Desc": "Проходьте пробні іспити Hören і Lesen та набори вправ від A1 до B2 у форматі Goethe/ÖSD (незалежна підготовка, не офіційний екзаменаційний матеріал).",
    "yt.brand": "LERNFINO НА YOUTUBE · @LernfinoDeutsch",
    "yt.title": "Вивчайте німецьку на нашому каналі YouTube",
    "yt.subtitle": "Дивіться й слухайте незалежні тренувальні відео у форматі Goethe/ÖSD, анімовані історії та короткі практичні уроки.",
    "yt.p1Title": "Підготовка у форматі Goethe та ÖSD:",
    "yt.p1Desc": "Тренування на час у форматі іспитів Hören і Sprechen від A1 до B2 зі зворотним відліком і розборами з таймкодами, де міститься відповідь.",
    "yt.p2Title": "Анімовані історії німецькою:",
    "yt.p2Desc": "Повсякденні сцени з Тімом і Леа та іншими героями, з чітким німецьким озвученням і субтитрами кількома мовами:",
    "yt.p3Title": "Shorts і поради на щодень:",
    "yt.p3Desc": "Короткі ролики про артиклі (der/die/das), поширені помилки на іспитах і повсякденні фрази.",
    "yt.btn": "Перейти на наш канал YouTube",
    "yt.ctaNote": "Субтитри кількома мовами · Незалежна підготовка",
    "yt.disclaimer": "* Незалежна підготовка у форматі іспиту; не є офіційним матеріалом і не пов'язана з Goethe-Institut, ÖSD чи telc gGmbH та не схвалена ними.",
    "launch.eyebrow": "СПОВІЩЕННЯ ПРО ЗАПУСК",
    "launch.title": "Дізнайтеся про запуск першими!",
    "launch.desc": "Lernfino поєднує аудіоісторії за рівнями, інтерактивні відеоуроки, контекстний словник і незалежну підготовку у форматі іспиту. У безкоштовному плані діють денні ліміти, які знімаються з підпискою.",
    "launch.card1Tag": "A1 · A2 · B1 · B2",
    "launch.card1Title": "Історії та читання за рівнями",
    "launch.card1Desc": "Історії від A1 до B2 з чіткою німецькою вимовою.",
    "launch.card2Tag": "Інтерактивна практика",
    "launch.card2Title": "Відеоепізод і Shorts",
    "launch.card2Desc": "Інтерактивний відеоепізод із контрольними точками за сценами та міні-тестами в Shorts.",
    "launch.card3Tag": "Формат іспиту · A1–C1",
    "launch.card3Title": "Підготовка у форматі Goethe та ÖSD",
    "launch.card3Desc": "Пробні іспити Hören і Lesen, набори вправ A1–C1, письмові та усні завдання (незалежні).",
    "launch.card4Tag": "Аудіословник · A1–C1",
    "launch.card4Title": "Контекстний словник і SRS",
    "launch.card4Desc": "Озвучення слів, довідник з артиклів і SRS.",
    "launch.vipNotice": "<strong>Спеціальна знижка до запуску:</strong> учасники списку очікування отримають спеціальну знижку на першу підписку. Розмір знижки, строк і порядок її використання буде оголошено на цій сторінці та електронною поштою до запуску. У безкоштовному плані діють денні ліміти, які знімаються з підпискою.",
    "launch.formTitle": "Сповіщення про запуск",
    "launch.formSub": "Учасники списку очікування отримають спеціальну знижку на першу підписку. Розмір знижки, строк і порядок її використання буде оголошено на цій сторінці та електронною поштою до запуску. Без спаму; відписатися можна будь-коли.",
    "launch.emailLabel": "Ваша адреса електронної пошти",
    "launch.emailPlaceholder": "you@example.com",
    "launch.consentHtml": "Я погоджуюся отримувати від Lernfino листи з оголошеннями про запуск, новинами продукту та знижкою до запуску. Я можу відписатися будь-коли. Див. нашу <a href=\"{privacyUrl}\">Політику конфіденційності</a>.",
    "launch.consentError": "Позначте прапорець згоди, щоб отримувати новини про запуск, продукт і знижку до запуску.",
    "launch.levelLabel": "Ваш цільовий рівень німецької",
    "launch.optA1": "A1 — Початковий (Anfänger)",
    "launch.optA2": "A2 — Елементарний (Grundlagen)",
    "launch.optB1": "B1 — Середній / Сертифікат (Mittelstufe)",
    "launch.optB2": "B2 — Вище середнього (Gute Mittelstufe)",
    "launch.submitBtn": "Повідомте мене про запуск 🦊",
    "launch.pendingMsg": "Підтверджуємо вашу реєстрацію на сервері...",
    "launch.successMsg": "Підтверджено! Фіно зберіг вашу адресу ({email}) у списку очікування запуску. Ми повідомимо, коли застосунок вийде.",
    "launch.duplicateMsg": "Ваш запит для цієї адреси вже є. Повторне сповіщення надсилатися не буде.",
    "launch.errorMsg": "Зараз не вдалося підтвердити реєстрацію ({reason}). Вашу адресу збережено — спробуйте ще раз.",
    "launch.retryBtn": "Спробувати ще раз",
    "launch.unsubscribeHtml": "Потрібно відписатися або видалити запис зі списку очікування? <a href=\"mailto:support@lernfino.com?subject=Lernfino%20Waitlist%20Unsubscribe\">Відписатися / support@lernfino.com</a>",
    "footer.tagline": "Тепла сторінка, що відкриває двері до німецької. Незабаром на iOS і Android (веб незабаром).",
    "footer.rights": "Усі права захищено.",
    "footer.toolsLabel": "Інструменти для навчання:",
    "footer.toolCalc": "Калькулятор балів Goethe/ÖSD",
    "footer.toolCounter": "Лічильник слів для Schreiben",
    "footer.toolLevel": "Тест рівня A1–B2",
    "footer.privacy": "Політика конфіденційності",
    "footer.terms": "Умови використання",
    "footer.support": "Підтримка та FAQ",
    "footer.deleteAccount": "Видалити обліковий запис",
    "footer.imprint": "Правова інформація",
    "footer.pricing": "Ціни",
    "footer.refund": "Політика повернення коштів",
    "footer.contact": "Контакти: support@lernfino.com",
    "footer.disclaimer": "Goethe-Zertifikat, ÖSD і telc — торговельні марки їхніх власників. Lernfino — незалежна освітня платформа і не є офіційним матеріалом Goethe-Institut, ÖSD чи telc gGmbH."
  },
  hi: {
    "pageTitle": "Lernfino — फ़ीनो के साथ हर पन्ने पर थोड़ी जर्मन | जल्द आ रहा है",
    "nav.demo": "लाइव डेमो",
    "nav.features": "अंदर क्या है?",
    "nav.how": "यह कैसे काम करता है",
    "nav.channel": "YouTube",
    "nav.launch": "लॉन्च की स्थिति",
    "nav.tools": "अध्ययन टूल",
    "nav.cta": "मुझे सूचित करें",
    "nav.compare": "ऐप में अभी उपलब्ध",
    "compare.eyebrow": "आज ऐप में उपलब्ध",
    "compare.title": "आज Lernfino क्या देता है",
    "compare.subtitle": "नीचे दी गई हर सुविधा आज Lernfino में मौजूद है: A1–C1 लर्निंग पाथ की इकाइयाँ, स्तर के अनुसार ऑडियो कहानियाँ, संदर्भ-आधारित शब्दकोश और Goethe/ÖSD फ़ॉर्मेट में स्वतंत्र अभ्यास।",
    "compare.c1Title": "स्तर के अनुसार कहानियाँ (A1–C1)",
    "compare.c1Desc": "A1 से B2 तक कहानियों के संस्करण, जिनमें शब्द-दर-शब्द ऑडियो के साथ हाइलाइट, वाक्यों के अनुवाद और समझ के क्विज़ हैं।",
    "compare.c2Title": "हर वाक्य और हर शब्द ऑडियो के साथ",
    "compare.c2Desc": "शब्दों की ऑडियो फ़ाइलें, कहानियों का वाचन और सुनने के ट्रैक, जिनमें प्लेबैक की गति बदलने और «पहले सुनें» मोड की सुविधा है।",
    "compare.c3Title": "संदर्भ-आधारित शब्दकोश और SRS",
    "compare.c3Desc": "कहानियों या वीडियो ट्रांसक्रिप्ट के किसी भी शब्द पर टैप करके आर्टिकल (der/die/das), बहुवचन और व्याकरण संबंधी टिप्पणियाँ देखें, और सहेजे गए शब्दों को अंतराल-आधारित दोहराव से दोहराएँ।",
    "compare.c4Title": "इंटरैक्टिव वीडियो और पाथ इकाइयाँ",
    "compare.c4Desc": "A1 से B2 तक सुव्यवस्थित इकाइयाँ, दृश्य-दर-दृश्य चेकपॉइंट वाला इंटरैक्टिव वीडियो, Shorts पाठ, साथ ही आर्टिकल, संख्याओं और गलतियों के लिए टूल।",
    "compare.c5Title": "Goethe और ÖSD फ़ॉर्मेट में अभ्यास",
    "compare.c5Desc": "समयबद्ध Hören और Lesen अभ्यास परीक्षाएँ, अभ्यास सेट, Schreiben कार्य और Sprechen सेट। स्वतंत्र अभ्यास फ़ॉर्मेट; यह Goethe-Institut या ÖSD की आधिकारिक सामग्री नहीं है।",
    "compare.c6Title": "मुफ़्त में शुरू करें · स्टोर के ज़रिए सशुल्क प्लान",
    "compare.c6Desc": "A1 कहानियों और A2–B2 के नमूना अध्यायों के साथ मुफ़्त शुरू करें; मुफ़्त प्लान में दैनिक उपयोग सीमाएँ हैं, जो सदस्यता लेने पर हट जाती हैं।",
    "hero.badge": "जल्द आ रहा है · iOS और Android (वेब संस्करण जल्द)",
    "hero.title": "फ़ीनो के साथ हर पन्ने पर थोड़ी <span class=\"highlight-gold\">जर्मन</span>। छोटे कदम, बड़ी कहानियाँ।",
    "hero.subtitle": "स्तर के अनुसार ऑडियो कहानियों (A1–C1), इंटरैक्टिव वीडियो एपिसोड, एक टैप में संदर्भ-आधारित शब्दकोश और Goethe/ÖSD फ़ॉर्मेट की स्वतंत्र अभ्यास परीक्षाओं व अभ्यास सेट के साथ जर्मन सीखें। मुफ़्त शुरू करें; मुफ़्त प्लान में दैनिक उपयोग सीमाएँ हैं, जो सदस्यता लेने पर हट जाती हैं।",
    "hero.ctaPrimary": "लॉन्च पर मुझे सूचित करें",
    "hero.ctaSecondary": "इंटरैक्टिव डेमो आज़माएँ",
    "hero.stat1Num": "A1–C1",
    "hero.stat1Label": "ऑडियो शब्दकोश",
    "hero.stat1Sub": "शब्दों की ऑडियो के साथ संदर्भ-आधारित शब्दकोश",
    "hero.stat2Num": "A1–C1",
    "hero.stat2Label": "आधिकारिक परीक्षा प्रारूपों पर आधारित सैकड़ों मॉड्यूल",
    "hero.stat2Sub": "Goethe, telc, ÖSD, DTZ, telc C1 Hochschule और TestDaF के लिए स्वतंत्र तैयारी",
    "hero.stat3Num": "फ़ॉर्मेट",
    "hero.stat3Label": "Goethe और ÖSD फ़ॉर्मेट",
    "hero.stat3Sub": "Hören और Lesen अभ्यास परीक्षाएँ (स्वतंत्र)",
    "hero.floatLevels": "स्तर के अनुसार कहानियाँ",
    "hero.floatVideoTitle": "इंटरैक्टिव वीडियो",
    "hero.floatVideoSub": "इंटरैक्टिव एपिसोड · Shorts",
    "hero.floatDictTitle": "der Brief · <span class=\"muted-inline\">die Briefe</span>",
    "hero.floatDict": "एक टैप में शब्दकोश",
    "hero.floatExamTitle": "Goethe और ÖSD फ़ॉर्मेट",
    "hero.floatExam": "Hören · Lesen (स्वतंत्र)",
    "store.soon": "जल्द आ रहा है",
    "store.web": "वेब संस्करण",
    "demo.eyebrow": "ऐप का इंटरैक्टिव पूर्वावलोकन",
    "demo.title": "अभी देखें कि Lernfino कैसे काम करता है",
    "demo.subtitle": "नीचे कहानी के वाक्य में CEFR स्तर (A1–B2) बदलें, किसी भी शब्द पर टैप करके उसका संदर्भ-आधारित व्याकरण कार्ड देखें, या जर्मन ऑडियो सुनें।",
    "demo.storyTag": "कहानी और वीडियो एपिसोड",
    "demo.modeRead": "ऑडियो के साथ हाइलाइट वाला पाठ",
    "demo.modeListenFirst": "🎧 «पहले सुनें» मोड",
    "demo.modeRoleplay": "🎭 रोलप्ले किरदार",
    "demo.listenBtn": "वाक्य सुनें",
    "demo.tapHint": "सुझाव: वाक्य का हर शब्द टैप किया जा सकता है। किसी शब्द पर टैप करें और तुरंत उसका आर्टिकल, व्याकरण टिप्पणी और जर्मन उच्चारण देखें।",
    "demo.dictHeader": "संदर्भ-आधारित शब्दकोश और व्याकरण",
    "demo.grammarTitle": "व्याकरण और संदर्भ टिप्पणी:",
    "demo.exampleTitle": "उदाहरण वाक्य",
    "demo.saveBtn": "मेरी शब्दावली में जोड़ें (SRS)",
    "demo.savedBtn": "✓ SRS शब्दावली में सहेजा गया",
    "demo.listenWord": "सुनें",
    "features.eyebrow": "LERNFINO में क्या है?",
    "features.title": "जर्मन सीखने का संपूर्ण तंत्र",
    "features.subtitle": "स्तर-आधारित पठन कहानियाँ, इंटरैक्टिव वीडियो पाठ, संदर्भ-आधारित शब्दकोश और Goethe/ÖSD परीक्षा-फ़ॉर्मेट का अभ्यास, सब एक ही ऐप में।",
    "f1.badge": "A1 · A2 · B1 · B2 स्तर-आधारित पुस्तकालय",
    "f1.title": "स्तर के अनुसार ऑडियो कहानियाँ और किताबें",
    "f1.desc": "जर्मन वाचन वाली कहानियों और लेखों के साथ A1 से B2 तक के सुव्यवस्थित पाठ्यक्रम में आगे बढ़ें।",
    "f1.b1": "शब्द-दर-शब्द ऑडियो के साथ हाइलाइट और प्लेबैक गति का नियंत्रण",
    "f1.b2": "पाठ दिखाने से पहले कानों को तैयार करने के लिए <strong>«पहले सुनें»</strong> मोड",
    "f1.b3": "कहानियों के संवादों में बारी-बारी से बोलने के लिए <strong>«रोलप्ले किरदार»</strong> मोड",
    "f1.b4": "वाक्यों के अनुवाद और हर अध्याय के अंत में समझ के क्विज़",
    "f1.b5": "<strong>शून्य से शुरुआत:</strong> छोटे पाठों के साथ A1 से B2 तक चरण-दर-चरण लर्निंग पाथ",
    "f2.badge": "वीडियो पाठ और SHORTS",
    "f2.title": "इंटरैक्टिव वीडियो और Shorts",
    "f2.desc": "इंटरैक्टिव एपिसोड <em>Brief im falschen Kasten</em> (टिम और लेआ, A2) और वर्टिकल Shorts क्लिप देखें, या दृश्य-दर-दृश्य चेकपॉइंट वाले <strong>«पाठ की तरह पढ़ें»</strong> मोड में जाएँ।",
    "f2.b1": "दृश्य के अंत पर अपने-आप रुकने वाले इंटरैक्टिव समझ-प्रश्न",
    "f2.b2": "वीडियो ट्रांसक्रिप्ट के किसी भी शब्द पर टैप करके उसका शब्दकोश कार्ड खोलें",
    "f2.b3": "तेज़ मिनी-क्विज़ वाले वर्टिकल <strong>Shorts</strong> पाठ",
    "f2.b4": "<strong>जर्मनी में जीवन:</strong> संवादों, अभ्यासों और रोलप्ले के साथ रोज़मर्रा की स्थितियाँ",
    "f3.badge": "स्मार्ट शब्दकोश और SRS",
    "f3.title": "संदर्भ-आधारित शब्दावली नोटबुक",
    "f3.desc": "संज्ञाओं के आर्टिकल (<em>der/die/das</em>), बहुवचन और क्रिया-रूप हमेशा आपके हाथ में। हर सहेजा गया शब्द उन कहानियों और वीडियो के वाक्य सँजोए रखता है जहाँ आप उससे मिले थे।",
    "f3.statPill": "ऑडियो शब्दकोश",
    "f3.statHighlight": "Lernfino के शब्द-संग्रह में शब्दों की ऑडियो, आर्टिकल गाइड, बहुवचन और A1 से B2 तक की कहानियों के असली उदाहरण शामिल हैं।",
    "f3.b1": "संरचित दैनिक पुनरावृत्ति के लिए अंतराल-आधारित दोहराव एल्गोरिदम (SRS)",
    "f3.b2": "सहेजी गई कहानियों के संदर्भ सीधे अपने फ़्लैशकार्ड पर देखें",
    "f3.b3": "सीखने वालों के लिए स्पष्ट व्याकरण टिप्पणियाँ",
    "f3.b4": "<strong>व्याकरण ट्रेनर:</strong> आर्टिकल, कारक और पूर्वसर्ग, वाक्य-निर्माण और क्रियाएँ",
    "f3.b5": "<strong>15 इंटरफ़ेस भाषाएँ:</strong> ऐप को अपनी भाषा में इस्तेमाल करें",
    "f4.badge": "GOETHE और ÖSD फ़ॉर्मेट का अभ्यास",
    "f4.title": "Goethe/ÖSD परीक्षा-फ़ॉर्मेट का अभ्यास",
    "f4.desc": "A1 से B2 तक Goethe/ÖSD फ़ॉर्मेट की समयबद्ध Hören और Lesen अभ्यास परीक्षाएँ, अभ्यास सेट, लेखन कार्य और बोलने के सेट, साथ ही वैकल्पिक AI फ़ीडबैक (18 वर्ष या उससे अधिक आयु के वयस्कों की स्पष्ट सहमति आवश्यक)।",
    "f4.b1": "<strong>Hören और Lesen अभ्यास परीक्षाएँ:</strong> A1 से B2 तक समयबद्ध Hören और Lesen परीक्षाएँ, चरण-दर-चरण नेविगेशन और ऑडियो में उत्तर वाले हिस्से पर सीधी छलाँग के साथ",
    "f4.b2": "<strong>Schreiben और Sprechen कार्य:</strong> Schreiben के लेखन कार्य और Sprechen के बोलने के सेट, आदर्श पाठ और 18 वर्ष या उससे अधिक आयु के लिए वैकल्पिक AI मूल्यांकन के साथ (स्पष्ट सहमति से, प्लान की सीमाओं के भीतर)",
    "f4.b3": "<strong>परीक्षा अभ्यास सेट:</strong> A1 से B2 तक Grammatik, Hören, Lesen और Wortschatz को कवर करने वाले सेट",
    "f4.b4": "<strong>परीक्षा बनाम अध्ययन मोड:</strong> फ़ॉर्मेट टाइमर के साथ अभ्यास करें या अपनी सेटिंग से खुलकर पढ़ें",
    "f4.b5": "<strong>8 पूर्ण अभ्यास परीक्षाएँ और telc फ़ॉर्मेट के सेट:</strong> Goethe/ÖSD फ़ॉर्मेट की आठ पूर्ण अभ्यास परीक्षाएँ, साथ में telc फ़ॉर्मेट के स्वतंत्र अभ्यास सेट",
    "f4.disclaimer": "* यह Goethe-Institut, ÖSD या telc gGmbH की आधिकारिक परीक्षा सामग्री नहीं है। स्वतंत्र परीक्षा-फ़ॉर्मेट अभ्यास; किसी परीक्षा-परिणाम का संकेत नहीं देता।",
    "how.eyebrow": "दैनिक सीखने का क्रम",
    "how.title": "फ़ीनो के साथ शांत दैनिक दिनचर्या",
    "how.s1Title": "अपना स्तर चुनें, पढ़ें और सुनें",
    "how.s1Desc": "«आज» डैशबोर्ड से अपनी इकाई या कहानी फिर शुरू करें। स्पष्ट जर्मन ऑडियो को शब्द-दर-शब्द सुनें और अनजान शब्दों पर आसानी से टैप करें।",
    "how.s2Title": "एपिसोड देखें और SRS से दोहराएँ",
    "how.s2Desc": "वीडियो पाठों में दृश्य-जाँच के प्रश्नों के उत्तर दें और फ़ीनो के दैनिक अंतराल-आधारित दोहराव कार्ड से सहेजे गए शब्दों को पक्का करें।",
    "how.s3Title": "परीक्षा-फ़ॉर्मेट में अभ्यास करें",
    "how.s3Desc": "Goethe/ÖSD फ़ॉर्मेट में Hören और Lesen अभ्यास परीक्षाएँ और A1–C1 अभ्यास सेट हल करें (स्वतंत्र अभ्यास, आधिकारिक परीक्षा सामग्री नहीं)।",
    "yt.brand": "YOUTUBE पर LERNFINO · @LernfinoDeutsch",
    "yt.title": "हमारे YouTube चैनल पर जर्मन सीखें",
    "yt.subtitle": "Goethe/ÖSD फ़ॉर्मेट के स्वतंत्र अभ्यास वीडियो, एनिमेटेड कहानियाँ और छोटे व्यावहारिक पाठ देखें और सुनें।",
    "yt.p1Title": "Goethe और ÖSD फ़ॉर्मेट का अभ्यास:",
    "yt.p1Desc": "A1–B2 Hören और Sprechen परीक्षा-फ़ॉर्मेट में काउंटडाउन टाइमर और टाइमस्टैम्प सहित उत्तर के स्थान की व्याख्या वाला समयबद्ध वीडियो अभ्यास।",
    "yt.p2Title": "जर्मन एनिमेटेड कहानियाँ:",
    "yt.p2Desc": "टिम और लेआ तथा अन्य पात्रों के साथ रोज़मर्रा के दृश्य, स्पष्ट जर्मन वाचन और कई भाषाओं के उपशीर्षकों के साथ:",
    "yt.p3Title": "Shorts और दैनिक सुझाव:",
    "yt.p3Desc": "आर्टिकल (der/die/das), परीक्षा की आम गलतियों और रोज़मर्रा के वाक्यांशों पर छोटी क्लिप।",
    "yt.btn": "हमारे YouTube चैनल पर जाएँ",
    "yt.ctaNote": "कई भाषाओं के उपशीर्षक · स्वतंत्र अभ्यास",
    "yt.disclaimer": "* स्वतंत्र परीक्षा-फ़ॉर्मेट अभ्यास; यह आधिकारिक सामग्री नहीं है और Goethe-Institut, ÖSD या telc gGmbH से संबद्ध या उनके द्वारा समर्थित नहीं है।",
    "launch.eyebrow": "लॉन्च सूचना",
    "launch.title": "लॉन्च की सबसे पहले जानकारी पाएँ!",
    "launch.desc": "Lernfino स्तर के अनुसार ऑडियो कहानियाँ, इंटरैक्टिव वीडियो पाठ, संदर्भ-आधारित शब्दकोश और परीक्षा-फ़ॉर्मेट का स्वतंत्र अभ्यास एक साथ लाता है। मुफ़्त प्लान में दैनिक उपयोग सीमाएँ हैं, जो सदस्यता लेने पर हट जाती हैं।",
    "launch.card1Tag": "A1 · A2 · B1 · B2",
    "launch.card1Title": "स्तर के अनुसार कहानियाँ और पठन",
    "launch.card1Desc": "स्पष्ट जर्मन उच्चारण के साथ A1 से B2 तक की कहानियाँ।",
    "launch.card2Tag": "इंटरैक्टिव अभ्यास",
    "launch.card2Title": "वीडियो एपिसोड और Shorts",
    "launch.card2Desc": "दृश्य चेकपॉइंट वाला इंटरैक्टिव वीडियो एपिसोड और Shorts में मिनी-क्विज़।",
    "launch.card3Tag": "परीक्षा फ़ॉर्मेट · A1–C1",
    "launch.card3Title": "Goethe और ÖSD फ़ॉर्मेट का अभ्यास",
    "launch.card3Desc": "Hören और Lesen अभ्यास परीक्षाएँ, A1–C1 अभ्यास सेट, लेखन और बोलने के कार्य (स्वतंत्र)।",
    "launch.card4Tag": "ऑडियो शब्दकोश · A1–C1",
    "launch.card4Title": "संदर्भ-आधारित शब्दकोश और SRS",
    "launch.card4Desc": "शब्दों की ऑडियो, आर्टिकल गाइड और SRS।",
    "launch.vipNotice": "<strong>विशेष लॉन्च छूट:</strong> प्रतीक्षा सूची के सदस्यों को पहली सदस्यता पर विशेष लॉन्च छूट मिलेगी। छूट की दर, अवधि और उसे भुनाने का तरीका लॉन्च से पहले इस पेज पर और ईमेल से बताया जाएगा। मुफ़्त प्लान में दैनिक उपयोग सीमाएँ हैं, जो सदस्यता लेने पर हट जाती हैं।",
    "launch.formTitle": "लॉन्च सूचना",
    "launch.formSub": "प्रतीक्षा सूची के सदस्यों को पहली सदस्यता पर विशेष लॉन्च छूट मिलेगी। छूट की दर, अवधि और उसे भुनाने का तरीका लॉन्च से पहले इस पेज पर और ईमेल से बताया जाएगा। कोई स्पैम नहीं; कभी भी सदस्यता समाप्त की जा सकती है।",
    "launch.emailLabel": "आपका ईमेल पता",
    "launch.emailPlaceholder": "you@example.com",
    "launch.consentHtml": "मेरी सहमति है कि Lernfino मुझे लॉन्च, उत्पाद अपडेट और लॉन्च छूट की घोषणाओं वाले ईमेल भेजे। सदस्यता कभी भी समाप्त की जा सकती है। हमारी <a href=\"{privacyUrl}\">गोपनीयता नीति</a> देखें।",
    "launch.consentError": "लॉन्च, उत्पाद और लॉन्च छूट की जानकारी पाने के लिए कृपया सहमति वाला बॉक्स चुनें।",
    "launch.levelLabel": "जर्मन का आपका लक्षित स्तर",
    "launch.optA1": "A1 — शुरुआती (Anfänger)",
    "launch.optA2": "A2 — प्रारंभिक (Grundlagen)",
    "launch.optB1": "B1 — मध्यम / प्रमाणपत्र (Mittelstufe)",
    "launch.optB2": "B2 — उच्च मध्यम (Gute Mittelstufe)",
    "launch.submitBtn": "लॉन्च पर मुझे सूचित करें 🦊",
    "launch.pendingMsg": "सर्वर के साथ आपका पंजीकरण पुष्ट किया जा रहा है...",
    "launch.successMsg": "पुष्टि हो गई! फ़ीनो ने आपका ईमेल ({email}) लॉन्च प्रतीक्षा सूची में सहेज लिया है। ऐप लॉन्च होने पर हम आपको सूचित करेंगे।",
    "launch.duplicateMsg": "इस पते के लिए आपका अनुरोध पहले से दर्ज है। दोबारा सूचना नहीं भेजी जाएगी।",
    "launch.errorMsg": "अभी पंजीकरण की पुष्टि नहीं हो सकी ({reason})। आपका ईमेल सुरक्षित रखा गया है — कृपया फिर कोशिश करें।",
    "launch.retryBtn": "फिर कोशिश करें",
    "launch.unsubscribeHtml": "सदस्यता समाप्त करनी है या प्रतीक्षा सूची से अपनी प्रविष्टि हटवानी है? <a href=\"mailto:support@lernfino.com?subject=Lernfino%20Waitlist%20Unsubscribe\">सदस्यता समाप्त करें / support@lernfino.com</a>",
    "footer.tagline": "जर्मन की ओर खुलता एक आत्मीय पन्ना। जल्द ही iOS और Android पर (वेब जल्द)।",
    "footer.rights": "सर्वाधिकार सुरक्षित।",
    "footer.toolsLabel": "अध्ययन टूल:",
    "footer.toolCalc": "Goethe/ÖSD अंक कैलकुलेटर",
    "footer.toolCounter": "Schreiben शब्द काउंटर",
    "footer.toolLevel": "A1–B2 स्तर परीक्षण",
    "footer.privacy": "गोपनीयता नीति",
    "footer.terms": "सेवा की शर्तें",
    "footer.support": "सहायता और FAQ",
    "footer.deleteAccount": "खाता हटाएँ",
    "footer.imprint": "कानूनी सूचना",
    "footer.pricing": "कीमतें",
    "footer.refund": "रिफ़ंड नीति",
    "footer.contact": "संपर्क: support@lernfino.com",
    "footer.disclaimer": "Goethe-Zertifikat, ÖSD और telc अपने-अपने स्वामियों के ट्रेडमार्क हैं। Lernfino एक स्वतंत्र शिक्षण मंच है और Goethe-Institut, ÖSD या telc gGmbH की आधिकारिक सामग्री नहीं है।"
  },
  vi: {
    "pageTitle": "Lernfino — Một chút tiếng Đức trên mỗi trang cùng Fino | Sắp ra mắt",
    "nav.demo": "Demo trực tiếp",
    "nav.features": "Có gì bên trong?",
    "nav.how": "Cách hoạt động",
    "nav.channel": "YouTube",
    "nav.launch": "Tình trạng ra mắt",
    "nav.tools": "Công cụ học tập",
    "nav.cta": "Báo cho tôi",
    "nav.compare": "Đã có trong ứng dụng",
    "compare.eyebrow": "ĐÃ CÓ TRONG ỨNG DỤNG HÔM NAY",
    "compare.title": "Lernfino mang đến gì hôm nay",
    "compare.subtitle": "Mọi tính năng dưới đây đã có trong Lernfino: các bài học theo lộ trình A1–C1, truyện âm thanh theo cấp độ, từ điển ngữ cảnh và luyện tập độc lập theo định dạng Goethe/ÖSD.",
    "compare.c1Title": "Truyện theo cấp độ (A1–C1)",
    "compare.c1Desc": "Các phiên bản truyện từ A1 đến B2 với phần tô sáng đồng bộ từng từ, bản dịch câu và câu đố kiểm tra hiểu bài.",
    "compare.c2Title": "Mỗi câu và mỗi từ đều có âm thanh",
    "compare.c2Desc": "Âm thanh từng từ, giọng đọc truyện và các bài nghe, có thể chỉnh tốc độ phát và chế độ «Nghe trước».",
    "compare.c3Title": "Từ điển ngữ cảnh & SRS",
    "compare.c3Desc": "Chạm vào bất kỳ từ nào trong truyện hoặc phụ đề video để xem mạo từ (der/die/das), số nhiều và ghi chú ngữ pháp, rồi ôn lại các từ đã lưu bằng phương pháp lặp lại ngắt quãng.",
    "compare.c4Title": "Video tương tác & bài học theo lộ trình",
    "compare.c4Desc": "Các bài học có cấu trúc từ A1 đến B2, video tương tác có điểm kiểm tra theo từng cảnh, bài học Shorts, cùng công cụ về mạo từ, số đếm và lỗi sai.",
    "compare.c5Title": "Luyện tập theo định dạng Goethe & ÖSD",
    "compare.c5Desc": "Bài thi thử Hören và Lesen có tính giờ, bộ bài tập, bài Schreiben và bộ Sprechen. Định dạng luyện tập độc lập; không phải tài liệu chính thức của Goethe-Institut hay ÖSD.",
    "compare.c6Title": "Bắt đầu miễn phí · Gói trả phí qua cửa hàng ứng dụng",
    "compare.c6Desc": "Bắt đầu miễn phí với truyện A1 và các chương mẫu A2–B2; gói miễn phí có giới hạn sử dụng hằng ngày và sẽ được gỡ bỏ khi đăng ký gói trả phí.",
    "hero.badge": "SẮP RA MẮT · iOS & Android (bản web sắp có)",
    "hero.title": "Một chút <span class=\"highlight-gold\">tiếng Đức</span> trên mỗi trang cùng Fino. Bước nhỏ, câu chuyện lớn.",
    "hero.subtitle": "Học tiếng Đức với truyện âm thanh theo cấp độ (A1–C1), một tập video tương tác, từ điển ngữ cảnh chạm là học và các bài thi thử, bộ bài tập độc lập theo định dạng Goethe/ÖSD. Bắt đầu miễn phí; gói miễn phí có giới hạn sử dụng hằng ngày và sẽ được gỡ bỏ khi đăng ký gói trả phí.",
    "hero.ctaPrimary": "Báo cho tôi khi ra mắt",
    "hero.ctaSecondary": "Dùng thử bản demo tương tác",
    "hero.stat1Num": "A1–C1",
    "hero.stat1Label": "Từ điển âm thanh",
    "hero.stat1Sub": "Từ điển ngữ cảnh kèm âm thanh từng từ",
    "hero.stat2Num": "A1–C1",
    "hero.stat2Label": "Hàng trăm mô-đun theo định dạng thi chính thức",
    "hero.stat2Sub": "Luyện thi độc lập cho Goethe, telc, ÖSD, DTZ, telc C1 Hochschule và TestDaF",
    "hero.stat3Num": "Định dạng",
    "hero.stat3Label": "Định dạng Goethe & ÖSD",
    "hero.stat3Sub": "Bài thi thử Hören & Lesen (độc lập)",
    "hero.floatLevels": "Truyện theo cấp độ",
    "hero.floatVideoTitle": "Video tương tác",
    "hero.floatVideoSub": "Tập tương tác · Shorts",
    "hero.floatDictTitle": "der Brief · <span class=\"muted-inline\">die Briefe</span>",
    "hero.floatDict": "Từ điển chạm là học",
    "hero.floatExamTitle": "Định dạng Goethe & ÖSD",
    "hero.floatExam": "Hören · Lesen (độc lập)",
    "store.soon": "Sắp ra mắt",
    "store.web": "Bản web",
    "demo.eyebrow": "XEM TRƯỚC ỨNG DỤNG TƯƠNG TÁC",
    "demo.title": "Trải nghiệm ngay cách Lernfino hoạt động",
    "demo.subtitle": "Đổi cấp độ CEFR (A1–B2) trong câu truyện bên dưới, chạm vào bất kỳ từ nào để xem thẻ ngữ pháp theo ngữ cảnh, hoặc nghe âm thanh tiếng Đức.",
    "demo.storyTag": "TRUYỆN & TẬP VIDEO",
    "demo.modeRead": "Đọc đồng bộ từng từ",
    "demo.modeListenFirst": "🎧 Chế độ Nghe trước",
    "demo.modeRoleplay": "🎭 Nhập vai nhân vật",
    "demo.listenBtn": "Nghe câu",
    "demo.tapHint": "Mẹo: mỗi từ trong câu đều có thể chạm. Chạm vào một từ để xem ngay mạo từ, ghi chú ngữ pháp và cách phát âm tiếng Đức.",
    "demo.dictHeader": "TỪ ĐIỂN NGỮ CẢNH & NGỮ PHÁP",
    "demo.grammarTitle": "Ghi chú ngữ pháp & ngữ cảnh:",
    "demo.exampleTitle": "CÂU VÍ DỤ",
    "demo.saveBtn": "Thêm vào từ vựng của tôi (SRS)",
    "demo.savedBtn": "✓ Đã lưu vào từ vựng SRS",
    "demo.listenWord": "Nghe",
    "features.eyebrow": "LERNFINO CÓ GÌ BÊN TRONG?",
    "features.title": "Hệ sinh thái trọn vẹn để học tiếng Đức",
    "features.subtitle": "Truyện đọc phân cấp, bài học video tương tác, từ điển ngữ cảnh và luyện tập theo định dạng thi Goethe/ÖSD, gói gọn trong một ứng dụng.",
    "f1.badge": "THƯ VIỆN PHÂN CẤP A1 · A2 · B1 · B2",
    "f1.title": "Truyện và sách âm thanh theo cấp độ",
    "f1.desc": "Học theo lộ trình bài bản từ A1 đến B2 với truyện và bài viết có phần đọc tiếng Đức.",
    "f1.b1": "Tô sáng âm thanh đồng bộ từng từ và điều chỉnh tốc độ phát",
    "f1.b2": "Chế độ <strong>«Nghe trước»</strong> để luyện tai trước khi hiện văn bản",
    "f1.b3": "Chế độ <strong>«Nhập vai nhân vật»</strong> để lần lượt nói trong các đoạn hội thoại của truyện",
    "f1.b4": "Bản dịch câu và câu đố kiểm tra hiểu bài ở cuối mỗi chương",
    "f1.b5": "<strong>Bắt đầu từ con số không:</strong> lộ trình học từng bước từ A1 đến B2 với các bài học ngắn",
    "f2.badge": "BÀI HỌC VIDEO & SHORTS",
    "f2.title": "Video tương tác & Shorts",
    "f2.desc": "Xem tập tương tác <em>Brief im falschen Kasten</em> (Tim & Lea, A2) và các clip Shorts dọc, hoặc chuyển sang chế độ <strong>«Học như một bài học»</strong> với điểm kiểm tra theo từng cảnh.",
    "f2.b1": "Câu hỏi hiểu bài tương tác tự động tạm dừng ở cuối mỗi cảnh",
    "f2.b2": "Chạm vào bất kỳ từ nào trong phụ đề video để mở thẻ từ điển của từ đó",
    "f2.b3": "Bài học <strong>Shorts</strong> dọc kèm câu đố ngắn nhanh",
    "f2.b4": "<strong>Cuộc sống ở Đức:</strong> các tình huống hằng ngày với hội thoại, bài tập và nhập vai",
    "f3.badge": "TỪ ĐIỂN THÔNG MINH & SRS",
    "f3.title": "Sổ từ vựng theo ngữ cảnh",
    "f3.desc": "Mạo từ của danh từ (<em>der/die/das</em>), số nhiều và cách chia động từ nằm ngay trong tầm tay. Mỗi từ đã lưu giữ lại các câu trong truyện và video nơi bạn gặp từ đó.",
    "f3.statPill": "TỪ ĐIỂN ÂM THANH",
    "f3.statHighlight": "Kho từ vựng của Lernfino gồm âm thanh từng từ, hướng dẫn mạo từ, số nhiều và ví dụ thực tế từ các truyện A1 đến B2.",
    "f3.b1": "Thuật toán lặp lại ngắt quãng (SRS) để ôn tập hằng ngày có hệ thống",
    "f3.b2": "Xem ngữ cảnh truyện đã lưu ngay trên thẻ ghi nhớ của bạn",
    "f3.b3": "Ghi chú ngữ pháp rõ ràng, dễ hiểu cho người học",
    "f3.b4": "<strong>Bộ luyện ngữ pháp:</strong> mạo từ, cách và giới từ, đặt câu và động từ",
    "f3.b5": "<strong>Giao diện 15 ngôn ngữ:</strong> dùng ứng dụng bằng ngôn ngữ của chính bạn",
    "f4.badge": "LUYỆN TẬP THEO ĐỊNH DẠNG GOETHE & ÖSD",
    "f4.title": "Luyện tập theo định dạng thi Goethe/ÖSD",
    "f4.desc": "Bài thi thử Hören và Lesen có tính giờ theo định dạng Goethe/ÖSD từ A1 đến B2, bộ bài tập, bài viết và bộ bài nói, kèm phản hồi AI tùy chọn (cần có sự đồng ý rõ ràng của người từ 18 tuổi trở lên).",
    "f4.b1": "<strong>Bài thi thử Hören & Lesen:</strong> bài thi Hören và Lesen có tính giờ từ A1 đến B2, điều hướng theo từng bước và nhảy tới đoạn âm thanh chứa đáp án",
    "f4.b2": "<strong>Bài Schreiben & Sprechen:</strong> bài viết Schreiben và bộ bài nói Sprechen kèm bài mẫu và chấm điểm AI tùy chọn cho người từ 18 tuổi trở lên (cần đồng ý rõ ràng, theo giới hạn của gói)",
    "f4.b3": "<strong>Bộ bài tập thi:</strong> các bộ từ A1 đến B2 bao gồm Grammatik, Hören, Lesen và Wortschatz",
    "f4.b4": "<strong>Chế độ thi & chế độ học:</strong> luyện tập với đồng hồ theo định dạng hoặc học thoải mái theo thiết lập riêng",
    "f4.b5": "<strong>8 bài thi thử đầy đủ & bộ bài tập định dạng telc:</strong> tám bài thi thử đầy đủ theo định dạng Goethe/ÖSD cùng các bộ bài tập độc lập theo định dạng telc",
    "f4.disclaimer": "* Không phải tài liệu thi chính thức của Goethe-Institut, ÖSD hay telc gGmbH. Luyện tập độc lập theo định dạng thi; không cam kết bất kỳ kết quả thi nào.",
    "how.eyebrow": "LỘ TRÌNH HỌC HẰNG NGÀY",
    "how.title": "Thói quen học nhẹ nhàng mỗi ngày cùng Fino",
    "how.s1Title": "Chọn cấp độ, đọc và nghe",
    "how.s1Desc": "Tiếp tục bài học hoặc truyện từ bảng «Hôm nay». Theo dõi giọng Đức rõ ràng từng từ và dễ dàng chạm vào những từ chưa biết.",
    "how.s2Title": "Xem tập phim & ôn bằng SRS",
    "how.s2Desc": "Trả lời câu hỏi kiểm tra cảnh trong bài học video và củng cố các từ đã lưu bằng thẻ lặp lại ngắt quãng hằng ngày của Fino.",
    "how.s3Title": "Luyện tập theo định dạng thi",
    "how.s3Desc": "Làm các bài thi thử Hören và Lesen cùng bộ bài tập A1–C1 theo định dạng Goethe/ÖSD (luyện tập độc lập, không phải tài liệu thi chính thức).",
    "yt.brand": "LERNFINO TRÊN YOUTUBE · @LernfinoDeutsch",
    "yt.title": "Học tiếng Đức trên kênh YouTube của chúng tôi",
    "yt.subtitle": "Xem và nghe các video luyện tập độc lập theo định dạng Goethe/ÖSD, truyện hoạt hình và các bài học thực hành ngắn.",
    "yt.p1Title": "Luyện tập theo định dạng Goethe & ÖSD:",
    "yt.p1Desc": "Luyện tập qua video có tính giờ theo định dạng thi Hören và Sprechen từ A1 đến B2, có đồng hồ đếm ngược và phần giải thích kèm mốc thời gian chỉ ra vị trí đáp án.",
    "yt.p2Title": "Truyện hoạt hình tiếng Đức:",
    "yt.p2Desc": "Những cảnh đời thường với Tim & Lea cùng các nhân vật khác, giọng đọc tiếng Đức rõ ràng và phụ đề nhiều ngôn ngữ:",
    "yt.p3Title": "Shorts & mẹo mỗi ngày:",
    "yt.p3Desc": "Clip ngắn về mạo từ (der/die/das), lỗi thường gặp khi thi và các mẫu câu hằng ngày.",
    "yt.btn": "Ghé thăm kênh YouTube của chúng tôi",
    "yt.ctaNote": "Phụ đề nhiều ngôn ngữ · Luyện tập độc lập",
    "yt.disclaimer": "* Luyện tập độc lập theo định dạng thi; không phải tài liệu chính thức và không liên kết hay được bảo trợ bởi Goethe-Institut, ÖSD hoặc telc gGmbH.",
    "launch.eyebrow": "THÔNG BÁO RA MẮT",
    "launch.title": "Hãy là người đầu tiên biết khi ra mắt!",
    "launch.desc": "Lernfino kết hợp truyện âm thanh theo cấp độ, bài học video tương tác, từ điển ngữ cảnh và luyện tập độc lập theo định dạng thi. Gói miễn phí có giới hạn sử dụng hằng ngày và sẽ được gỡ bỏ khi đăng ký gói trả phí.",
    "launch.card1Tag": "A1 · A2 · B1 · B2",
    "launch.card1Title": "Truyện & bài đọc theo cấp độ",
    "launch.card1Desc": "Truyện từ A1 đến B2 với cách phát âm tiếng Đức rõ ràng.",
    "launch.card2Tag": "Luyện tập tương tác",
    "launch.card2Title": "Tập video & Shorts",
    "launch.card2Desc": "Tập video tương tác có điểm kiểm tra theo cảnh và câu đố ngắn trong Shorts.",
    "launch.card3Tag": "Định dạng thi · A1–C1",
    "launch.card3Title": "Luyện tập theo định dạng Goethe & ÖSD",
    "launch.card3Desc": "Bài thi thử Hören & Lesen, bộ bài tập A1–C1, bài viết và bài nói (độc lập).",
    "launch.card4Tag": "Từ điển âm thanh · A1–C1",
    "launch.card4Title": "Từ điển ngữ cảnh & SRS",
    "launch.card4Desc": "Âm thanh từng từ, hướng dẫn mạo từ và SRS.",
    "launch.vipNotice": "<strong>Ưu đãi ra mắt đặc biệt:</strong> thành viên trong danh sách chờ sẽ nhận ưu đãi ra mắt đặc biệt cho lần đăng ký gói đầu tiên. Mức giảm, thời hạn và cách sử dụng sẽ được công bố trên trang này và qua email trước khi ra mắt. Gói miễn phí có giới hạn sử dụng hằng ngày và sẽ được gỡ bỏ khi đăng ký gói trả phí.",
    "launch.formTitle": "Thông báo ra mắt",
    "launch.formSub": "Thành viên trong danh sách chờ sẽ nhận ưu đãi ra mắt đặc biệt cho lần đăng ký gói đầu tiên. Mức giảm, thời hạn và cách sử dụng sẽ được công bố trên trang này và qua email trước khi ra mắt. Không spam; có thể hủy đăng ký bất cứ lúc nào.",
    "launch.emailLabel": "Địa chỉ email của bạn",
    "launch.emailPlaceholder": "ban@example.com",
    "launch.consentHtml": "Tôi đồng ý nhận email từ Lernfino về thông báo ra mắt, cập nhật sản phẩm và ưu đãi ra mắt. Tôi có thể hủy đăng ký bất cứ lúc nào. Xem <a href=\"{privacyUrl}\">Chính sách quyền riêng tư</a> của chúng tôi.",
    "launch.consentError": "Vui lòng đánh dấu ô đồng ý để nhận thông tin về ra mắt, sản phẩm và ưu đãi ra mắt.",
    "launch.levelLabel": "Cấp độ tiếng Đức bạn hướng tới",
    "launch.optA1": "A1 — Sơ cấp (Anfänger)",
    "launch.optA2": "A2 — Cơ bản (Grundlagen)",
    "launch.optB1": "B1 — Trung cấp / Chứng chỉ (Mittelstufe)",
    "launch.optB2": "B2 — Trung cấp cao (Gute Mittelstufe)",
    "launch.submitBtn": "Báo cho tôi khi ra mắt 🦊",
    "launch.pendingMsg": "Đang xác nhận đăng ký của bạn với máy chủ...",
    "launch.successMsg": "Đã xác nhận! Fino đã lưu email của bạn ({email}) vào danh sách chờ ra mắt. Chúng tôi sẽ báo cho bạn khi ứng dụng ra mắt.",
    "launch.duplicateMsg": "Yêu cầu của bạn với địa chỉ này đã được ghi nhận. Sẽ không gửi thông báo trùng lặp.",
    "launch.errorMsg": "Hiện chưa thể xác nhận đăng ký ({reason}). Email của bạn vẫn được giữ lại — vui lòng thử lại.",
    "launch.retryBtn": "Thử lại",
    "launch.unsubscribeHtml": "Cần hủy đăng ký hoặc xóa mục của bạn khỏi danh sách chờ? <a href=\"mailto:support@lernfino.com?subject=Lernfino%20Waitlist%20Unsubscribe\">Hủy đăng ký / support@lernfino.com</a>",
    "footer.tagline": "Một trang ấm áp mở ra tiếng Đức. Sắp có trên iOS và Android (bản web sắp có).",
    "footer.rights": "Bảo lưu mọi quyền.",
    "footer.toolsLabel": "Công cụ học tập:",
    "footer.toolCalc": "Máy tính điểm Goethe/ÖSD",
    "footer.toolCounter": "Bộ đếm từ Schreiben",
    "footer.toolLevel": "Bài kiểm tra trình độ A1–B2",
    "footer.privacy": "Chính sách quyền riêng tư",
    "footer.terms": "Điều khoản dịch vụ",
    "footer.support": "Hỗ trợ & Câu hỏi thường gặp",
    "footer.deleteAccount": "Xóa tài khoản",
    "footer.imprint": "Thông tin pháp lý",
    "footer.pricing": "Bảng giá",
    "footer.refund": "Chính sách hoàn tiền",
    "footer.contact": "Liên hệ: support@lernfino.com",
    "footer.disclaimer": "Goethe-Zertifikat, ÖSD và telc là nhãn hiệu của các chủ sở hữu tương ứng. Lernfino là nền tảng học tập độc lập và không phải tài liệu chính thức của Goethe-Institut, ÖSD hay telc gGmbH."
  },
  id: {
    "pageTitle": "Lernfino — Sedikit bahasa Jerman di setiap halaman bersama Fino | Segera hadir",
    "nav.demo": "Demo langsung",
    "nav.features": "Apa isinya?",
    "nav.how": "Cara kerja",
    "nav.channel": "YouTube",
    "nav.launch": "Status peluncuran",
    "nav.tools": "Alat belajar",
    "nav.cta": "Beri tahu saya",
    "nav.compare": "Sudah ada di aplikasi",
    "compare.eyebrow": "SUDAH ADA DI APLIKASI HARI INI",
    "compare.title": "Yang ditawarkan Lernfino hari ini",
    "compare.subtitle": "Semua fitur di bawah ini sudah ada di Lernfino: unit jalur belajar A1–C1, cerita audio per level, kamus kontekstual, dan latihan independen dalam format Goethe/ÖSD.",
    "compare.c1Title": "Cerita per level (A1–C1)",
    "compare.c1Desc": "Versi cerita dari A1 sampai B2 dengan sorotan yang sinkron kata demi kata, terjemahan kalimat, dan kuis pemahaman.",
    "compare.c2Title": "Setiap kalimat dan kata ada audionya",
    "compare.c2Desc": "File audio kata, narasi cerita, dan trek mendengarkan dengan kecepatan putar yang dapat diatur serta mode «Dengarkan dulu».",
    "compare.c3Title": "Kamus kontekstual & SRS",
    "compare.c3Desc": "Ketuk kata apa pun di cerita atau transkrip video untuk melihat artikel (der/die/das), bentuk jamak, dan catatan tata bahasa, lalu ulangi kata yang disimpan dengan pengulangan berjarak.",
    "compare.c4Title": "Video interaktif & unit jalur belajar",
    "compare.c4Desc": "Unit terstruktur dari A1 sampai B2, video interaktif dengan titik cek per adegan, pelajaran Shorts, serta alat untuk artikel, angka, dan kesalahan.",
    "compare.c5Title": "Latihan format Goethe & ÖSD",
    "compare.c5Desc": "Ujian latihan Hören dan Lesen berwaktu, set latihan, tugas Schreiben, dan set Sprechen. Format latihan independen; bukan materi resmi Goethe-Institut atau ÖSD.",
    "compare.c6Title": "Mulai gratis · Paket berbayar lewat toko aplikasi",
    "compare.c6Desc": "Mulai gratis dengan cerita A1 dan bab contoh A2–B2; paket gratis memiliki batas penggunaan harian yang dihapus dengan berlangganan.",
    "hero.badge": "SEGERA HADIR · iOS & Android (versi web segera hadir)",
    "hero.title": "Sedikit <span class=\"highlight-gold\">bahasa Jerman</span> di setiap halaman bersama Fino. Langkah kecil, cerita besar.",
    "hero.subtitle": "Belajar bahasa Jerman dengan cerita audio per level (A1–C1), episode video interaktif, kamus kontekstual sekali ketuk, serta ujian latihan dan set latihan independen dalam format Goethe/ÖSD. Mulai gratis; paket gratis memiliki batas penggunaan harian yang dihapus dengan berlangganan.",
    "hero.ctaPrimary": "Beri tahu saya saat peluncuran",
    "hero.ctaSecondary": "Coba demo interaktif",
    "hero.stat1Num": "A1–C1",
    "hero.stat1Label": "Kamus audio",
    "hero.stat1Sub": "Kamus kontekstual dengan audio kata",
    "hero.stat2Num": "A1–C1",
    "hero.stat2Label": "Ratusan modul sesuai format ujian resmi",
    "hero.stat2Sub": "Persiapan independen untuk Goethe, telc, ÖSD, DTZ, telc C1 Hochschule dan TestDaF",
    "hero.stat3Num": "Format",
    "hero.stat3Label": "Format Goethe & ÖSD",
    "hero.stat3Sub": "Ujian latihan Hören & Lesen (independen)",
    "hero.floatLevels": "Cerita per level",
    "hero.floatVideoTitle": "Video interaktif",
    "hero.floatVideoSub": "Episode interaktif · Shorts",
    "hero.floatDictTitle": "der Brief · <span class=\"muted-inline\">die Briefe</span>",
    "hero.floatDict": "Kamus sekali ketuk",
    "hero.floatExamTitle": "Format Goethe & ÖSD",
    "hero.floatExam": "Hören · Lesen (independen)",
    "store.soon": "Segera hadir",
    "store.web": "Versi web",
    "demo.eyebrow": "PRATINJAU APLIKASI INTERAKTIF",
    "demo.title": "Rasakan sekarang cara kerja Lernfino",
    "demo.subtitle": "Ganti level CEFR (A1–B2) pada kalimat cerita di bawah, ketuk kata apa pun untuk melihat kartu tata bahasa kontekstualnya, atau dengarkan audio bahasa Jerman.",
    "demo.storyTag": "CERITA & EPISODE VIDEO",
    "demo.modeRead": "Membaca dengan sorotan sinkron",
    "demo.modeListenFirst": "🎧 Mode Dengarkan dulu",
    "demo.modeRoleplay": "🎭 Karakter bermain peran",
    "demo.listenBtn": "Dengarkan kalimat",
    "demo.tapHint": "Tips: setiap kata dalam kalimat bisa diketuk. Ketuk satu kata untuk langsung melihat artikel, catatan tata bahasa, dan pengucapan bahasa Jermannya.",
    "demo.dictHeader": "KAMUS KONTEKSTUAL & TATA BAHASA",
    "demo.grammarTitle": "Catatan tata bahasa & konteks:",
    "demo.exampleTitle": "KALIMAT CONTOH",
    "demo.saveBtn": "Tambahkan ke kosakata saya (SRS)",
    "demo.savedBtn": "✓ Tersimpan di kosakata SRS",
    "demo.listenWord": "Dengarkan",
    "features.eyebrow": "ADA APA DI DALAM LERNFINO?",
    "features.title": "Ekosistem lengkap untuk belajar bahasa Jerman",
    "features.subtitle": "Cerita bacaan bertingkat, pelajaran video interaktif, kamus kontekstual, dan latihan format ujian Goethe/ÖSD dalam satu aplikasi.",
    "f1.badge": "PERPUSTAKAAN BERTINGKAT A1 · A2 · B1 · B2",
    "f1.title": "Cerita & buku audio per level",
    "f1.desc": "Ikuti jalur belajar terstruktur dari A1 hingga B2 dengan cerita dan artikel bernarasi bahasa Jerman.",
    "f1.b1": "Sorotan audio sinkron kata demi kata dan pengaturan kecepatan putar",
    "f1.b2": "Mode <strong>«Dengarkan dulu»</strong> untuk melatih telinga sebelum teks ditampilkan",
    "f1.b3": "Mode <strong>«Karakter bermain peran»</strong> untuk bergiliran berbicara dalam dialog cerita",
    "f1.b4": "Terjemahan kalimat dan kuis pemahaman di akhir bab",
    "f1.b5": "<strong>Mulai dari nol:</strong> jalur belajar langkah demi langkah dari A1 sampai B2 dengan pelajaran singkat",
    "f2.badge": "PELAJARAN VIDEO & SHORTS",
    "f2.title": "Video interaktif & Shorts",
    "f2.desc": "Tonton episode interaktif <em>Brief im falschen Kasten</em> (Tim & Lea, A2) dan klip Shorts vertikal, atau beralih ke mode <strong>«Belajar sebagai pelajaran»</strong> dengan titik cek adegan demi adegan.",
    "f2.b1": "Pertanyaan pemahaman interaktif yang berhenti otomatis di akhir adegan",
    "f2.b2": "Ketuk kata apa pun di transkrip video untuk membuka kartu kamusnya",
    "f2.b3": "Pelajaran <strong>Shorts</strong> vertikal dengan kuis mini yang cepat",
    "f2.b4": "<strong>Hidup di Jerman:</strong> skenario sehari-hari dengan dialog, latihan, dan bermain peran",
    "f3.badge": "KAMUS PINTAR & SRS",
    "f3.title": "Buku kosakata kontekstual",
    "f3.desc": "Artikel kata benda (<em>der/die/das</em>), bentuk jamak, dan konjugasi kata kerja ada di ujung jari. Setiap kata yang disimpan menyimpan kalimat cerita dan video tempat Anda menemukannya.",
    "f3.statPill": "KAMUS AUDIO",
    "f3.statHighlight": "Arsip kosakata Lernfino mencakup audio kata, panduan artikel, bentuk jamak, dan contoh nyata dari cerita A1 sampai B2.",
    "f3.b1": "Algoritma pengulangan berjarak (SRS) untuk ulasan harian yang terstruktur",
    "f3.b2": "Lihat konteks cerita yang disimpan langsung di kartu hafalan Anda",
    "f3.b3": "Catatan tata bahasa yang jelas dan ramah bagi pembelajar",
    "f3.b4": "<strong>Pelatih tata bahasa:</strong> artikel, kasus & preposisi, penyusunan kalimat, dan kata kerja",
    "f3.b5": "<strong>Antarmuka 15 bahasa:</strong> gunakan aplikasi dalam bahasa Anda sendiri",
    "f4.badge": "LATIHAN FORMAT GOETHE & ÖSD",
    "f4.title": "Latihan format ujian Goethe/ÖSD",
    "f4.desc": "Ujian latihan Hören dan Lesen berwaktu dalam format Goethe/ÖSD dari A1 sampai B2, set latihan, tugas menulis, dan set berbicara, plus umpan balik AI opsional (perlu persetujuan eksplisit dari orang dewasa berusia 18 tahun ke atas).",
    "f4.b1": "<strong>Ujian latihan Hören & Lesen:</strong> ujian Hören dan Lesen berwaktu dari A1 sampai B2 dengan navigasi langkah demi langkah dan lompatan ke bagian audio yang memuat jawaban",
    "f4.b2": "<strong>Tugas Schreiben & Sprechen:</strong> tugas menulis Schreiben dan set berbicara Sprechen dengan teks contoh serta penilaian AI opsional untuk usia 18 tahun ke atas (dengan persetujuan eksplisit, sesuai batas paket)",
    "f4.b3": "<strong>Set latihan ujian:</strong> set A1 sampai B2 yang mencakup Grammatik, Hören, Lesen, dan Wortschatz",
    "f4.b4": "<strong>Mode ujian & mode belajar:</strong> berlatih dengan pengatur waktu format atau belajar bebas sesuai pengaturan Anda sendiri",
    "f4.b5": "<strong>8 ujian latihan lengkap & set format telc:</strong> delapan ujian latihan lengkap dalam format Goethe/ÖSD plus set latihan independen dalam format telc",
    "f4.disclaimer": "* Bukan materi ujian resmi Goethe-Institut, ÖSD, atau telc gGmbH. Latihan independen dalam format ujian; tidak menjanjikan hasil ujian apa pun.",
    "how.eyebrow": "ALUR BELAJAR HARIAN",
    "how.title": "Rutinitas harian yang tenang bersama Fino",
    "how.s1Title": "Pilih level, baca & dengarkan",
    "how.s1Desc": "Lanjutkan unit atau cerita Anda dari dasbor «Hari Ini». Ikuti audio bahasa Jerman yang jelas kata demi kata dan ketuk kata yang belum dikenal dengan mudah.",
    "how.s2Title": "Tonton episode & ulas dengan SRS",
    "how.s2Desc": "Jawab pertanyaan cek adegan di pelajaran video dan perkuat kata yang disimpan dengan kartu pengulangan berjarak harian dari Fino.",
    "how.s3Title": "Berlatih dalam format ujian",
    "how.s3Desc": "Kerjakan ujian latihan Hören dan Lesen serta set latihan A1–C1 dalam format Goethe/ÖSD (latihan independen, bukan materi ujian resmi).",
    "yt.brand": "LERNFINO DI YOUTUBE · @LernfinoDeutsch",
    "yt.title": "Belajar bahasa Jerman di kanal YouTube kami",
    "yt.subtitle": "Tonton dan dengarkan video latihan independen format Goethe/ÖSD, cerita animasi, dan pelajaran praktis singkat.",
    "yt.p1Title": "Latihan format Goethe & ÖSD:",
    "yt.p1Desc": "Latihan video berwaktu dalam format ujian Hören dan Sprechen A1–B2 dengan hitung mundur dan pembahasan bertanda waktu tempat jawaban berada.",
    "yt.p2Title": "Cerita animasi bahasa Jerman:",
    "yt.p2Desc": "Adegan sehari-hari bersama Tim & Lea dan tokoh cerita lainnya, dengan narasi bahasa Jerman yang jelas dan subtitle multibahasa:",
    "yt.p3Title": "Shorts & tips harian:",
    "yt.p3Desc": "Klip pendek tentang artikel (der/die/das), kesalahan umum dalam ujian, dan frasa sehari-hari.",
    "yt.btn": "Kunjungi kanal YouTube kami",
    "yt.ctaNote": "Subtitle multibahasa · Latihan independen",
    "yt.disclaimer": "* Latihan independen dalam format ujian; bukan materi resmi dan tidak berafiliasi atau didukung oleh Goethe-Institut, ÖSD, maupun telc gGmbH.",
    "launch.eyebrow": "PEMBERITAHUAN PELUNCURAN",
    "launch.title": "Jadilah yang pertama tahu saat peluncuran!",
    "launch.desc": "Lernfino menyatukan cerita audio per level, pelajaran video interaktif, kamus kontekstual, dan latihan independen dalam format ujian. Paket gratis memiliki batas penggunaan harian yang dihapus dengan berlangganan.",
    "launch.card1Tag": "A1 · A2 · B1 · B2",
    "launch.card1Title": "Cerita & bacaan per level",
    "launch.card1Desc": "Cerita A1 sampai B2 dengan pengucapan bahasa Jerman yang jelas.",
    "launch.card2Tag": "Latihan interaktif",
    "launch.card2Title": "Episode video & Shorts",
    "launch.card2Desc": "Episode video interaktif dengan titik cek per adegan dan kuis mini di Shorts.",
    "launch.card3Tag": "Format ujian · A1–C1",
    "launch.card3Title": "Latihan format Goethe & ÖSD",
    "launch.card3Desc": "Ujian latihan Hören & Lesen, set latihan A1–C1, tugas menulis & berbicara (independen).",
    "launch.card4Tag": "Kamus audio · A1–C1",
    "launch.card4Title": "Kamus kontekstual & SRS",
    "launch.card4Desc": "Audio kata, panduan artikel, dan SRS.",
    "launch.vipNotice": "<strong>Diskon peluncuran spesial:</strong> anggota daftar tunggu akan mendapat diskon peluncuran spesial untuk langganan pertama mereka. Besar diskon, durasi, dan cara menukarkannya akan diumumkan di halaman ini dan lewat email sebelum peluncuran. Paket gratis memiliki batas penggunaan harian yang dihapus dengan berlangganan.",
    "launch.formTitle": "Pemberitahuan peluncuran",
    "launch.formSub": "Anggota daftar tunggu akan mendapat diskon peluncuran spesial untuk langganan pertama mereka. Besar diskon, durasi, dan cara menukarkannya akan diumumkan di halaman ini dan lewat email sebelum peluncuran. Tanpa spam; berhenti berlangganan kapan saja.",
    "launch.emailLabel": "Alamat email Anda",
    "launch.emailPlaceholder": "anda@example.com",
    "launch.consentHtml": "Saya setuju menerima email dari Lernfino berisi pengumuman peluncuran, pembaruan produk, dan diskon peluncuran. Saya dapat berhenti berlangganan kapan saja. Lihat <a href=\"{privacyUrl}\">Kebijakan Privasi</a> kami.",
    "launch.consentError": "Centang kotak persetujuan untuk menerima kabar peluncuran, produk, dan diskon peluncuran.",
    "launch.levelLabel": "Level bahasa Jerman yang Anda tuju",
    "launch.optA1": "A1 — Pemula (Anfänger)",
    "launch.optA2": "A2 — Dasar (Grundlagen)",
    "launch.optB1": "B1 — Menengah / Sertifikat (Mittelstufe)",
    "launch.optB2": "B2 — Menengah atas (Gute Mittelstufe)",
    "launch.submitBtn": "Beri tahu saya saat peluncuran 🦊",
    "launch.pendingMsg": "Mengonfirmasi pendaftaran Anda ke server...",
    "launch.successMsg": "Terkonfirmasi! Fino telah menyimpan email Anda ({email}) di daftar tunggu peluncuran. Kami akan memberi tahu Anda saat aplikasi diluncurkan.",
    "launch.duplicateMsg": "Permintaan Anda untuk alamat ini sudah tercatat. Tidak akan ada pemberitahuan ganda.",
    "launch.errorMsg": "Pendaftaran belum dapat dikonfirmasi saat ini ({reason}). Email Anda tetap tersimpan — silakan coba lagi.",
    "launch.retryBtn": "Coba lagi",
    "launch.unsubscribeHtml": "Perlu berhenti berlangganan atau menghapus entri daftar tunggu Anda? <a href=\"mailto:support@lernfino.com?subject=Lernfino%20Waitlist%20Unsubscribe\">Berhenti berlangganan / support@lernfino.com</a>",
    "footer.tagline": "Halaman hangat yang membuka pintu ke bahasa Jerman. Segera hadir di iOS dan Android (web segera hadir).",
    "footer.rights": "Semua hak dilindungi.",
    "footer.toolsLabel": "Alat belajar:",
    "footer.toolCalc": "Kalkulator skor Goethe/ÖSD",
    "footer.toolCounter": "Penghitung kata Schreiben",
    "footer.toolLevel": "Tes level A1–B2",
    "footer.privacy": "Kebijakan Privasi",
    "footer.terms": "Ketentuan Layanan",
    "footer.support": "Bantuan & FAQ",
    "footer.deleteAccount": "Hapus akun",
    "footer.imprint": "Informasi hukum",
    "footer.pricing": "Harga",
    "footer.refund": "Kebijakan Pengembalian Dana",
    "footer.contact": "Kontak: support@lernfino.com",
    "footer.disclaimer": "Goethe-Zertifikat, ÖSD, dan telc adalah merek dagang dari pemiliknya masing-masing. Lernfino adalah platform belajar independen dan bukan materi resmi Goethe-Institut, ÖSD, atau telc gGmbH."
  },
  zh: {
    "pageTitle": "Lernfino — 和 Fino 一起，每一页学一点德语 | 即将上线",
    "nav.demo": "在线演示",
    "nav.features": "里面有什么？",
    "nav.how": "使用方式",
    "nav.channel": "YouTube",
    "nav.launch": "上线进度",
    "nav.tools": "学习工具",
    "nav.cta": "上线时通知我",
    "nav.compare": "应用内已有功能",
    "compare.eyebrow": "今天已在应用中",
    "compare.title": "Lernfino 目前提供的内容",
    "compare.subtitle": "以下功能今天都已内置于 Lernfino：A1–C1 学习路径单元、分级音频故事、语境词典，以及 Goethe/ÖSD 格式的独立练习。",
    "compare.c1Title": "分级故事（A1–C1）",
    "compare.c1Desc": "A1 到 B2 的分级故事版本，配有逐词同步高亮、句子翻译和理解测验。",
    "compare.c2Title": "每个句子和单词都有音频",
    "compare.c2Desc": "单词音频、故事朗读和听力音轨，支持调节播放速度，并提供“先听后看”模式。",
    "compare.c3Title": "语境词典与 SRS",
    "compare.c3Desc": "点按故事或视频字幕中的任意单词，即可查看冠词（der/die/das）、复数和语法说明，并用间隔重复复习已收藏的单词。",
    "compare.c4Title": "互动视频与路径单元",
    "compare.c4Desc": "A1 到 B2 的结构化学习单元、带场景检查点的互动视频、Shorts 短课，以及冠词、数字和错题工具。",
    "compare.c5Title": "Goethe 与 ÖSD 格式练习",
    "compare.c5Desc": "限时的 Hören 与 Lesen 模拟考试、练习集、Schreiben 写作任务和 Sprechen 口语题组。独立的练习格式；并非 Goethe-Institut 或 ÖSD 的官方材料。",
    "compare.c6Title": "免费开始 · 通过应用商店订阅付费方案",
    "compare.c6Desc": "可免费学习 A1 故事和 A2–B2 的试读章节；免费方案有每日使用限额，订阅后即可解除。",
    "hero.badge": "即将上线 · iOS 与 Android（网页版即将推出）",
    "hero.title": "和 Fino 一起，每一页学一点<span class=\"highlight-gold\">德语</span>。小步前进，大故事相伴。",
    "hero.subtitle": "通过分级音频故事（A1–C1）、互动视频剧集、点一下即可查询的语境词典，以及 Goethe/ÖSD 格式的独立模拟考试和练习集学习德语。免费开始；免费方案有每日使用限额，订阅后即可解除。",
    "hero.ctaPrimary": "上线时通知我",
    "hero.ctaSecondary": "试用互动演示",
    "hero.stat1Num": "A1–C1",
    "hero.stat1Label": "音频词典",
    "hero.stat1Sub": "带单词音频的语境词典",
    "hero.stat2Num": "A1–C1",
    "hero.stat2Label": "数百个按官方考试题型编排的练习模块",
    "hero.stat2Sub": "独立备考，覆盖 Goethe、telc、ÖSD、DTZ、telc C1 Hochschule 和 TestDaF",
    "hero.stat3Num": "格式",
    "hero.stat3Label": "Goethe 与 ÖSD 格式",
    "hero.stat3Sub": "Hören 与 Lesen 模拟考试（独立）",
    "hero.floatLevels": "分级故事",
    "hero.floatVideoTitle": "互动视频",
    "hero.floatVideoSub": "互动剧集 · Shorts",
    "hero.floatDictTitle": "der Brief · <span class=\"muted-inline\">die Briefe</span>",
    "hero.floatDict": "点一下即可查词",
    "hero.floatExamTitle": "Goethe 与 ÖSD 格式",
    "hero.floatExam": "Hören · Lesen（独立）",
    "store.soon": "即将上线",
    "store.web": "网页版",
    "demo.eyebrow": "应用互动预览",
    "demo.title": "马上体验 Lernfino 如何运作",
    "demo.subtitle": "在下方的故事句子中切换 CEFR 等级（A1–B2），点按任意单词查看它的语境语法卡片，或收听德语音频。",
    "demo.storyTag": "故事与视频剧集",
    "demo.modeRead": "同步高亮阅读",
    "demo.modeListenFirst": "🎧 先听后看模式",
    "demo.modeRoleplay": "🎭 角色扮演",
    "demo.listenBtn": "听这个句子",
    "demo.tapHint": "提示：句子中的每个单词都可以点按。点一下单词，即可立即看到它的冠词、语法说明和德语发音。",
    "demo.dictHeader": "语境词典与语法",
    "demo.grammarTitle": "语法与语境说明：",
    "demo.exampleTitle": "例句",
    "demo.saveBtn": "加入我的词汇本（SRS）",
    "demo.savedBtn": "✓ 已保存到 SRS 词汇本",
    "demo.listenWord": "听发音",
    "features.eyebrow": "LERNFINO 里有什么？",
    "features.title": "学习德语的完整体系",
    "features.subtitle": "分级阅读故事、互动视频课、语境词典，以及 Goethe/ÖSD 考试格式练习，全部集中在一个应用里。",
    "f1.badge": "A1 · A2 · B1 · B2 分级书库",
    "f1.title": "分级音频故事与图书",
    "f1.desc": "沿着系统化的 A1–C1 学习路径循序渐进，阅读配有德语朗读的分级故事和文章。",
    "f1.b1": "逐词同步的音频高亮，可调节播放速度",
    "f1.b2": "<strong>“先听后看”</strong>模式：先训练耳朵，再显示文字",
    "f1.b3": "<strong>“角色扮演”</strong>模式：在故事对话中轮流开口",
    "f1.b4": "句子翻译，以及每章结尾的理解测验",
    "f1.b5": "<strong>从零开始：</strong>A1 到 B2 循序渐进的学习路径，搭配简短课程",
    "f2.badge": "视频课程与 SHORTS",
    "f2.title": "互动视频与 Shorts",
    "f2.desc": "观看互动剧集 <em>Brief im falschen Kasten</em>（Tim 和 Lea，A2）与竖屏 Shorts 短片，或切换到<strong>“当作课程学习”</strong>模式，逐场景完成检查点。",
    "f2.b1": "互动理解问题会在场景结束时自动暂停",
    "f2.b2": "点按视频字幕中的任意单词，即可打开它的词典卡片",
    "f2.b3": "竖屏 <strong>Shorts</strong> 课程，配有快速小测验",
    "f2.b4": "<strong>在德国的生活：</strong>日常场景，配有对话、练习和角色扮演",
    "f3.badge": "智能词典与 SRS",
    "f3.title": "语境词汇本",
    "f3.desc": "名词冠词（<em>der/die/das</em>）、复数和动词变位触手可及。每个收藏的单词都会保留你遇到它的故事和视频句子。",
    "f3.statPill": "音频词典",
    "f3.statHighlight": "Lernfino 的词汇库包含单词音频、冠词指南、复数形式，以及来自 A1 到 B2 故事的真实例句。",
    "f3.b1": "间隔重复算法（SRS），帮助你有条理地每日复习",
    "f3.b2": "直接在闪卡上查看已收藏的故事语境",
    "f3.b3": "清晰、对学习者友好的语法说明",
    "f3.b4": "<strong>语法训练器：</strong>冠词、格与介词、句子构建和动词",
    "f3.b5": "<strong>15 种界面语言：</strong>用你自己的语言使用应用",
    "f4.badge": "GOETHE 与 ÖSD 格式练习",
    "f4.title": "Goethe/ÖSD 考试格式练习",
    "f4.desc": "A1 到 B2 的 Goethe/ÖSD 格式限时 Hören 与 Lesen 模拟考试、练习集、写作任务和口语题组，另可选用 AI 反馈（须经 18 岁及以上成年人明确同意）。",
    "f4.b1": "<strong>Hören 与 Lesen 模拟考试：</strong>A1 到 B2 的限时 Hören 与 Lesen 考试，支持分步导航，并可跳转到音频中的答案位置",
    "f4.b2": "<strong>Schreiben 与 Sprechen 任务：</strong>Schreiben 写作任务和 Sprechen 口语题组，附范文，并可为 18 岁及以上用户提供可选的 AI 评估（须明确同意，并受方案限额约束）",
    "f4.b3": "<strong>考试练习集：</strong>A1 到 B2 的练习集，涵盖 Grammatik、Hören、Lesen 和 Wortschatz",
    "f4.b4": "<strong>考试模式与学习模式：</strong>按考试格式计时练习，或按自己的设置自由学习",
    "f4.b5": "<strong>8 套完整模拟考试与 telc 格式练习集：</strong>八套完整的 Goethe/ÖSD 格式模拟考试，以及独立的 telc 格式练习集",
    "f4.disclaimer": "* 并非 Goethe-Institut、ÖSD 或 telc gGmbH 的官方考试材料。独立的考试格式练习；不代表任何考试结果。",
    "how.eyebrow": "每日学习流程",
    "how.title": "和 Fino 一起，轻松的每日学习节奏",
    "how.s1Title": "选择等级，边读边听",
    "how.s1Desc": "从“今天”面板继续你的单元或故事。逐词跟随清晰的德语音频，轻松点按不认识的单词。",
    "how.s2Title": "观看剧集，用 SRS 复习",
    "how.s2Desc": "在视频课中回答场景检查问题，并用 Fino 每日的间隔重复卡片巩固已收藏的单词。",
    "how.s3Title": "按考试格式练习",
    "how.s3Desc": "按 Goethe/ÖSD 格式完成 Hören 与 Lesen 模拟考试和 A1–C1 练习集（独立练习，并非官方考试材料）。",
    "yt.brand": "LERNFINO 在 YOUTUBE · @LernfinoDeutsch",
    "yt.title": "在我们的 YouTube 频道学德语",
    "yt.subtitle": "观看并收听 Goethe/ÖSD 格式的独立练习视频、动画故事和简短的实用课程。",
    "yt.p1Title": "Goethe 与 ÖSD 格式练习：",
    "yt.p1Desc": "A1–B2 Hören 与 Sprechen 考试格式的限时视频练习，带倒计时，并以时间戳讲解答案所在位置。",
    "yt.p2Title": "德语动画故事：",
    "yt.p2Desc": "Tim 和 Lea 等角色的日常场景，配有清晰的德语朗读和多语言字幕：",
    "yt.p3Title": "Shorts 与每日小贴士：",
    "yt.p3Desc": "关于冠词（der/die/das）、常见考试陷阱和日常用语的短视频。",
    "yt.btn": "访问我们的 YouTube 频道",
    "yt.ctaNote": "多语言字幕 · 独立练习",
    "yt.disclaimer": "* 独立的考试格式练习；并非官方材料，也与 Goethe-Institut、ÖSD 或 telc gGmbH 没有隶属关系，未获其认可。",
    "launch.eyebrow": "上线通知",
    "launch.title": "上线时第一个知道！",
    "launch.desc": "Lernfino 汇集了分级音频故事、互动视频课、语境词典和独立的考试格式练习。免费方案有每日使用限额，订阅后即可解除。",
    "launch.card1Tag": "A1 · A2 · B1 · B2",
    "launch.card1Title": "分级故事与阅读",
    "launch.card1Desc": "A1 到 B2 的分级故事，德语发音清晰。",
    "launch.card2Tag": "互动练习",
    "launch.card2Title": "视频剧集与 Shorts",
    "launch.card2Desc": "带场景检查点的互动视频剧集，以及 Shorts 小测验。",
    "launch.card3Tag": "考试格式 · A1–C1",
    "launch.card3Title": "Goethe 与 ÖSD 格式练习",
    "launch.card3Desc": "Hören 与 Lesen 模拟考试、A1–C1 练习集、写作和口语任务（独立）。",
    "launch.card4Tag": "音频词典 · A1–C1",
    "launch.card4Title": "语境词典与 SRS",
    "launch.card4Desc": "单词音频、冠词指南和 SRS。",
    "launch.vipNotice": "<strong>上线专属优惠：</strong>候补名单成员将在首次订阅时获得上线专属优惠。优惠幅度、有效期和领取方式将在上线前于本页面及通过电子邮件公布。免费方案有每日使用限额，订阅后即可解除。",
    "launch.formTitle": "上线通知",
    "launch.formSub": "候补名单成员将在首次订阅时获得上线专属优惠。优惠幅度、有效期和领取方式将在上线前于本页面及通过电子邮件公布。不发垃圾邮件；可随时退订。",
    "launch.emailLabel": "你的电子邮箱",
    "launch.emailPlaceholder": "you@example.com",
    "launch.consentHtml": "我同意接收 Lernfino 发送的上线、产品更新和上线优惠通知邮件。我可以随时退订。请查看我们的<a href=\"{privacyUrl}\">隐私政策</a>。",
    "launch.consentError": "请勾选同意框，以接收上线、产品和上线优惠的相关通知。",
    "launch.levelLabel": "你的德语目标等级",
    "launch.optA1": "A1 — 入门（Anfänger）",
    "launch.optA2": "A2 — 基础（Grundlagen）",
    "launch.optB1": "B1 — 中级 / 证书（Mittelstufe）",
    "launch.optB2": "B2 — 中高级（Gute Mittelstufe）",
    "launch.submitBtn": "上线时通知我 🦊",
    "launch.pendingMsg": "正在向服务器确认你的登记……",
    "launch.successMsg": "已确认！Fino 已将你的邮箱（{email}）保存到上线候补名单。应用上线时我们会通知你。",
    "launch.duplicateMsg": "该地址的申请已登记，不会重复发送通知。",
    "launch.errorMsg": "目前无法确认登记（{reason}）。你的邮箱已保留，请再试一次。",
    "launch.retryBtn": "重试",
    "launch.unsubscribeHtml": "需要退订或删除你的候补名单登记吗？<a href=\"mailto:support@lernfino.com?subject=Lernfino%20Waitlist%20Unsubscribe\">退订 / support@lernfino.com</a>",
    "footer.tagline": "一页温暖的入口，通向德语。即将登陆 iOS 和 Android（网页版即将推出）。",
    "footer.rights": "保留所有权利。",
    "footer.toolsLabel": "学习工具：",
    "footer.toolCalc": "Goethe/ÖSD 成绩计算器",
    "footer.toolCounter": "Schreiben 字数统计",
    "footer.toolLevel": "A1–B2 水平测试",
    "footer.privacy": "隐私政策",
    "footer.terms": "服务条款",
    "footer.support": "支持与常见问题",
    "footer.deleteAccount": "删除账号",
    "footer.imprint": "法律声明",
    "footer.pricing": "价格",
    "footer.refund": "退款政策",
    "footer.contact": "联系方式：support@lernfino.com",
    "footer.disclaimer": "Goethe-Zertifikat、ÖSD 和 telc 是其各自所有者的商标。Lernfino 是独立的学习平台，并非 Goethe-Institut、ÖSD 或 telc gGmbH 的官方材料。"
  }
});
/* WEB2-LANGS-END */

/* Real Book Sentences and Audio across A1 - B2 from our project */
const DEMO_LEVELS = {
  A1: {
    storyTitle: "Der kleine Garten",
    badge: { tr: "A1 · Başlangıç (Präsens)", en: "A1 · Beginner (Präsens)", de: "A1 · Anfänger (Präsens)" },
    audioFile: "./audio/sentence_a1_garten.mp3",
    words: [
      { key: "hinter", label: "Hinter" },
      { key: "ihrem", label: "ihrem" },
      { key: "haus", label: "Haus" },
      { key: "ist", label: "ist" },
      { key: "ein", label: "ein" },
      { key: "kleiner", label: "kleiner" },
      { key: "garten", label: "Garten." }
    ],
    translation: {
      tr: "Evinin arkasında küçük bir bahçe var.",
      en: "Behind her house there is a small garden.",
      de: "Hinter ihrem Haus befindet sich ein kleiner Garten."
    }
  },
  A2: {
    storyTitle: "Brief im falschen Kasten",
    badge: { tr: "A2 · Temel (Perfekt)", en: "A2 · Elementary (Perfekt)", de: "A2 · Grundlagen (Perfekt)" },
    audioFile: "./audio/sentence_a2.mp3",
    words: [
      { key: "ich", label: "Ich" },
      { key: "habe", label: "habe" },
      { key: "gerade", label: "gerade" },
      { key: "meinen", label: "meinen" },
      { key: "briefkasten", label: "Briefkasten" },
      { key: "geoffnet", label: "geöffnet" },
      { key: "und", label: "und" },
      { key: "diesen", label: "diesen" },
      { key: "gelben", label: "gelben" },
      { key: "umschlag", label: "Umschlag" },
      { key: "gefunden", label: "gefunden." }
    ],
    translation: {
      tr: "Az önce posta kutumu açtım ve bu sarı zarfı buldum.",
      en: "I just opened my mailbox and found this yellow envelope.",
      de: "Ich habe soeben meinen Briefkasten geöffnet und diesen gelben Briefumschlag gefunden."
    }
  },
  B1: {
    storyTitle: "Der letzte Zug",
    badge: { tr: "B1 · Orta (Yan Cümle & Ayrılabilir Fiil)", en: "B1 · Intermediate (Subordinate Clause)", de: "B1 · Mittelstufe (Nebensatz)" },
    audioFile: "./audio/sentence_b1.mp3",
    words: [
      { key: "als", label: "Als" },
      { key: "jonas", label: "Jonas" },
      { key: "den", label: "den" },
      { key: "bahnhof", label: "Bahnhof" },
      { key: "erreicht", label: "erreicht," },
      { key: "faehrt", label: "fährt" },
      { key: "der", label: "der" },
      { key: "letzte", label: "letzte" },
      { key: "zug", label: "Zug" },
      { key: "gerade_b1", label: "gerade" },
      { key: "ab", label: "ab." }
    ],
    translation: {
      tr: "Jonas istasyona vardığında son tren tam o sırada hareket ediyor.",
      en: "When Jonas reaches the train station, the last train is just departing.",
      de: "Als Jonas am Bahnhof ankommt, fährt der letzte Zug gerade ab."
    }
  },
  B2: {
    storyTitle: "Briefe von morgen",
    badge: { tr: "B2 · İleri Orta (Passiv & Modalverb)", en: "B2 · Upper-Intermediate (Passiv & Modal)", de: "B2 · Gute Mittelstufe (Passiv & Modal)" },
    audioFile: "./audio/sentence_b2_clear.mp3",
    words: [
      { key: "bevor", label: "Bevor" },
      { key: "die", label: "die" },
      { key: "alte", label: "alte" },
      { key: "buchhandlung", label: "Buchhandlung" },
      { key: "renoviert", label: "renoviert" },
      { key: "werden", label: "werden" },
      { key: "konnte", label: "konnte," },
      { key: "musste", label: "musste" },
      { key: "nora", label: "Nora" },
      { key: "saemtliche", label: "sämtliche" },
      { key: "schubladen", label: "Schubladen" },
      { key: "ausraeumen", label: "ausräumen." }
    ],
    translation: {
      tr: "Eski kitapçı yenilenmeden önce Nora'nın bütün çekmeceleri boşaltması gerekiyordu.",
      en: "Before the old bookstore could be renovated, Nora had to empty out all the drawers.",
      de: "Bevor die alte Buchhandlung renoviert werden konnte, musste Nora sämtliche Schubladen ausräumen."
    }
  }
};

/* Complete Contextual Dictionary for 100% of the words in the demo */
const WORD_DICTIONARY = {
  // --- A1 Words ---
  hinter: {
    headword: "hinter",
    article: { tr: "Edat (Präposition)", en: "Preposition", de: "Wechselpräposition" },
    meaning: { tr: "arkasında / arkasına", en: "behind", de: "auf der Rückseite von" },
    grammar: {
      tr: "Çift durumlu edat (Wechselpräposition). 'Wo?' (Nerede?) sorusuna yanıt verdiği için Dativ gerektirir: 'hinter ihrem Haus'.",
      en: "Two-way preposition. Answers 'Where?' and therefore takes the Dative case: 'hinter ihrem Haus'.",
      de: "Wechselpräposition. Steht hier auf die Frage 'Wo?' mit Dativ: 'hinter ihrem Haus'."
    },
    exampleDe: "Der Garten liegt hinter dem Gebäude.",
    exampleTr: { tr: "Bahçe binanın arkasında yer alıyor.", en: "The garden is behind the building.", de: "Der Garten liegt hinter dem Gebäude." },
    audioFile: "./audio/word_hinter.mp3"
  },
  ihrem: {
    headword: "ihr",
    article: { tr: "İyelik Sıfatı (Possessivartikel)", en: "Possessive Article", de: "Possessivartikel (Dativ Sg. n.)" },
    meaning: { tr: "onun (kadın için)", en: "her", de: "ihr / zu ihr gehörend" },
    grammar: {
      tr: "Üçüncü tekil dişil şahıs iyelik sıfatı. Nötr 'das Haus' isminin Dativ halinde '-em' takısı almıştır ('ihrem').",
      en: "Possessive determiner for 3rd person singular feminine (Mia). Takes Dative neuter ending '-em' with 'Haus'.",
      de: "Possessivartikel im Dativ Singular Neutrum (bezogen auf 'das Haus')."
    },
    exampleDe: "Mia arbeitet in ihrem Büro.",
    exampleTr: { tr: "Mia kendi ofisinde çalışıyor.", en: "Mia is working in her office.", de: "Mia arbeitet in ihrem Arbeitszimmer." },
    audioFile: "./audio/word_ihr.mp3"
  },
  haus: {
    headword: "Haus",
    article: { tr: "das Haus · çoğul: die Häuser", en: "das Haus · plural: die Häuser", de: "das Haus · Plural: die Häuser" },
    meaning: { tr: "ev / bina", en: "house / home", de: "Gebäude zum Wohnen" },
    grammar: {
      tr: "Nötr isim (Neutrum). 'hinter' edatından sonra Dativ tekil halindedir.",
      en: "Neuter noun. Appears in Dative singular after the preposition 'hinter'.",
      de: "Neutrales Nomen im Dativ Singular nach der Präposition 'hinter'."
    },
    exampleDe: "Unser Haus hat weiße Fenster.",
    exampleTr: { tr: "Evimizin beyaz pencereleri var.", en: "Our house has white windows.", de: "Unser Haus hat helle Holzfenster." },
    audioFile: "./audio/word_haus.mp3"
  },
  ist: {
    headword: "sein",
    article: { tr: "Düzensiz Fiil (Hilfsverb sein)", en: "Irregular Verb (sein)", de: "Unregelmäßiges Verb (3. Pers. Sg.)" },
    meaning: { tr: "olmak / -dir, -dır (var)", en: "is / exists", de: "ist vorhanden / existiert" },
    grammar: {
      tr: "'sein' fiilinin şimdiki zaman (Präsens) 3. tekil şahıs çekimi: ich bin, du bist, er/sie/es ist.",
      en: "Present tense (Präsens) 3rd person singular conjugation of the verb 'sein'.",
      de: "Form des Verbs 'sein' in der 3. Person Singular Präsens."
    },
    exampleDe: "Berlin ist eine lebendige Stadt.",
    exampleTr: { tr: "Berlin canlı bir şehirdir.", en: "Berlin is a lively city.", de: "Berlin ist eine pulsierende Metropole." },
    audioFile: "./audio/word_sein.mp3"
  },
  ein: {
    headword: "ein",
    article: { tr: "Belirsiz Artikel (Unbestimmter Artikel)", en: "Indefinite Article", de: "Unbestimmter Artikel (Maskulinum Nominativ)" },
    meaning: { tr: "bir", en: "a / an", de: "ein (Zählwort / Artikel)" },
    grammar: {
      tr: "Eril isim 'der Garten' için yalın hal (Nominativ) belirsiz artikelidir.",
      en: "Indefinite article in Nominative masculine, modifying 'der Garten'.",
      de: "Unbestimmter Artikel im Nominativ Singular Maskulinum zu 'Garten'."
    },
    exampleDe: "Dort steht ein großer Baum.",
    exampleTr: { tr: "Orada büyük bir ağaç duruyor.", en: "There stands a big tree.", de: "Dort steht ein hoher Baum." },
    audioFile: "./audio/word_ein.mp3"
  },
  kleiner: {
    headword: "klein",
    article: { tr: "Sıfat (Adjektiv)", en: "Adjective", de: "Adjektiv (gemischte Deklination)" },
    meaning: { tr: "küçük", en: "small / little", de: "von geringer Größe" },
    grammar: {
      tr: "Sıfat çekimi: 'ein' belirsiz artikelinden sonra eril isim Nominativ halde sıfata '-er' takısı ekler ('kleiner').",
      en: "Mixed adjective declension: receives the '-er' ending after 'ein' with masculine Nominative noun.",
      de: "Gemischte Adjektivdeklination: Endung '-er' nach unbestimmtem Artikel im Maskulinum Nominativ."
    },
    exampleDe: "Sie hat einen kleinen Hund.",
    exampleTr: { tr: "Onun küçük bir köpeği var.", en: "She has a small dog.", de: "Sie besitzt einen kleinen Dackel." },
    audioFile: "./audio/word_klein.mp3"
  },
  garten: {
    headword: "Garten",
    article: { tr: "der Garten · çoğul: die Gärten", en: "der Garten · plural: die Gärten", de: "der Garten · Plural: die Gärten" },
    meaning: { tr: "bahçe", en: "garden", de: "Gartenanlage" },
    grammar: {
      tr: "Eril isim (Maskulinum). Cümlenin öznesidir ve yalın haldedir (Nominativ).",
      en: "Masculine noun. Acts as the subject of the sentence in the Nominative case.",
      de: "Maskulines Nomen im Nominativ Singular; Subjekt des Satzes."
    },
    exampleDe: "Im Garten wachsen bunte Blumen.",
    exampleTr: { tr: "Bahçede renkli çiçekler büyüyor.", en: "Colorful flowers grow in the garden.", de: "Im Garten blühen rote Rosen." },
    audioFile: "./audio/word_garten.mp3"
  },

  // --- A2 Words ---
  ich: {
    headword: "ich",
    article: { tr: "Kişi Zamiri (Personalpronomen)", en: "Personal Pronoun", de: "Personalpronomen (1. Pers. Sg.)" },
    meaning: { tr: "ben", en: "I", de: "sprechende Person" },
    grammar: {
      tr: "1. tekil şahıs zamiri. Cümlenin öznesidir (Nominativ).",
      en: "First-person singular subject pronoun (Nominative).",
      de: "Personalpronomen der 1. Person Singular im Nominativ."
    },
    exampleDe: "Ich lerne jeden Tag Deutsch.",
    exampleTr: { tr: "Her gün Almanca öğreniyorum.", en: "I learn German every day.", de: "Ich übe täglich neue Vokabeln." },
    audioFile: "./audio/word_ich.mp3"
  },
  habe: {
    headword: "haben",
    article: { tr: "Yardımcı Fiil (Hilfsverb)", en: "Auxiliary Verb", de: "Hilfsverb (Präsens 1. Sg.)" },
    meaning: { tr: "sahip olmak / (Perfekt yardımcı fiili)", en: "have / auxiliary for Perfekt", de: "haben / Perfekt-Hilfsverb" },
    grammar: {
      tr: "Perfekt (geçmiş zaman) kuruluşunda yardımcı fiil olarak 'ich' öznesine göre çekimlenmiştir.",
      en: "Conjugated auxiliary verb forming the present perfect tense (Perfekt) with 'geöffnet' and 'gefunden'.",
      de: "Hilfsverb zur Bildung des Perfekts in der 1. Person Singular Präsens."
    },
    exampleDe: "Ich habe gestern ein Buch gelesen.",
    exampleTr: { tr: "Dün bir kitap okudum.", en: "I read a book yesterday.", de: "Ich habe gestern einen Roman gelesen." },
    audioFile: "./audio/word_haben.mp3"
  },
  gerade: {
    headword: "gerade",
    article: { tr: "Zaman Zarfı (Temporaladverb)", en: "Temporal Adverb", de: "Temporaladverb" },
    meaning: { tr: "az önce / tam şu anda", en: "just now / currently", de: "soeben / im Moment" },
    grammar: {
      tr: "Eylemin henüz, az önce tamamlandığını bildiren zaman zarfı.",
      en: "Adverb indicating that the action was completed just a moment ago.",
      de: "Adverb mit der Bedeutung 'soeben / vor wenigen Augenblicken'."
    },
    exampleDe: "Der Zug kommt gerade an.",
    exampleTr: { tr: "Tren tam şu anda varıyor.", en: "The train is arriving right now.", de: "Der Zug fährt gerade ein." },
    audioFile: "./audio/word_gerade.mp3"
  },
  meinen: {
    headword: "mein",
    article: { tr: "İyelik Sıfatı (Possessivartikel Akkusativ)", en: "Possessive Determiner", de: "Possessivartikel (Maskulinum Akkusativ)" },
    meaning: { tr: "benim / -imi", en: "my", de: "mein (Akkusativ Singular Maskulinum)" },
    grammar: {
      tr: "Eril isim 'der Briefkasten' nesne durumunda (Akkusativ) olduğu için '-en' takısı almıştır ('meinen').",
      en: "Masculine accusative direct object form with '-en' ending: 'meinen Briefkasten'.",
      de: "Possessivartikel im Akkusativ Singular Maskulinum als direktes Objekt."
    },
    exampleDe: "Ich suche meinen Schlüssel.",
    exampleTr: { tr: "Anahtarımı arıyorum.", en: "I am looking for my key.", de: "Ich habe meinen Schlüssel verlegt." },
    audioFile: "./audio/word_mein.mp3"
  },
  briefkasten: {
    headword: "Briefkasten",
    article: { tr: "der Briefkasten · çoğul: die Briefkästen", en: "der Briefkasten · plural: die Briefkästen", de: "der Briefkasten · Plural: die Briefkästen" },
    meaning: { tr: "posta kutusu", en: "mailbox / letterbox", de: "Kasten für Postsendungen" },
    grammar: {
      tr: "Bileşik eril isim: der Brief + der Kasten. 'geöffnet' fiilinin Akkusativ (-i hali) nesnesidir.",
      en: "Compound masculine noun (Brief + Kasten). Direct object in the Accusative case.",
      de: "Zusammengesetztes maskulines Nomen im Akkusativ Singular."
    },
    exampleDe: "Der Briefkasten ist voll mit Zeitungen.",
    exampleTr: { tr: "Posta kutusu gazetelerle dolu.", en: "The mailbox is full of newspapers.", de: "Der Briefkasten quillt über." },
    audioFile: "./audio/word_brief.mp3"
  },
  geoffnet: {
    headword: "öffnen",
    article: { tr: "Düzenli Fiil (Partizip II)", en: "Regular Verb (Past Participle)", de: "Partizip II des Verbs öffnen" },
    meaning: { tr: "açtı / açılmış", en: "opened", de: "aufgemacht" },
    grammar: {
      tr: "'öffnen' fiilinin Partizip II hali. 'habe ... geöffnet' şeklinde Perfekt geçmiş zaman oluşturur.",
      en: "Past participle (Partizip II) of the regular verb 'öffnen', forming Perfekt with 'habe'.",
      de: "Partizip II des schwachen Verbs 'öffnen' zur Bildung des Perfekts."
    },
    exampleDe: "Sie hat die Tür leise geöffnet.",
    exampleTr: { tr: "Kapıyı sessizce açtı.", en: "She opened the door quietly.", de: "Er hat das Fenster geöffnet." },
    audioFile: "./audio/word_oeffnen.mp3"
  },
  und: {
    headword: "und",
    article: { tr: "Bağlaç (Konjunktion)", en: "Coordinating Conjunction", de: "Nebenordnende Konjunktion" },
    meaning: { tr: "ve", en: "and", de: "und (verbindendes Wort)" },
    grammar: {
      tr: "Eşgüdümlü bağlaç. Cümledeki iki eylemi ('geöffnet' ve 'gefunden') birbirine bağlar ve söz dizimini değiştirmez.",
      en: "Coordinating conjunction joining the two completed verb phrases without altering word order.",
      de: "Koordinierende Konjunktion; verbindet zwei Prädikatsteile."
    },
    exampleDe: "Kaffee und Kuchen stehen bereit.",
    exampleTr: { tr: "Kahve ve kek hazır.", en: "Coffee and cake are ready.", de: "Tee und Gebäck stehen auf dem Tisch." },
    audioFile: "./audio/word_und.mp3"
  },
  diesen: {
    headword: "dieser",
    article: { tr: "İşaret Sıfatı (Demonstrativartikel)", en: "Demonstrative Determiner", de: "Demonstrativartikel (Akkusativ Maskulinum)" },
    meaning: { tr: "bu / bu ...-i", en: "this", de: "dieser / diesen" },
    grammar: {
      tr: "Eril isim 'der Umschlag' nesne halinde (Akkusativ) olduğu için 'diesen' şeklini alır.",
      en: "Demonstrative determiner modifying masculine accusative noun 'Umschlag'.",
      de: "Demonstrativartikel im Akkusativ Singular Maskulinum."
    },
    exampleDe: "Ich kenne diesen Autor gut.",
    exampleTr: { tr: "Bu yazarı iyi tanıyorum.", en: "I know this author well.", de: "Diesen Roman habe ich schon gelesen." },
    audioFile: "./audio/word_dieser.mp3"
  },
  gelben: {
    headword: "gelb",
    article: { tr: "Sıfat (Adjektiv)", en: "Adjective", de: "Adjektiv (schwache Deklination)" },
    meaning: { tr: "sarı", en: "yellow", de: "von gelber Farbe" },
    grammar: {
      tr: "Zayıf sıfat çekimi. 'diesen' işaret sıfatından sonra Akkusativ eril isimde sıfata '-en' eklenir.",
      en: "Weak adjective declension: takes '-en' ending following 'diesen' in the masculine accusative.",
      de: "Schwache Adjektivendung '-en' nach Demonstrativartikel im Akkusativ Maskulinum."
    },
    exampleDe: "Sie trägt einen gelben Schal.",
    exampleTr: { tr: "Sarı bir atkı takıyor.", en: "She wears a yellow scarf.", de: "Er hat eine gelbe Jacke an." },
    audioFile: "./audio/word_gelb.mp3"
  },
  umschlag: {
    headword: "Umschlag",
    article: { tr: "der Umschlag · çoğul: die Umschläge", en: "der Umschlag · plural: die Umschläge", de: "der Umschlag · Plural: die Umschläge" },
    meaning: { tr: "mektup zarfı", en: "envelope", de: "Briefumschlag / Kuvert" },
    grammar: {
      tr: "Eril isim (Maskulinum). Cümlenin ikinci nesnesidir ve Akkusativ halindedir.",
      en: "Masculine noun in the Accusative singular, acting as the second direct object.",
      de: "Maskulines Nomen im Akkusativ Singular."
    },
    exampleDe: "Der Brief liegt im Umschlag.",
    exampleTr: { tr: "Mektup zarfın içinde duruyor.", en: "The letter is inside the envelope.", de: "Auf dem Umschlag steht eine Briefmarke." },
    audioFile: "./audio/word_umschlag.mp3"
  },
  gefunden: {
    headword: "finden",
    article: { tr: "Düzensiz Fiil (Partizip II)", en: "Irregular Verb (Past Participle)", de: "Partizip II des starken Verbs finden" },
    meaning: { tr: "buldu / bulunmuş", en: "found", de: "entdeckt / gefunden" },
    grammar: {
      tr: "'finden' güçlü (düzensiz) fiilinin Partizip II hali (finden - fand - gefunden).",
      en: "Past participle of the strong irregular verb 'finden' (finden - fand - gefunden).",
      de: "Partizip II des starken Verbs 'finden' (Ablautreihe i - a - u)."
    },
    exampleDe: "Ich habe meine Brille endlich gefunden.",
    exampleTr: { tr: "Gözlüğümü sonunda buldum.", en: "I finally found my glasses.", de: "Er hat die passende Lösung gefunden." },
    audioFile: "./audio/word_finden.mp3"
  },

  // --- B1 Words ---
  als: {
    headword: "als",
    article: { tr: "Zaman Bağlacı (Temporale Konjunktion)", en: "Subordinating Conjunction", de: "Temporale Subjunktion" },
    meaning: { tr: "-dığı zaman / -dığında", en: "when / as (past single event)", de: "zu dem Zeitpunkt, als" },
    grammar: {
      tr: "Geçmişte tek seferlik bir olayı bildiren yan cümle bağlacı. Fiili cümlenin en sonuna atar ('erreicht').",
      en: "Subordinating conjunction for a single past event, sending the conjugated verb to the end of the clause.",
      de: "Nebensatzeinleitende Konjunktion für einmalige Ereignisse in der Vergangenheit; Verb am Satzende."
    },
    exampleDe: "Als ich ankam, regnete es.",
    exampleTr: { tr: "Vardığımda yağmur yağıyordu.", en: "When I arrived, it was raining.", de: "Als der Wecker klingelte, stand er auf." },
    audioFile: "./audio/word_als.mp3"
  },
  jonas: {
    headword: "Jonas",
    article: { tr: "Özel İsim (Eigenname)", en: "Proper Noun", de: "Eigenname (Subjekt)" },
    meaning: { tr: "Jonas (özel erkek ismi)", en: "Jonas (male name)", de: "männlicher Vorname" },
    grammar: {
      tr: "Yan cümlenin öznesi olan özel isim (Nominativ).",
      en: "Proper name serving as the grammatical subject of the subordinate clause.",
      de: "Eigenname als Subjekt des Nebensatzes im Nominativ."
    },
    exampleDe: "Jonas reist gerne mit dem Zug.",
    exampleTr: { tr: "Jonas trenle seyahat etmeyi sever.", en: "Jonas likes traveling by train.", de: "Jonas wartet auf dem Bahnsteig." },
    audioFile: "./audio/word_jonas.mp3"
  },
  den: {
    headword: "der",
    article: { tr: "Belirli Artikel (Bestimmter Artikel Akkusativ)", en: "Definite Article", de: "Bestimmter Artikel (Akkusativ Maskulinum)" },
    meaning: { tr: "-i (belirli eril artikel)", en: "the", de: "der / den" },
    grammar: {
      tr: "'der Bahnhof' eril isminin nesne hali (Akkusativ). 'erreichen' fiili Akkusativ nesne alır.",
      en: "Definite article for masculine singular direct object in the Accusative case.",
      de: "Bestimmter Artikel im Akkusativ Maskulinum zum Nomen 'Bahnhof'."
    },
    exampleDe: "Er betritt den Raum.",
    exampleTr: { tr: "Odaya giriyor.", en: "He enters the room.", de: "Er sieht den Fahrplan an." },
    audioFile: "./audio/word_der.mp3"
  },
  bahnhof: {
    headword: "Bahnhof",
    article: { tr: "der Bahnhof · çoğul: die Bahnhöfe", en: "der Bahnhof · plural: die Bahnhöfe", de: "der Bahnhof · Plural: die Bahnhöfe" },
    meaning: { tr: "tren istasyonu / gar", en: "train station", de: "Zugstation" },
    grammar: {
      tr: "Bileşik eril isim: die Bahn + der Hof. Cümlede 'erreichen' eyleminin nesnesidir.",
      en: "Compound masculine noun (Bahn + Hof) in Accusative singular.",
      de: "Maskulines Kompositum im Akkusativ Singular als Objekt von 'erreicht'."
    },
    exampleDe: "Wir treffen uns vor dem Bahnhof.",
    exampleTr: { tr: "İstasyonun önünde buluşuyoruz.", en: "We meet in front of the train station.", de: "Der Zug hält am Hauptbahnhof." },
    audioFile: "./audio/word_bahnhof.mp3"
  },
  erreicht: {
    headword: "erreichen",
    article: { tr: "Düzenli Fiil (Vollverb)", en: "Regular Verb", de: "Regelmäßiges Verb (Präsens 3. Sg.)" },
    meaning: { tr: "ulaşır / varır", en: "reaches / arrives at", de: "ankommen an / erzielen" },
    grammar: {
      tr: "Ayrılmayan 'er-' ön ekli düzenli fiil. 'als' yan cümlesinde olduğu için çekimli fiil sonda yer alır.",
      en: "Inseparable prefix verb ('er-') in 3rd person singular present tense at the clause end.",
      de: "3. Person Singular Präsens des Verbs 'erreichen' am Ende des Nebensatzes."
    },
    exampleDe: "Sie erreicht ihr Ziel pünktlich.",
    exampleTr: { tr: "Hedefine tam vaktinde ulaşıyor.", en: "She reaches her destination on time.", de: "Er hat den Gipfel erreicht." },
    audioFile: "./audio/word_erreichen.mp3"
  },
  faehrt: {
    headword: "fahren",
    article: { tr: "Düzensiz Fiil (Starkes Verb)", en: "Irregular Verb", de: "Starkes Verb mit Vokalwechsel (a -> ä)" },
    meaning: { tr: "hareket eder / gider", en: "departs / drives", de: "bewegt sich fort / fährt ab" },
    grammar: {
      tr: "Düzensiz fiil. 2. ve 3. tekil şahısta 'a' harfi Umlaut alarak 'ä' olur: ich fahre, du fährst, er fährt.",
      en: "Strong verb featuring vowel mutation (a -> ä) in the 3rd person singular present tense.",
      de: "Starkes Verb mit Vokalwechsel von 'a' zu 'ä' in der 3. Person Singular Präsens."
    },
    exampleDe: "Der Bus fährt alle zehn Minuten.",
    exampleTr: { tr: "Otobüs her on dakikada bir hareket ediyor.", en: "The bus departs every ten minutes.", de: "Das Schiff fährt über den See." },
    audioFile: "./audio/word_fahren.mp3"
  },
  der: {
    headword: "der",
    article: { tr: "Belirli Artikel (Bestimmter Artikel Nominativ)", en: "Definite Article", de: "Bestimmter Artikel (Maskulinum Nominativ)" },
    meaning: { tr: "belirli eril artikel", en: "the", de: "bestimmter Artikel" },
    grammar: {
      tr: "Ana cümlenin öznesi olan 'der letzte Zug' için eril Nominativ belirli artikel.",
      en: "Definite article modifying masculine singular subject in Nominative case.",
      de: "Bestimmter Artikel im Nominativ Singular Maskulinum zu 'Zug'."
    },
    exampleDe: "Der Zug hat keine Verspätung.",
    exampleTr: { tr: "Tren gecikmeli değil.", en: "The train is not delayed.", de: "Der Schaffner kontrolliert die Fahrkarten." },
    audioFile: "./audio/word_der.mp3"
  },
  letzte: {
    headword: "letzt",
    article: { tr: "Sıfat (Ordinales Adjektiv)", en: "Adjective", de: "Adjektiv (schwache Deklination)" },
    meaning: { tr: "son / sonuncu", en: "last", de: "letzter / am Schluss kommend" },
    grammar: {
      tr: "Belirli artikel 'der' sonrasında eril yalın halde sıfata '-e' takısı gelir ('der letzte').",
      en: "Weak adjective declension with '-e' ending following the definite article 'der'.",
      de: "Schwache Adjektivendung '-e' nach bestimmtem Artikel im Nominativ Maskulinum."
    },
    exampleDe: "Das ist die letzte Gelegenheit.",
    exampleTr: { tr: "Bu son fırsattır.", en: "This is the last opportunity.", de: "Er nahm den letzten Bus nach Hause." },
    audioFile: "./audio/word_letzte.mp3"
  },
  zug: {
    headword: "Zug",
    article: { tr: "der Zug · çoğul: die Züge", en: "der Zug · plural: die Züge", de: "der Zug · Plural: die Züge" },
    meaning: { tr: "tren", en: "train", de: "Eisenbahnzug" },
    grammar: {
      tr: "Eril isim (Maskulinum). Ana cümlenin öznesidir (Nominativ).",
      en: "Masculine noun serving as the grammatical subject of the main clause.",
      de: "Maskulines Nomen im Nominativ Singular; Subjekt des Hauptsatzes."
    },
    exampleDe: "Der Zug nach München fährt auf Gleis 4 ein.",
    exampleTr: { tr: "Münih treni 4 numaralı perona giriyor.", en: "The train to Munich arrives on track 4.", de: "Der ICE fährt mit hoher Geschwindigkeit." },
    audioFile: "./audio/word_zug.mp3"
  },
  gerade_b1: {
    headword: "gerade",
    article: { tr: "Zaman Zarfı (Temporaladverb)", en: "Temporal Adverb", de: "Temporaladverb" },
    meaning: { tr: "tam o sırada / henüz", en: "just at this moment", de: "in diesem Moment" },
    grammar: {
      tr: "Eylemin tam konuşma anında gerçekleştiğini vurgular.",
      en: "Adverb emphasizing that the action is occurring at the exact same moment.",
      de: "Adverb zur Betonung der Gleichzeitigkeit."
    },
    exampleDe: "Er schläft gerade.",
    exampleTr: { tr: "Şu anda uyuyor.", en: "He is sleeping right now.", de: "Sie kocht gerade das Abendessen." },
    audioFile: "./audio/word_gerade.mp3"
  },
  ab: {
    headword: "abfahren",
    article: { tr: "Ayrılabilir Ön Ek (Trennbare Vorsilbe)", en: "Separable Verb Prefix", de: "Abtrennbares Präfix (ab-)" },
    meaning: { tr: "hareket etmek (abfahren)", en: "depart (abfahren)", de: "abfahren (Präfix am Satzende)" },
    grammar: {
      tr: "'abfahren' ayrılabilir fiilinin ön ekidir. Çekimli ana cümlede fiilin ön eki cümlenin en sonuna gider: 'fährt ... ab'.",
      en: "Separable verb prefix of 'abfahren'. Placed at the very end of an independent main clause.",
      de: "Abtrennbares Verbpräfix von 'abfahren'; steht im Hauptsatz an der Satzklammer ganz hinten."
    },
    exampleDe: "Der Zug fährt pünktlich um 14 Uhr ab.",
    exampleTr: { tr: "Tren saat 14:00'te tam vaktinde hareket ediyor.", en: "The train departs punctually at 2 PM.", de: "Wann fährt die Fähre ab?" },
    audioFile: "./audio/word_abfahren.mp3"
  },

  // --- B2 Words ---
  bevor: {
    headword: "bevor",
    article: { tr: "Zaman Bağlacı (Temporale Subjunktion)", en: "Subordinating Conjunction", de: "Temporale Subjunktion" },
    meaning: { tr: "-meden önce / yapmadan evvel", en: "before", de: "zeitlich vorangehend" },
    grammar: {
      tr: "Yan cümle bağlacı. Kendisinden sonra gelen cümlenin çekimli fiilini cümlenin sonuna gönderir.",
      en: "Subordinating conjunction that introduces a temporal clause, requiring verb-final word order.",
      de: "Subjunktion, die einen temporalen Nebensatz einleitet; finites Verb am Satzende."
    },
    exampleDe: "Bevor du gehst, schließe bitte das Fenster.",
    exampleTr: { tr: "Gitmeden önce lütfen pencereyi kapat.", en: "Before you leave, please close the window.", de: "Bevor die Frist abläuft, müssen wir antworten." },
    audioFile: "./audio/word_bevor.mp3"
  },
  die: {
    headword: "die",
    article: { tr: "Belirli Artikel (Bestimmter Artikel Femininum)", en: "Definite Article", de: "Bestimmter Artikel (Femininum Nominativ)" },
    meaning: { tr: "belirli dişil artikel", en: "the", de: "bestimmter Artikel" },
    grammar: {
      tr: "Dişil isim 'die Buchhandlung' için Nominativ (özne) durumundaki belirli artikel.",
      en: "Feminine definite article modifying the subject 'die Buchhandlung'.",
      de: "Bestimmter Artikel im Nominativ Singular Femininum zu 'Buchhandlung'."
    },
    exampleDe: "Die Stadt erwacht am frühen Morgen.",
    exampleTr: { tr: "Şehir sabahın erken saatlerinde uyanıyor.", en: "The city awakens in the early morning.", de: "Die Bibliothek öffnet um neun Uhr." },
    audioFile: "./audio/word_der.mp3"
  },
  alte: {
    headword: "alt",
    article: { tr: "Sıfat (Adjektiv)", en: "Adjective", de: "Adjektiv (schwache Deklination)" },
    meaning: { tr: "eski / yaşlı", en: "old", de: "von hohem Alter / historisch" },
    grammar: {
      tr: "'die' belirli artikelinden sonra dişil yalın halde sıfata '-e' takısı gelir ('die alte Buchhandlung').",
      en: "Weak adjective declension with '-e' ending following the definite article 'die'.",
      de: "Schwache Adjektivendung '-e' nach bestimmtem Artikel im Femininum Nominativ."
    },
    exampleDe: "In der alten Gasse stehen historische Häuser.",
    exampleTr: { tr: "Eski sokakta tarihi evler duruyor.", en: "Historic houses stand in the old alley.", de: "Das alte Gebäude steht unter Denkmalschutz." },
    audioFile: "./audio/word_alt.mp3"
  },
  buchhandlung: {
    headword: "Buchhandlung",
    article: { tr: "die Buchhandlung · çoğul: die Buchhandlungen", en: "die Buchhandlung · plural: die Buchhandlungen", de: "die Buchhandlung · Plural: die Buchhandlungen" },
    meaning: { tr: "kitabevi / kitap dükkânı", en: "bookstore / bookshop", de: "Buchgeschäft" },
    grammar: {
      tr: "Bileşik dişil isim: das Buch + die Handlung. '-ung' ekiyle bittiği için daima dişildir (die).",
      en: "Compound feminine noun (das Buch + die Handlung). Nouns ending in '-ung' are always feminine.",
      de: "Feminines Kompositum; Suffix '-ung' bedingt das feminine Genus."
    },
    exampleDe: "Sie stöbert gerne in der kleinen Buchhandlung.",
    exampleTr: { tr: "Küçük kitapçıda kitap karıştırmayı sever.", en: "She loves browsing in the small bookstore.", de: "Die Buchhandlung führt seltene Erstausgaben." },
    audioFile: "./audio/word_buchhandlung.mp3"
  },
  renoviert: {
    headword: "renovieren",
    article: { tr: "Fiil (Partizip II)", en: "Verb (Past Participle)", de: "Partizip II des Verbs renovieren" },
    meaning: { tr: "yenilenmek / restore edilmek", en: "renovated", de: "instandgesetzt / saniert" },
    grammar: {
      tr: "'-ieren' ile biten fiillerin Partizip II'sinde 'ge-' ön eki bulunmaz: 'renoviert'. Burada Passiv yapısının parçasıdır.",
      en: "Past participle without 'ge-' prefix (typical for '-ieren' verbs), forming passive voice.",
      de: "Partizip II ohne 'ge-'-Präfix; Teil des Passivs mit Modalverb ('renoviert werden konnte')."
    },
    exampleDe: "Das Gebäude wurde im letzten Jahr komplett renoviert.",
    exampleTr: { tr: "Bina geçen yıl tamamen yenilendi.", en: "The building was completely renovated last year.", de: "Die Wohnung wird von Grund auf renoviert." },
    audioFile: "./audio/word_renovieren.mp3"
  },
  werden: {
    headword: "werden",
    article: { tr: "Passiv Yardımcı Fiili (Passiv-Hilfsverb)", en: "Passive Auxiliary Verb", de: "Passiv-Hilfsverb im Infinitiv" },
    meaning: { tr: "-ilmek, -inmek (edilgenlik)", en: "be (passive auxiliary)", de: "Vorgangspassiv-Hilfsverb" },
    grammar: {
      tr: "Edilgen çatı (Vorgangspassiv) mastarı. 'konnte' modal fiiliyle birlikte 'renoviert werden konnte' (yenilenebilmesi) yapısını kurar.",
      en: "Passive voice auxiliary in the infinitive, combining with the modal verb 'konnte'.",
      de: "Infinitiv des Passiv-Hilfsverbs im Passiv mit Modalverb."
    },
    exampleDe: "Der Brief muss heute noch verschickt werden.",
    exampleTr: { tr: "Mektubun bugün gönderilmesi gerekiyor.", en: "The letter must be sent today.", de: "Das Problem wird gelöst werden." },
    audioFile: "./audio/word_werden.mp3"
  },
  konnte: {
    headword: "können",
    article: { tr: "Modal Fiil (Präteritum 3. Sg.)", en: "Modal Verb (Past Tense)", de: "Modalverb im Präteritum" },
    meaning: { tr: "-ebildi / mümkündü", en: "could / was able to", de: "in der Lage war / möglich war" },
    grammar: {
      tr: "'können' modal fiilinin Präteritum geçmiş zaman 3. tekil çekimi. Yan cümlenin en sonunda yer alır.",
      en: "Past tense (Präteritum) 3rd person singular of modal verb 'können', placed at the end of the subordinate clause.",
      de: "3. Person Singular Präteritum des Modalverbs 'können' am Nebensatzende."
    },
    exampleDe: "Er konnte die Frage sofort beantworten.",
    exampleTr: { tr: "Soruya hemen yanıt verebildi.", en: "He was able to answer the question immediately.", de: "Niemand konnte die Schrift entziffern." },
    audioFile: "./audio/word_koennen.mp3"
  },
  musste: {
    headword: "müssen",
    article: { tr: "Modal Fiil (Präteritum 3. Sg.)", en: "Modal Verb (Past Tense)", de: "Modalverb im Präteritum" },
    meaning: { tr: "zorundaydı / -ması gerekti", en: "had to / was obliged to", de: "war verpflichtet / musste" },
    grammar: {
      tr: "'müssen' modal fiilinin Präteritum 3. tekil şahıs hali. Ana cümlenin yüklemidir.",
      en: "Past tense (Präteritum) 3rd person singular of modal verb 'müssen', governing the infinitive 'ausräumen'.",
      de: "Präteritum des Modalverbs 'müssen' zur Bezeichnung einer vergangenen Notwendigkeit."
    },
    exampleDe: "Sie musste früh aufstehen.",
    exampleTr: { tr: "Erken kalkmak zorundaydı.", en: "She had to get up early.", de: "Er musste lange im Regen warten." },
    audioFile: "./audio/word_muessen.mp3"
  },
  nora: {
    headword: "Nora",
    article: { tr: "Özel İsim (Eigenname)", en: "Proper Noun", de: "Weiblicher Vorname (Subjekt)" },
    meaning: { tr: "Nora (özel kadın ismi)", en: "Nora (female name)", de: "weiblicher Vorname" },
    grammar: {
      tr: "Ana cümlenin öznesidir ve yalın haldedir (Nominativ).",
      en: "Proper name acting as the grammatical subject of the main clause.",
      de: "Eigenname als Subjekt des Hauptsatzes im Nominativ."
    },
    exampleDe: "Nora liebt alte Bücher.",
    exampleTr: { tr: "Nora eski kitapları çok sever.", en: "Nora loves antique books.", de: "Nora liest jeden Abend vor dem Schlafen." },
    audioFile: "./audio/word_nora.mp3"
  },
  saemtliche: {
    headword: "sämtlich",
    article: { tr: "Belgisiz Sıfat (Indefinitpronomen / Adjektiv)", en: "Indefinite Determiner", de: "Indefinitpronomen (Plural Akkusativ)" },
    meaning: { tr: "bütün / tüm / istisnasız hepsi", en: "all / all of the", de: "ausnahmslos alle" },
    grammar: {
      tr: "Çoğul isim 'die Schubladen' nesne halinde (Akkusativ) olduğu için '-e' takısı alır. 'alle' sözcüğünden daha güçlü ve edebîdir.",
      en: "Emphatic synonym for 'alle' in the plural accusative, modifying 'Schubladen'.",
      de: "Pluralform im Akkusativ; stilistisch gehobenes Synonym für 'alle'."
    },
    exampleDe: "Sämtliche Unterlagen wurden sorgfältig geprüft.",
    exampleTr: { tr: "Bütün belgeler titizlikle incelendi.", en: "All documents were carefully examined.", de: "Sämtliche Türen waren verschlossen." },
    audioFile: "./audio/word_saemtlich.mp3"
  },
  schubladen: {
    headword: "Schublade",
    article: { tr: "die Schublade · çoğul: die Schubladen", en: "die Schublade · plural: die Schubladen", de: "die Schublade · Plural: die Schubladen" },
    meaning: { tr: "çekmeceler", en: "drawers", de: "ausziehbare Fächer" },
    grammar: {
      tr: "Dişil isim (die Schublade). Cümlede çoğul Akkusativ nesne durumundadır ('-n' çoğul eki almıştır).",
      en: "Feminine noun in the plural accusative case, functioning as the direct object of 'ausräumen'.",
      de: "Feminines Nomen im Akkusativ Plural als direktes Objekt von 'ausräumen'."
    },
    exampleDe: "In der Schublade liegen alte Briefe.",
    exampleTr: { tr: "Çekmecede eski mektuplar duruyor.", en: "Old letters lie in the drawer.", de: "Die Schublade klemmt schon wieder." },
    audioFile: "./audio/word_schublade.mp3"
  },
  ausraeumen: {
    headword: "ausräumen",
    article: { tr: "Ayrılabilir Fiil (Trennbare Infinitiv)", en: "Separable Verb (Infinitive)", de: "Abtrennbares Verb im Infinitiv" },
    meaning: { tr: "boşaltmak (içindekileri çıkarmak)", en: "to empty out / clear out", de: "den Inhalt vollständig entnehmen" },
    grammar: {
      tr: "'aus-' ayrılabilir ön ekli fiilin mastar hali. 'musste' modal fiiliyle cümle sonunda mastar olarak bağlanır.",
      en: "Separable verb infinitive governed by the past modal verb 'musste' at the end of the clause.",
      de: "Infinitiv des trennbaren Verbs am Satzende, abhängig vom Modalverb 'musste'."
    },
    exampleDe: "Wir müssen den Schrank vor dem Umzug ausräumen.",
    exampleTr: { tr: "Taşınmadan önce dolabı boşaltmamız gerekiyor.", en: "We have to clear out the closet before moving.", de: "Er räumte den Keller komplett aus." },
    audioFile: "./audio/word_ausraeumen.mp3"
  }
};

const ASSET_BASE = (document.documentElement.getAttribute("data-base") || ".").replace(/\/+$/, "");
const PAGE_LANG = (document.documentElement.getAttribute("data-page-lang") || "").toLowerCase();

const GALLERY_SCREENS = [
  "01-ogrenme-yolu",
  "02-sinavlar",
  "03-saglik",
  "04-duello",
  "05-fino",
  "06-kitaplar",
  "07-pratik",
  "08-oyunlar",
  "09-podcast"
];

const GALLERY_COPY = {
  en: {
    title: "Inside the App",
    cta: "Notify Me at Launch",
    enlarge: "Enlarge screenshot",
    close: "Close screenshot",
    cards: [
      ["Learning Path (A1–C1)", "Work through German lessons step by step from A1 to C1."],
      ["Mock Exams", "Choose an exam format, level and skill to find a practice test."],
      ["German for Healthcare (Beta)", "Practise German with scenarios for healthcare and care professions."],
      ["Live Duel", "Challenge a friend to a 75-second German game."],
      ["Fino Learning Assistant", "Ask Fino, the AI assistant, a question as you work through a lesson."],
      ["Graded Readers", "Build your reading skills with books suited to your German level."],
      ["Practice Hub", "Practise grammar and pronunciation, or work on areas you find challenging."],
      ["Games", "Catch falling nouns with der, die, and das in Article Rain and other quick games."],
      ["Podcasts & Listening", "Practise listening with everyday situations and check your understanding with a short quiz."]
    ]
  },
  tr: {
    title: "Uygulamadan Kareler",
    cta: "Lansmandan Haberdar Ol",
    enlarge: "Ekran görüntüsünü büyüt",
    close: "Ekran görüntüsünü kapat",
    cards: [
      ["Öğrenme Yolu (A1–C1)", "A1’den C1’e Almanca derslerinde adım adım ilerle."],
      ["Sınav Denemeleri", "Sınav formatını, seviyeni ve çalışmak istediğin beceriyi seçerek bir deneme bul."],
      ["Sağlık Almancası (Beta)", "Sağlık ve bakım mesleklerine yönelik senaryolarla Almanca pratiği yap."],
      ["Canlı Düello", "Bir arkadaşınla 75 saniyelik Almanca oyununda yarış."],
      ["Fino Rehber Asistanı", "Ders çalışırken yapay zekâ asistanı Fino’ya soru sor."],
      ["Seviyeli Kitaplar", "Almanca seviyene uygun kitaplarla okuma becerini geliştir."],
      ["Pratik Merkezi", "Dilbilgisi, telaffuz ve zorlandığın konular üzerinde çalış."],
      ["Oyunlar", "Artikel Yağmuru ve hızlı kelime oyunlarıyla der, die, das refleksini geliştir."],
      ["Podcast & Dinleme", "Gündelik durumları dinleyerek pratik yap ve anladıklarını kısa bir testle kontrol et."]
    ]
  },
  de: {
    title: "Einblick in die App",
    cta: "Zum Start benachrichtigen",
    enlarge: "Screenshot vergrößern",
    close: "Screenshot schließen",
    cards: [
      ["Lernpfad (A1–C1)", "Arbeite dich Schritt für Schritt durch die Deutschlektionen von A1 bis C1."],
      ["Probeprüfungen", "Wähle Prüfungsformat, Niveau und Fertigkeit, um einen Übungstest zu finden."],
      ["Deutsch für Gesundheitsberufe (Beta)", "Übe Deutsch mit Szenarien aus Gesundheits- und Pflegeberufen."],
      ["Live-Duell", "Tritt mit einem Freund oder einer Freundin in einem 75-sekündigen Deutschspiel an."],
      ["Lernassistent Fino", "Stell dem KI-Assistenten Fino beim Lernen eine Frage."],
      ["Bücher nach Sprachniveau", "Verbessere dein Leseverstehen mit Büchern auf deinem Deutschniveau."],
      ["Übungsbereich", "Übe Grammatik und Aussprache oder arbeite gezielt an schwierigen Themen."],
      ["Spiele", "Trainiere der, die und das spielerisch im Artikelregen und in weiteren Kurzspielen."],
      ["Podcasts & Hörverstehen", "Übe Hörverstehen mit Alltagssituationen und prüfe dein Verständnis mit einem kurzen Quiz."]
    ]
  }
};

let currentLang = PAGE_LANG && I18N[PAGE_LANG] ? PAGE_LANG : "en";
let currentLevel = "A1";
let currentWordKey = "hinter";
let savedWords = new Set();
let currentAudioPlayer = null;
let updateAppGallery;

function resolveAssetPath(srcPath) {
  if (!srcPath) return srcPath;
  if (srcPath.startsWith("./")) return ASSET_BASE + srcPath.slice(1);
  return srcPath;
}

function setupAppGallery() {
  const demo = document.getElementById("demo");
  if (!demo) return;

  // The other language pages share this script and can use the same gallery.
  let gallery = document.getElementById("app-gallery");
  if (!gallery) {
    gallery = document.createElement("section");
    gallery.id = "app-gallery";
    gallery.className = "app-gallery";
    gallery.setAttribute("aria-labelledby", "app-gallery-title");
    gallery.hidden = true;
    demo.before(gallery);
  }

  gallery.innerHTML = `
    <div class="container app-gallery-container">
      <div class="section-header app-gallery-header">
        <h2 id="app-gallery-title"></h2>
      </div>
      <div class="app-gallery-grid">${GALLERY_SCREENS.map(() => `
        <article class="app-gallery-card">
          <div class="app-gallery-stage">
            <button class="device-frame" type="button" aria-haspopup="dialog">
              <img alt="" width="780" height="1688" loading="lazy" decoding="async">
              <span class="app-gallery-enlarge" aria-hidden="true">⤢</span>
            </button>
          </div>
          <div class="app-gallery-caption">
            <h3></h3>
            <p></p>
          </div>
        </article>`).join("")}
      </div>
      <div class="app-gallery-cta">
        <a class="btn btn-primary" href="#launch"></a>
      </div>
    </div>
    <dialog class="app-gallery-dialog" aria-labelledby="app-gallery-preview-title">
      <figure class="app-gallery-preview">
        <figcaption id="app-gallery-preview-title"></figcaption>
        <form method="dialog">
          <button class="app-gallery-close" type="submit" autofocus>×</button>
        </form>
        <img width="780" height="1688" decoding="async">
      </figure>
    </dialog>`;

  const heading = gallery.querySelector("h2");
  const cta = gallery.querySelector(".app-gallery-cta a");
  const cards = Array.from(gallery.querySelectorAll(".app-gallery-card"), (card) => ({
    title: card.querySelector("h3"),
    description: card.querySelector("p"),
    button: card.querySelector("button"),
    image: card.querySelector("img")
  }));
  const dialog = gallery.querySelector("dialog");
  const previewTitle = dialog.querySelector("figcaption");
  const previewImage = dialog.querySelector("img");
  const closeButton = dialog.querySelector("button");
  let activeCard;

  function updatePreview() {
    previewTitle.textContent = activeCard.title.textContent;
    previewImage.alt = activeCard.description.textContent;
    previewImage.src = activeCard.image.src;
  }

  cards.forEach((card) => {
    card.button.addEventListener("click", () => {
      activeCard = card;
      updatePreview();
      dialog.showModal();
    });
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => activeCard.button.focus({ preventScroll: true }));

  return (lang) => {
    const galleryLang = Object.hasOwn(GALLERY_COPY, lang) ? lang : "en";
    const copy = GALLERY_COPY[galleryLang];
    gallery.lang = galleryLang;
    gallery.dir = "ltr";
    heading.textContent = copy.title;
    cta.textContent = copy.cta;
    closeButton.setAttribute("aria-label", copy.close);
    cards.forEach((card, index) => {
      const [title, description] = copy.cards[index];
      card.title.textContent = title;
      card.description.textContent = description;
      card.button.setAttribute("aria-label", `${copy.enlarge} · ${title}`);
      card.image.src = resolveAssetPath(`./screens/${galleryLang}-${GALLERY_SCREENS[index]}.png`);
    });
    if (dialog.open) updatePreview();
    gallery.hidden = false;
  };
}

function detectInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get("lang");
    if (qLang && I18N[qLang.toLowerCase()]) return qLang.toLowerCase();
  } catch {}
  if (PAGE_LANG && I18N[PAGE_LANG]) return PAGE_LANG;
  return "en";
}

function switchPageLanguage(lang) {
  if (!I18N[lang]) return;
  try {
    localStorage.setItem("lernfino_web_lang", lang);
  } catch {}
  if (PAGE_LANG && lang !== PAGE_LANG && window.location.protocol !== "file:") {
    const hash = window.location.hash || "";
    const target = lang === "en" ? `${ASSET_BASE}/${hash}` : `${ASSET_BASE}/${lang}/${hash}`;
    window.location.href = target;
    return;
  }
  setLanguage(lang);
}

function interpretWaitlistResponse(ok, status, rawText) {
  let data = null;
  try {
    data = rawText ? JSON.parse(rawText) : null;
  } catch {
    data = null;
  }
  const statusVal = String((data && (data.status || data.result || data.state)) || "").toLowerCase();
  if (
    data &&
    (data.duplicate === true ||
      statusVal === "duplicate" ||
      statusVal === "already_registered" ||
      statusVal === "exists")
  ) {
    return { kind: "duplicate" };
  }
  if (
    ok &&
    data &&
    data.ok !== false &&
    data.success !== false &&
    (data.ok === true ||
      data.success === true ||
      statusVal === "ok" ||
      statusVal === "success" ||
      statusVal === "created" ||
      statusVal === "subscribed" ||
      statusVal === "added")
  ) {
    return { kind: "success" };
  }
  const reason = (data && (data.error || data.message)) || (status ? `HTTP ${status}` : "network");
  return { kind: "error", reason: String(reason) };
}

function stopAudio() {
  if (currentAudioPlayer) {
    currentAudioPlayer.pause();
    currentAudioPlayer.currentTime = 0;
    currentAudioPlayer = null;
  }
}

function playAudioFile(srcPath, fallbackWord) {
  stopAudio();
  if (srcPath) {
    const resolved = resolveAssetPath(srcPath.split("?")[0]);
    const cleanPath = resolved + "?v=20261209";
    const audio = new Audio(cleanPath);
    currentAudioPlayer = audio;
    audio.play().catch(() => {
      if (fallbackWord) speakGermanSynthesis(fallbackWord);
    });
  } else if (fallbackWord) {
    speakGermanSynthesis(fallbackWord);
  }
}

function speakGermanSynthesis(text) {
  if (!("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "de-DE";
    utter.rate = 0.94;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore speech synthesis errors
  }
}

function setLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  localStorage.setItem("lernfino_web_lang", lang);
  document.documentElement.lang = lang;
  document.title = I18N[lang].pageTitle;

  // Update all [data-i18n] text
  const privacyUrl = resolveAssetPath("./privacy/#waitlist-privacy-" + (["tr", "de"].includes(lang) ? lang : "en"));
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = I18N[lang][key];
    if (val !== undefined) {
      el.innerHTML = val.replace("{privacyUrl}", privacyUrl);
    }
  });

  // Update input placeholder
  const emailInput = document.getElementById("emailInput");
  if (emailInput) {
    emailInput.placeholder = I18N[lang]["launch.emailPlaceholder"];
  }

  // Update select options (Fix for dropdown options not translating)
  const levelSelect = document.getElementById("levelSelect");
  if (levelSelect) {
    const optMap = {
      A1: I18N[lang]["launch.optA1"],
      A2: I18N[lang]["launch.optA2"],
      B1: I18N[lang]["launch.optB1"],
      B2: I18N[lang]["launch.optB2"]
    };
    Array.from(levelSelect.options).forEach((opt) => {
      if (optMap[opt.value]) {
        opt.textContent = optMap[opt.value];
      }
    });
  }

  // Update language button active states
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  const langSelectEl = document.getElementById("langSelect");
  if (langSelectEl) langSelectEl.value = lang;

  updateAppGallery?.(lang);
  renderDemoStage();
  renderDictionaryCard();
}

function renderDemoStage() {
  const levelData = DEMO_LEVELS[currentLevel];
  const storyTitleEl = document.getElementById("demoStoryTitle");
  const badgeEl = document.getElementById("demoLevelBadge");
  const sentenceEl = document.getElementById("demoGermanSentence");
  const transEl = document.getElementById("demoSentenceTranslation");

  if (storyTitleEl) storyTitleEl.textContent = levelData.storyTitle;
  if (badgeEl) badgeEl.textContent = (levelData.badge[currentLang] || levelData.badge.en);
  if (transEl) transEl.textContent = (levelData.translation[currentLang] || levelData.translation.en);

  if (sentenceEl) {
    sentenceEl.innerHTML = "";
    levelData.words.forEach((tok) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "interactive-word" + (tok.key === currentWordKey ? " selected" : "");
      btn.textContent = tok.label;
      btn.addEventListener("click", () => {
        currentWordKey = tok.key;
        renderDemoStage();
        renderDictionaryCard();

        const entry = WORD_DICTIONARY[currentWordKey];
        if (entry) {
          playAudioFile(entry.audioFile, entry.headword);
        }
      });
      sentenceEl.appendChild(btn);
      sentenceEl.appendChild(document.createTextNode(" "));
    });
  }
}

function renderDictionaryCard() {
  const entry = WORD_DICTIONARY[currentWordKey] || WORD_DICTIONARY.hinter;
  document.getElementById("dictArticle").textContent = (entry.article[currentLang] || entry.article.en);
  document.getElementById("dictHeadword").textContent = entry.headword;
  document.getElementById("dictMeaning").textContent = (entry.meaning[currentLang] || entry.meaning.en);
  document.getElementById("dictGrammarNote").textContent = (entry.grammar[currentLang] || entry.grammar.en);
  document.getElementById("dictExampleDe").textContent = entry.exampleDe;
  document.getElementById("dictExampleTr").textContent = (entry.exampleTr[currentLang] || entry.exampleTr.en);
  document.getElementById("dictWordAudioLabel").textContent = I18N[currentLang]["demo.listenWord"];

  const saveBtn = document.getElementById("saveWordBtn");
  const saveIcon = document.getElementById("saveWordIcon");
  const saveText = document.getElementById("saveWordText");
  const isSaved = savedWords.has(currentWordKey);

  if (saveBtn && saveIcon && saveText) {
    saveIcon.textContent = isSaved ? "" : "＋";
    saveText.textContent = isSaved ? I18N[currentLang]["demo.savedBtn"] : I18N[currentLang]["demo.saveBtn"];
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Theme
  const savedTheme = localStorage.getItem("lernfino_web_theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("lernfino_web_theme", next);
    });
  }

  // Clear legacy localStorage waitlist email backup if present
  try {
    localStorage.removeItem("lernfino_waitlist");
  } catch {}

  // Preselect level from ?level= query parameter (e.g. from /level-test/)
  try {
    const qLevel = (new URLSearchParams(window.location.search).get("level") || "").toUpperCase();
    const levelSelectEl = document.getElementById("levelSelect");
    if (levelSelectEl && ["A1", "A2", "B1", "B2"].includes(qLevel)) {
      levelSelectEl.value = qLevel;
    }
  } catch {}

  // Language select (all 15 languages)
  const langSelect = document.getElementById("langSelect");
  if (langSelect) {
    langSelect.addEventListener("change", () => switchPageLanguage(langSelect.value));
  }

  // Language buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang) switchPageLanguage(lang);
    });
  });

  document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang-switch");
      if (lang) {
        switchPageLanguage(lang);
        if (!PAGE_LANG || window.location.protocol === "file:") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    });
  });

  // CEFR Level Switcher
  document.querySelectorAll(".cefr-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lvl = btn.getAttribute("data-level");
      if (!lvl || !DEMO_LEVELS[lvl]) return;
      currentLevel = lvl;
      currentWordKey = DEMO_LEVELS[lvl].words[0].key;

      document.querySelectorAll(".cefr-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-level") === lvl);
      });

      renderDemoStage();
      renderDictionaryCard();
    });
  });

  // Speak Sentence (Plays real studio book audio!)
  const speakSentenceBtn = document.getElementById("speakSentenceBtn");
  if (speakSentenceBtn) {
    speakSentenceBtn.addEventListener("click", () => {
      const audioPath = DEMO_LEVELS[currentLevel].audioFile;
      playAudioFile(audioPath, null);
    });
  }

  // Speak Word (Plays real studio dictionary audio!)
  const speakWordBtn = document.getElementById("speakWordBtn");
  if (speakWordBtn) {
    speakWordBtn.addEventListener("click", () => {
      const entry = WORD_DICTIONARY[currentWordKey];
      if (entry) {
        playAudioFile(entry.audioFile, entry.headword);
      }
    });
  }

  // Save Word (SRS Simulation)
  const saveWordBtn = document.getElementById("saveWordBtn");
  if (saveWordBtn) {
    saveWordBtn.addEventListener("click", () => {
      if (savedWords.has(currentWordKey)) {
        savedWords.delete(currentWordKey);
      } else {
        savedWords.add(currentWordKey);
      }
      renderDictionaryCard();
    });
  }

  // Launch Notification Form (Required unchecked consent, verified CORS response, neutral duplicate handling, retry support)
  const notifyForm = document.getElementById("notifyForm");
  const emailInput = document.getElementById("emailInput");
  const consentCheckbox = document.getElementById("consentCheckbox");
  const levelSelect = document.getElementById("levelSelect");
  const formFeedback = document.getElementById("formFeedback");
  const feedbackMessage = document.getElementById("feedbackMessage");
  const feedbackFinoImg = formFeedback ? formFeedback.querySelector(".feedback-fino-img") : null;
  const formRetryBtn = document.getElementById("formRetryBtn");
  const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbz0gSh1Sguut_86bbIYPC1Dtd4Y7MxpNpJceBm8p7lxmB6bhQwha20FN-L49fGmtGEk/exec";

  function showFormFeedback(state, text, showRetry) {
    if (!formFeedback) return;
    formFeedback.classList.remove("is-pending", "is-duplicate", "is-error", "is-visible");
    if (state) formFeedback.classList.add(state);
    formFeedback.classList.add("is-visible");
    formFeedback.style.display = "flex";
    formFeedback.removeAttribute("hidden");
    if (feedbackFinoImg) {
      feedbackFinoImg.style.display = state === "is-error" ? "none" : "block";
    }
    if (feedbackMessage) {
      feedbackMessage.textContent = text;
    } else {
      formFeedback.textContent = text;
    }
    if (formRetryBtn) {
      formRetryBtn.hidden = !showRetry;
      formRetryBtn.textContent = I18N[currentLang]["launch.retryBtn"] || "Try Again";
    }
  }

  let isSubmittingWaitlist = false;

  async function submitWaitlist() {
    if (!notifyForm || !emailInput || !formFeedback || isSubmittingWaitlist) return;
    const email = emailInput.value.trim();
    const level = levelSelect ? levelSelect.value : "B1";
    if (!email) return;
    if (consentCheckbox && !consentCheckbox.checked) {
      showFormFeedback("is-error", I18N[currentLang]["launch.consentError"], false);
      consentCheckbox.focus();
      return;
    }

    const submitBtn = notifyForm.querySelector("button[type='submit']");
    isSubmittingWaitlist = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.style.opacity = "0.7";
    }
    showFormFeedback("is-pending", I18N[currentLang]["launch.pendingMsg"], false);

    try {
      const res = await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "cors",
        credentials: "omit",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({
          email: email,
          level: level,
          lang: currentLang,
          consent: true,
          source: "lernfino.com",
          page: window.location.pathname
        })
      });
      const rawText = await res.text();
      const outcome = interpretWaitlistResponse(res.ok, res.status, rawText);

      if (outcome.kind === "success") {
        const msg = I18N[currentLang]["launch.successMsg"].replace("{email}", email);
        showFormFeedback("", msg, false);
        emailInput.value = "";
        if (consentCheckbox) consentCheckbox.checked = false;
      } else if (outcome.kind === "duplicate") {
        showFormFeedback("is-duplicate", I18N[currentLang]["launch.duplicateMsg"], false);
      } else {
        const errMsg = I18N[currentLang]["launch.errorMsg"].replace("{reason}", outcome.reason);
        showFormFeedback("is-error", errMsg, true);
      }
    } catch (err) {
      const reason = err && err.message ? err.message : "network";
      const errMsg = I18N[currentLang]["launch.errorMsg"].replace("{reason}", reason);
      showFormFeedback("is-error", errMsg, true);
    } finally {
      isSubmittingWaitlist = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.style.opacity = "";
      }
    }
  }

  if (notifyForm && emailInput && formFeedback) {
    notifyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      submitWaitlist();
    });
    if (formRetryBtn) {
      formRetryBtn.addEventListener("click", () => {
        submitWaitlist();
      });
    }
  }

  // Initial render
  updateAppGallery = setupAppGallery();
  setLanguage(detectInitialLang());
});
