# Hobin Olsun tasarım sözleşmesi

Hobi keşfi için sakin bir okuma alanı kur. Kırık beyaz sayfa, koyu mürekkep ve bol kenar boşluğu bir atölye defterini hatırlatsın. Karakteri başlıkların ritmi, kil rengi vurgular ve malzemenin dokusunu gösteren fotoğraflar versin. İlk bakışta kullanıcı hobinin adını, ona neden uyduğunu ve nasıl başlayabileceğini görebilsin.

## Renk

| Token | Değer | Kullanım |
| --- | --- | --- |
| `--paper` | `#FAF9F6` | Ana sayfa zemini |
| `--surface-muted` | `#F1F3EF` | Filtre alanı ve bölüm zemini |
| `--surface` | `#FFFFFF` | Kart, form ve açılır panel |
| `--primary` | `#236B63` | Birincil düğme, bağlantı, seçili kenarlık |
| `--primary-hover` | `#18534D` | Birincil eylem üzerine gelme ve basılma durumu |
| `--clay` | `#D9774A` | İllüstrasyon ve editoryal vurgu |
| `--ink` | `#202824` | Başlık ve gövde |
| `--ink-muted` | `#596661` | Açıklama, birim ve yardımcı metin |
| `--line` | `#DEE5E0` | Ayraçlar ve dekoratif kart kenarları |
| `--control-border` | `#74817A` | Form alanının sınırı |
| `--primary-soft` | `#E2F0EB` | Seçili seçenek zemini |
| `--clay-soft` | `#F9E9DF` | Malzeme ve başlangıç ipuçları |
| `--success` / `--success-soft` | `#286044` / `#E5F2E9` | Kaydedildi bildirimi |
| `--warning` / `--warning-soft` | `#79501F` / `#FBF0DA` | Dikkat gerektiren bilgi |
| `--danger` / `--danger-soft` | `#943D3F` / `#FAE9E7` | Hata ve silme işlemi |
| `--focus` | `#18534D` | Klavye odağı |

Birincil düğmede beyaz metin kullan. Kil rengini küçük metne veya beyaz yazılı düğmeye uygulama. Seçili kartta açık yeşil zemine koyu kenarlık ve onay işareti ekle. Durum mesajında anlamı kısa bir cümleyle ver. Kategori rengini kategori adıyla birlikte göster.

## Tipografi ve dil

`Caveat` yalnızca “Hobin Olsun” logosunda kullanılır. Arayüz, başlıklar, fiyatlar ve gövde için `Plus Jakarta Sans`, ardından `system-ui, sans-serif` kullan. Türkçe karakterleri kapsayan `latin-ext` ve temel Latin gliflerini yükle. Fontları `font-display: swap` ile sun. Belge dili `tr` olsun.

| Rol | Boyut | Ağırlık | Satır yüksekliği |
| --- | --- | --- | --- |
| Sayfa başlığı | `clamp(2rem, 1.45rem + 2.8vw, 4rem)` | 700 | 1.12 |
| Bölüm başlığı | `clamp(1.5rem, 1.2rem + 1.5vw, 2.5rem)` | 700 | 1.2 |
| Kart başlığı | `clamp(1.125rem, 1rem + 0.6vw, 1.5rem)` | 600 | 1.3 |
| Gövde | `clamp(1rem, 0.96rem + 0.2vw, 1.125rem)` | 400 | 1.6 |
| Etiket ve yardımcı metin | `clamp(0.875rem, 0.85rem + 0.12vw, 0.9375rem)` | 500 | 1.45 |

Paragrafları yaklaşık 65 karakter genişlikte tut. Türkçe başlıkları cümle düzeninde yaz. “Ne kadar vaktin var?” gibi tek, somut bir soru sor. Eylemi fiille anlat. “Başla”, “Hobiyi kaydet” ve “Filtreleri temizle” gibi ifadeler kullan. Tahmini fiyat ve sürelerin yanına birimlerini koy. Sayıları `1.200 TL`, `60,8 gün` ve `%25` biçiminde göster.

## Yerleşim ve yüzeyler

- Boşlukları 4 px tabanında kur. İkon ve metin arasında 8 px, kart içinde 16–24 px, bölümler arasında 32–64 px bırak.
- İçeriği en çok 1200 px genişlikte ortala. Telefonda 16 px, geniş ekranda en az 32 px yan boşluk kullan. Dar ekranda filtreler ve kartlar tek sütuna insin. Uzun Türkçe etiketler ikinci satıra geçebilsin.
- Form alanı ve düğmelerde 8 px, kartlarda 16 px, büyük panellerde 24 px köşe yarıçapı kullan. Tam yuvarlak biçimi kısa etiketler ve dairesel ikon düğmeleri için ayır.
- Kartı ince bir kenarlıkla tanımla. Açılır menü ve yüzen panel için `0 4px 16px rgb(32 40 36 / 8%)` gölge kullan.
- Hobi kartında önce adı ve eşleşme nedenini, sonra başlangıç bütçesini ve mekânı göster. Fiyat açıklamasını fiyatların görüldüğü bölümde tut.

## Etkileşim ve hareket

Bir görünümde tek bir birincil eylemi öne çıkar. Gezinme için bağlantı, işlem için düğme kullan. Favori düğmesinin seçili durumunu dolu kalp ve `aria-pressed` ile belirt. Test sorularını `fieldset` ve `legend` ile grupla. Tüm seçenek kartını ilişkili radyo düğmesinin etiketi yap.

Renk ve opaklık geçişlerini 120–180 ms içinde tamamla. Kaydırıcının değeri değiştiğinde sonucu anında güncelle. `prefers-reduced-motion: reduce` etkinse dekoratif animasyonları, geçişleri ve yumuşak kaydırmayı kapat.

## Erişilebilirlik

- WCAG AA için normal metinde en az 4,5:1, büyük metinde en az 3:1 kontrast sağla. Kontrol sınırları ve anlam taşıyan grafiklerde komşu renge karşı en az 3:1 hedefle.
- Dokunma hedefini en az 44 × 44 CSS piksel yap. İçindeki ikon 18 px kalabilir. Yalnız ikon içeren düğmenin erişilebilir adını düğmeye ver.
- `:focus-visible` için 3 px `--focus` çizgisi ve 3 px dış boşluk kullan. Koyu yüzeyde açık bir odak rengi seç. Kartların ve sabit başlığın odak halkasını örtmesini önle.
- Her sayfada bir `h1` kullan. Klavye sırası okuma sırasını izlesin. Açılır iletişim kutusu kapandığında odağı onu açan denetime döndür.
- Hataları alanın yanında metinle açıkla ve `aria-describedby` ile ilişkilendir. Simülatör kaydırıcısına görünür bir etiket ve “Günde 4 saat” gibi okunabilir bir değer ver. Altı kartı birden canlı bölgeye dönüştürme.
- 320 CSS piksel genişlikte ve metin %200 büyütüldüğünde içerik, etiketler ve eylemler erişilebilir kalsın.

## Do / Don't

| Do · Böyle yap | Don't · Bundan kaçın |
| --- | --- |
| “Masanda yarım saat ayırarak başlayabilirsin.” gibi somut bir eşleşme nedeni ver. | Her hobiye aynı övgüyü yazma. |
| Her senaryoda ayrılan süreyi, ekran süresindeki payını ve kalan saati birlikte göster. | Altı alternatifin kazanımlarını toplama. |
| Dil pratiğini saatle anlat ve ilerlemenin kişiye göre değiştiğini belirt. | Belirli bir dil seviyesine ulaşma sözü verme. |
| Boş sonuçta “Bütçe aralığını genişlet” gibi uygulanabilir bir eylem sun. | Kullanıcıyı seçiminden dolayı suçlayan bir dil kullanma. |
| Fotoğrafta elleri, kullanılan malzemeyi ve işin ölçeğini göster. | Kartları süs rozetleri, yoğun gölgeler veya sürekli hareketle doldurma. |
