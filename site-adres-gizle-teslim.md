# Lernfino adres düzenlemesi

- Ev adresi, Künye’nin hizmet sağlayıcı bölümünde bir kez görünüyor.
- Kullanım Koşulları ve Gizlilik Politikası, posta adresi için Künye’ye bağlantı veriyor. Künye’ye altbilgiden de ulaşılabiliyor.
- Değişiklikler yerelde kontrol edildi. Teslim ana çalışma kopyasında.

## Değişen dosyalar

- `imprint/index.html` — Adres birinci bölümde tutuldu. Üçüncü bölümde yukarıdaki adrese atıf var. Respecode’un hukuki statüsü ikinci bölümde yer alıyor. Sayfaya `noindex, nofollow` eklendi.
- `terms/index.html` — Birinci maddede hizmet sağlayıcının adı, destek e-postası ve Künye bağlantısı yer alıyor.
- `privacy/index.html` — Veri sorumlusu bölümünde ad ve e-posta korundu. Posta adresi satırı Künye’ye bağlandı.
- `legal.js` — Adres satırındaki tek HTML öğesi seçilen dilin hizmet sağlayıcı bölümüne taşınıyor.
- `sitemap.xml` — Künye URL’si çıkarıldı.
- `site-adres-gizle-teslim.md` — Teslim raporu.

## Adresin tek kaynağı

Yerel `/imprint/` sayfasının birinci bölümü, [`imprint/index.html`](imprint/index.html#L127) içindeki `id="imprint-address"` öğesi. Posta adresi değiştiğinde yalnızca bu öğenin metni güncellenir.

## Doğrulama

- İlk tam aramada adres `imprint/index.html`, `terms/index.html` ve `privacy/index.html` dosyalarında bulundu. Son aramada yalnızca `imprint/index.html` eşleşti. Arama, kökü, dil klasörlerini, `legal.js` dosyasını ve yerel `web2-build` kaynaklarını kapsadı.
- `robots.txt` dosyasında Künye’ye özel bir kayıt yoktu. Genel tarama izni, arama motorunun sayfadaki `noindex` yönergesini okuyabilmesini sağlıyor. [Google Search Central](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- `C:\Users\SAYGI\Almancauygulamasi\lernfinoapp\src` ve `public` klasörleri tarandı. Adres eşleşmesi bulunmadı.
- Tarayıcı kontrolleri ve iki mevcut test ana çalışma kopyasında (`C:\Users\SAYGI\Almancauygulamasi\lernfinoweb`) çalıştırıldı. Üç yasal sayfa 15 dil seçeneğiyle ve 15 ana sayfanın altbilgi bağlantısı yerelde doğrulandı. TR, EN ve DE dışındaki dil seçenekleri, mevcut İngilizce yedek metni kullanıyor.

## Yerel ekran görüntüleri

Dokuz PNG, Git tarafından yok sayılan `web2-build/site-adres-gizle-ekran/` klasöründe.

| Sayfa | TR | EN | DE |
| --- | --- | --- | --- |
| Künye | [TR](web2-build/site-adres-gizle-ekran/imprint-tr.png) | [EN](web2-build/site-adres-gizle-ekran/imprint-en.png) | [DE](web2-build/site-adres-gizle-ekran/imprint-de.png) |
| Kullanım Koşulları | [TR](web2-build/site-adres-gizle-ekran/terms-tr.png) | [EN](web2-build/site-adres-gizle-ekran/terms-en.png) | [DE](web2-build/site-adres-gizle-ekran/terms-de.png) |
| Gizlilik Politikası | [TR](web2-build/site-adres-gizle-ekran/privacy-tr.png) | [EN](web2-build/site-adres-gizle-ekran/privacy-en.png) | [DE](web2-build/site-adres-gizle-ekran/privacy-de.png) |

KARAR: TAMAM
