# WEB-ÇEVİRİ-A6 teslimi

Kullanıcının sağladığı 180 metin, `web-a6-metinler.json` konumlarına ve `tfix-3-web-teslim.md` saklama tablosuna göre ana çalışma kopyasına alındı. Gizlilik ve hesap silme sayfalarında dil başına 19 konum güncellendi.

## Dil başına eklenenler

| Dil | Gizlilik | Hesap silme |
| --- | --- | --- |
| İspanyolca (`es`) | 7 A6 + 2 saklama | 5 A6 + 3 saklama |
| Portekizce (`pt`) | 7 A6 + 2 saklama | 5 A6 + 3 saklama |
| Fransızca (`fr`) | 7 A6 + 2 saklama | 5 A6 + 3 saklama |
| İtalyanca (`it`) | 7 A6 + 2 saklama | 5 A6 + 3 saklama |
| Lehçe (`pl`) | 7 A6 + 2 saklama | 5 A6 + 3 saklama |
| Arapça (`ar`) | 7 A6 + 2 saklama, sağdan sola | 5 A6 + 3 saklama, sağdan sola |
| Rusça (`ru`) | 7 A6 + 2 saklama | 5 A6 + 3 saklama |
| Ukraynaca (`uk`) | 7 A6 + 2 saklama | 5 A6 + 3 saklama |
| Hintçe (`hi`) | 7 A6 + 2 saklama | 5 A6 + 3 saklama |
| Vietnamca (`vi`) | 7 A6 + 2 saklama | 5 A6 + 3 saklama |
| Endonezce (`id`) | 7 A6 + 2 saklama | 5 A6 + 3 saklama |
| Çince (`zh`) | 7 A6 + 2 saklama | 5 A6 + 3 saklama |

- **Gizlilik.** Öğrenme verileri hücresi, 180 günlük içerik ve AI geri bildirim bildirimleri, Supabase eşitlemesi, yedi günlük ses kuyruğu, Apple yetki iptali ve yürürlük tarihi. Saklama kapsamında hata raporlarının 90 günlük süresi ve maliyet kayıtları, silme makbuzları ile yedeklerin süreleri.
- **Hesap silme.** Apple yetki iptali, eşitlenen taslak ve form cevapları, yedi günlük ses kuyruğu ve 180 günlük içerik ve AI geri bildirim bildirimleri. Saklama kapsamında anonim maliyet ve silme makbuzu, teknik hata raporları ve yedekler.
- **Üst bilgi.** Tablodaki konumlara ek olarak 26 Kasım 2026 güncelleme etiketi her sayfada bir kez gösteriliyor.

## İngilizce kalan bölümler

Aşağıdaki liste 12 dilin tümü için geçerli. Kaynak dosyalar bu alanlar için metin içermiyor.

| Sayfa | İngilizce kalan içerik |
| --- | --- |
| İki sayfa | Görünür üst ve alt menüler, sayfa başlıkları ve alt başlıkları, belge sekmeleri, güncelleme tarihi dışındaki üst bilgi etiketleri ve alt bilgideki tanıtım, marka açıklaması ve telif metinleri |
| Gizlilik | Açılış özeti ve 1. bölümdeki veri sorumlusu bilgileri |
| Gizlilik | 2. bölümün başlığı, girişi, tablo başlıkları ve çevrilen üç hücre dışındaki tablo metinleri |
| Gizlilik | 3. bölümün başlığı ve ses kuyruğu dışındaki AI ve mikrofon maddeleri |
| Gizlilik | 4. ve 5. bölümlerdeki reklam tercihleri ve bekleme listesi formu açıklamaları |
| Gizlilik | 6. bölümdeki sağlayıcı listesi, bağlantı etiketleri ve aktarım güvenceleri. Mevcut Supabase bölge açıklaması seçilen dilde görüntüleniyor. |
| Gizlilik | 7. bölümdeki yaş koşulu, 8. bölümdeki haklar ve itiraz bilgileri, Apple iptali dışındaki hak maddeleri, 9. bölümdeki güvenlik ve iletişim metni |
| Hesap silme | Uygulama ve geliştirici özeti, abonelik uyarısı ve mağaza bağlantısı etiketleri, 1. bölümdeki cihaz verisi silme adımları |
| Hesap silme | 2. bölümün başlığı ve girişi, iki liste başlığı, eşitlenen taslak ve cevaplar dışındaki silinen veri maddeleri, satın alma ve vergi kayıtları maddesi ve işlem süresi |
| Hesap silme | 3. bölümdeki e-posta formu, düğme ve hazır e-posta metni, 4. bölümdeki uygulama içi silme adımları |

Tarayıcı sekmesi başlıkları ve bazı erişilebilirlik etiketleri mevcut Türkçe metni kullanıyor.

## Doğrulama ve sorunlar

- Kontroller birincil `C:\Users\SAYGI\Almancauygulamasi\lernfinoweb` çalışma kopyasında yapıldı.
- Chromium iki sayfayı 12 dilde yerel dosyalardan açtı. 228 metin konumu, 10 dil geçişi, bağlantılar, etiket hedefleri, Arapça metin yönü ve hesap silme e-postası doğrulandı. Koşullar sayfasının mevcut dil seçimi de kontrol edildi.
- Yerel HTML denetimi iki belgenin etiket yapısını, tablo ve liste yerleşimlerini, benzersiz kimlikleri ve 180 kaynak parçasını kontrol etti. Türkçe, İngilizce ve Almanca metinlerin önceki sürümle eşleştiği doğrulandı.
- `node --check legal.js`, `node --test tests/tools.test.cjs` (2/2) ve `git diff --check` geçti. Kalan içerik boşlukları yukarıda listelendi.

KARAR: TAMAM

KARAR: Kısmi çeviriler mevcut sayfa yapısına yerleştirildi. İki sayfadaki dil bildirimi, mevcut bağlayıcı dil cümlesini gösteriyor.

## Değişen dosyalar

- `privacy/index.html`
- `delete-account/index.html`
- `legal.js`
- `styles.css`
- `web-ceviri-a6-teslim.md`
