# Hobin Olsun

440 hobiyi başlangıç maliyeti, zaman, ortam ve kişisel tercihlerle karşılaştıran Türkçe bir web uygulaması. Vite, HTML, CSS ve JavaScript kullanır.

## Yerelde çalıştırma

Node.js ve npm ile proje kökünde çalıştır.

```sh
npm ci
npm run dev
```

Varsayılan geliştirme adresi [localhost:3000](http://localhost:3000). Yalnızca yerel erişim için `npm run dev -- --host 127.0.0.1` kullanabilirsin.

## Test ve derleme

- `npm test` katalog tutarlılığını, 35 örnek profili, puanlama kurallarını ve fiyat işlemlerini kontrol eder. Fiyat testleri geçici bir klasöre yazar.
- `npm run build` üretim dosyalarını `dist/` altında oluşturur. `npm run preview` bu çıktıyı sunar.
- `npm run test:ui` derlenmiş siteyi geçici bir sunucuda Chrome ve Playwright ile sınar. Bu ek test için Chrome ve Playwright gerekir. Yerel kurulumda `npm install --no-save --package-lock=false playwright` kullanılabilir. Harici bir Playwright kurulumu için `PLAYWRIGHT_PATH` modülün dizinini gösterebilir. Test dış istekleri engeller ve sistem panosu yerine geçici bir kopya kullanır.

## Uyum testi

| Mod | Soru |
| --- | ---: |
| Hızlı | 8 |
| Dengeli | 14 |
| Detaylı | 20 |

Ana öneri eşiği varsayılan olarak %75, ayar aralığı %40–90. Alternatifler eşiğin en fazla 20 puan altında kalabilir ve en az %40 uyum gerektirir. Yalnızca sınır belirten yanıtlarla en yüksek puan %79, diğer tercihlerle %89. %90 ve üzeri için güçlü bir temel motivasyon, iki farklı güçlü uyum alanı ve bütçe ya da süre aşımı olmaması gerekir.

Başlangıç ve aylık bütçede %10, haftalık sürede %25 üzerindeki aşımlar hobiyi ana listeden çıkarır. Kırmızı çizgilerde esneme uygulanmaz. Yalnızca kırmızı çizgi seçilirse uygun hobiler puansız gösterilir.

`src/schedule.js` haftalık minimumu ve ilk haftanın toplamını karşılaştırır. Zaman kırmızı çizgisi seçildiğinde kısa seanslar için hiçbir gün 30 dakikayı geçemez. Uzun seanslar için en az bir gün 60 dakika sürmelidir.

## Katalog ve fiyatlar

- `src/data/hobbies.js` katalog, ekipman ve fiyat kayıtlarını içerir. `src/data/guides/` rehberleri, `src/data/hobbyMedia.json` görsel eşlemelerini tutar.
- `npm run data:merge` rehber ve görselleri katalogla eşler. Fiyatları ve ekipmanı korur. `npm run validate` aynı kaynakların eşleşmesini yazmadan kontrol eder.
- `vite.config.js` ilk yükleme için arama ve puanlama verilerini hazırlar. Hobi detayları 40 kayıtlık gruplar halinde istek üzerine yüklenir.
- `npm run prices:export` ekipmanları `data/hobby-prices.csv` dosyasına yazar. `npm run prices:import` ile içe aktarırken değişecek her hobinin tüm ekipman satırlarını ekle. Eksik, yinelenen veya adı değişmiş ekipman satırları reddedilir.
- `npm run prices:audit` fiyat dağılımını gösterir. `npm run prices:sync` zorunlu maliyetleri ve kademeleri yeniden hesaplar. Tarih değişikliği için `--date=YYYY-MM` kullanılır. Kategori bazında örnek kullanım `npm run prices:scale -- --category=craft_making --factor=1.10 --date=2026-12`.

## Lisans

MIT
