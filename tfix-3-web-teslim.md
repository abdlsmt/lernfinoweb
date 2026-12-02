# TFIX-3-WEB teslimi

Ukraynaca günlük hata raporu üst sınırı `щонайбільше 20`, Portekizce hata türü `tipo de erro` olarak düzeltildi. İki paragraf da önceki `8cdb924` sürümüyle eşleşiyor. Almanca hesap silme metninde `weder Namen noch E-Mail-Adressen noch Inhalte` kullanıldı. Aynı saklama kuralının geçtiği hesap silme ve gizlilik sayfalarında terim `Reservierung von KI-Kontingenten` olarak sadeleştirildi.

## İngilizce saklama kaynakları

`ar`, `es`, `fr`, `hi`, `id`, `it`, `pl`, `pt`, `ru`, `uk`, `vi` ve `zh` için metinler iki sayfanın İngilizce HTML bloklarından geliyor.

| Kaynak | İngilizce metin |
| --- | --- |
| [Gizlilik · hata raporları](privacy/index.html#L360) | Automatically deleted after **90 days** |
| [Gizlilik · maliyet kayıtları, silme makbuzları ve yedekler](privacy/index.html#L384) | A daily cleanup removes cost records 90 days after the last AI quota reservation and receipts 90 days after they are created. For older receipts without a date, the period starts when this retention rule takes effect. Database backups are kept for up to 30 days. |
| [Hesap silme · anonim maliyet kayıtları ve silme makbuzları](delete-account/index.html#L245) | **Anonymous cost metrics & random deletion receipt:** These records contain no email, name, or content. A daily cleanup removes AI budget cost records 90 days after the last AI quota reservation and receipts confirming deletion 90 days after they are created. For older receipts without a date, the period starts when this retention rule takes effect. |
| [Hesap silme · hata raporları](delete-account/index.html#L246) | **Pseudonymized technical error reports:** Not linked to your account and contain no IP address; automatically deleted after **90 days**. |
| [Hesap silme · yedekler](delete-account/index.html#L247) | **Database backups:** Copies in server backups are purged at the end of the provider backup cycle (up to **30 days**); deleted accounts are not restored. |

`legal.js` içinde 12 dil `LEGAL_NOTE_LANGS` altında tanımlı. `setLegalLanguage()` bunlar için `lang` değerini `en` seçiyor ve ilgili HTML bloğunu gösteriyor. Gizlilik sayfasında ayrıca `ERROR_REPORTS_LANGS` içindeki çevrilmiş hata raporu paragrafı `#errorReportsPara` alanına yazılıyor. Bu paragraf da 90 günlük süreyi içeriyor. [Dil listesi](legal.js#L212) · [İngilizce seçimi](legal.js#L286) · [HTML bloğunun gösterilmesi](legal.js#L351) · [Hata raporu paragrafı](legal.js#L311)

## Doğrulama

Birincil `C:\Users\SAYGI\Almancauygulamasi\lernfinoweb` checkout’unda `node --check legal.js`, `node --test tests/tools.test.cjs` (2/2) ve değiştirilen kaynak dosyalarının `git diff --check` kontrolü geçti. Node VM kontrolü, 12 dilde iki sayfanın da İngilizce bloğu seçtiğini ve bu blokların `HEAD` ile eşleştiğini doğruladı.

İstenen `../lernfinoapp/docs/otomatik-denetim/tfix-3-web-teslim.md` yolu çalışma alanının yazma sınırı dışında. Rapor `lernfinoweb` köküne kaydedildi. Commit yapılmadı.

## Değişen dosyalar

- `legal.js`
- `delete-account/index.html`
- `privacy/index.html`
- `tfix-3-web-teslim.md`

KARAR: EKSİK
