# WEB-FIX-A6 teslimi

## Uygulanan değişiklikler

- Gizlilik ve hesap silme sayfalarının Türkçe, İngilizce ve Almanca metinlerine içerik bildirimindeki alanlar, çevrimdışı kuyruk ve hesaptan bağımsız 180 günlük saklama süresi eklendi. AI geri bildiriminde sonuç ve görev kimlikleri ile seçilen sebep, uygulamanın eklediği standart teknik üstveriden ayrı belirtildi.
- Gizlilik politikasında yazma taslakları ve form cevapları öğrenme verileri tablosuna eklendi. Oturum açıkken bu verilerin Supabase ile otomatik eşitlendiği ve Gemini'ye isteğe bağlı değerlendirmenin açık rıza gerektiren ayrı bir işlem olduğu açıklandı. Hesap silme sayfası eşitlenen bu verileri silinenler arasında listeliyor.
- Her iki sayfa ses kayıtlarının cihazdaki AI kuyruğunda 7 gün sonunda süresinin dolduğunu, sonraki kuyruk kontrolünde temizlendiğini ve daha erken silme yolunu açıklıyor.
- Apple ile Giriş yetkisinin hesap silme işlemi sırasında iptal edildiği ve uygulama isterse aynı Apple Hesabıyla yeniden giriş gerektiği belirtildi. Web sayfası e-posta ile silme talebi hazırlıyor. Apple açıklaması sunucu teslimi ve yerel işlev koduyla karşılaştırıldı.
- `legal.js` iki sayfanın 26 Kasım 2026 güncelleme tarihini üç dilde gösteriyor. Ek 12 dil yeni metinleri mevcut İngilizce içerik bloğundan alıyor.

## 12 dil için çevrilecek İngilizce metinler

Hedef diller İspanyolca (`es`), Portekizce (`pt`), Fransızca (`fr`), İtalyanca (`it`), Lehçe (`pl`), Arapça (`ar`), Rusça (`ru`), Ukraynaca (`uk`), Hintçe (`hi`), Vietnamca (`vi`), Endonezce (`id`) ve Çince (`zh`).

| Sayfa ve konum | İngilizce kaynak metin |
| --- | --- |
| Gizlilik, bölüm 2, öğrenme verileri tablosu | **Learning Progress & SRS Flashcards** — Reading progress, vocabulary cards, practice/exam scores, writing drafts, form answers, theme and language settings |
| Gizlilik, bölüm 2, içerik bildirimi | **Content issue reports.** When you report a content issue, Lernfino sends the content ID, screen type and path, selected categories, your exercise answer and the expected answer if applicable, your optional note, interface language, app version, platform, time, and a random installation ID. Offline reports may wait on your device until they can be sent. Reports received by the server are stored independently of your account and deleted automatically 180 days after receipt. |
| Hesap silme, bölüm 2, saklanan kayıtlar | **Content issue reports.** When you report a content issue, Lernfino sends the content ID, screen type and path, selected categories, your exercise answer and the expected answer if applicable, your optional note, interface language, app version, platform, time, and a random installation ID. Offline reports may wait on your device until they can be sent. Reports received by the server are stored independently of your account and deleted automatically 180 days after receipt, even if you delete your account. |
| İki sayfa, bölüm 2, AI geri bildirim bildirimi | **Reporting AI feedback.** The only feedback-related fields sent are the result ID, the task ID, and the reason you select. Standard technical metadata accompanies the report, and the same 180-day retention period applies. |
| Gizlilik, bölüm 2, bulut eşitlemesi | **Cloud sync of learning data.** When you are signed in, Lernfino automatically syncs your writing drafts and form answers to Supabase as part of your learning progress. Sending a submission to Google Gemini for an optional AI evaluation is a separate step and requires your explicit consent. |
| Hesap silme, bölüm 2, silinen veriler | Writing drafts and form answers synced to Supabase, |
| Gizlilik, bölüm 3 ve hesap silme, bölüm 2, ses kuyruğu | **On-device AI audio queue.** Pending audio recordings expire after 7 days. The app deletes them after a successful evaluation or the first time it checks the queue after expiry. To delete a recording sooner, go to **Practice → AI speaking exam → Waiting to send** and select **Delete waiting submission** for that recording. |
| Gizlilik, bölüm 8 ve hesap silme, bölüm 2, Apple ile Giriş | **Sign in with Apple revocation.** When a Lernfino account linked to Sign in with Apple is deleted, Lernfino revokes its Sign in with Apple authorization. If prompted, sign in again with the same Apple Account to complete deletion. |
| İki sayfa, üst bilgi | Last Updated: November 26, 2026 |
| Gizlilik, bölüm 9, yürürlük tarihi | **Effective / Last Updated Date:** November 26, 2026 |

## Doğrulama

Yerel kontroller `C:\Users\SAYGI\Almancauygulamasi\lernfinoweb` ana çalışma kopyasında yapıldı.

- `node --check legal.js` başarılı.
- `node --test tests/tools.test.cjs` başarılı (2/2).
- Yerel HTML ve JavaScript kontrolünde her sayfadaki kimliklerin benzersizliği, üç dildeki açıklamalar, 12 dilin İngilizce içerik seçimi ve 10 çeviri satırının kaynakla eşleşmesi doğrulandı.
- `git diff --check` başarılı.

## Değişen dosyalar

- `privacy/index.html`
- `delete-account/index.html`
- `legal.js`
- `web-fix-a6-teslim.md`

KARAR: TAMAM
