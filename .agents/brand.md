# Gündemde — Marka Kimliği

**Sürüm:** v2 · 2026-12-08 (ad PoliticAI'dan Gündemde'ye değişti; renk, simge ve arayüz aynı) · Konumlandırma ve ses için: `.agents/product-marketing.md`

## Marka fikri
**"Hep gündemde."** Gündem dakikalar içinde değişir; geç kalan yorum görünmez olur. Gündemde, haber düştüğü an üç taslak hazırlar; editör düzenler ve onaylar, son söz onda kalır. Görsel dil bir gazete editör masasından gelir: kâğıt zemin, mürekkep metin, kiremit rengi düzeltme kalemi.

- **Ad:** Gündemde (her zaman bu yazımla; "GÜNDEMDE" veya "gündemde" değil). Siyasete özel bir ad değil: gündemi takip eden her iletişim ekibine hitap eder.
- **Slogan:** Hep gündemde.
- **Destek cümlesi:** Haber düştüğü an, üç taslak hazır. Son söz sizde.
- **Duygusal tetik:** Geri kalma kaygısı (kayıp kaçınması). Rakip, kişi veya parti hedeflenmez; doğrulanmamış sayı ve "herkes kullanıyor" iddiası kullanılmaz.
- **Tek cümle:** Haberi okur, sizin dilinizle üç taslak yazar; siz düzenler ve onaylarsınız.
- **Tarafsızlık kuralı:** Ürün her siyasi görüşten müşteriye hizmet eder. Parti renkleri ana renk olarak kullanılmaz; bayrak, ay-yıldız, harita, kürsü, gerçek siyasetçi görseli kullanılmaz. Örnek içerik kurgusal ve kişisiz olur.

## Logo
Dosyalar: `marketing/brand/` (yazı fonttan vektöre çevrilmiş; font gerekmez). Kaynak: `marketing/video/scripts/build-logo.mjs`.

| Dosya | Kullanım |
|---|---|
| `logo-lockup.svg` | Varsayılan yatay logo, şeffaf zemin |
| `logo-lockup-on-paper.svg` / `-on-ink.svg` | Kâğıt veya mürekkep zeminli sürümler |
| `logo-mark.svg` | Simge: uygulama ikonu, favicon, avatar |
| `logo-mark-ink.svg` | Tek renk (mürekkep) simge |
| `wordmark.svg` | Yalnızca yazı |

**Simge:** Kiremit kart üzerinde üç taslak satırı; sonuncusu onay tikiyle biter. Üç ton → bir onay. Uygulama içi kısa simge: "g."
**Boşluk:** Logonun çevresinde simge yüksekliğinin en az ¼'ü kadar boşluk. **En küçük boyut:** simge 16 px, yatay logo 96 px genişlik.
**Yapma:** Simgeyi döndürme, eğme, gölge/degrade ekleme, kartın rengini parti renklerine çevirme, yazıyı başka fontla yeniden yazma.

## Renk
| Ad | HEX | Rol |
|---|---|---|
| Kâğıt | `#F7F3EC` | Ana zemin |
| Yüzey | `#FFFDF9` | Kart ve panel |
| Mürekkep | `#352E28` | Metin, koyu zemin |
| İkincil metin | `#6E6256` | Açıklama, meta |
| Çizgi | `#DED5C8` | Ayırıcı, kenarlık |
| Kiremit (vurgu) | `#9A4F35` | Simge, ana eylem, onay |
| Kiremit koyu | `#7E3F2A` | Hover / basılı |
| Zeytin (başarı) | `#596044` | Onaylandı |
| Kızıl (tehlike) | `#963F34` | Hata, reddedildi |
| Ton: sert / uzlaşmacı / espriyle | `#963F34` / `#596044` / `#705719` | Yalnızca ton rozetleri |

Değerler uygulamanın `src/styles/application.css` token'larıyla aynıdır. Kontrast: mürekkep/kâğıt ≈ 12:1; kiremit üzerinde beyaz yazı 5.9:1. Durumlar renkle birlikte metin veya ikonla da gösterilir.

## Tipografi
- **Başlık:** Source Serif 4 (500/600) — editoryal, güvenilir.
- **Arayüz ve metin:** Source Sans 3 (400/600/700).
- Lisans: SIL OFL; dosyalar `src/assets/fonts/`.
- Video ölçüsü (1920 px genişlik): ana başlık ≥ 150 px, destek metni ≥ 78 px; güvenli alan yanlardan 140 px, üst/alttan 100 px.

## Ses (özet)
Hızlı · Editoryal · Tarafsız · Güven veren. Aciliyet var, korku tellallığı yok: "gündem beklemez" denir, "her şeyi kaybedersiniz" denmez. Süperlatif yok. "Otomatik paylaşım", "bot", "seçmen hedefleme" yok. Ayrıntı: product-marketing.md → Brand Voice.

## Hareket dili (motion-art-direction)
Konum: **sakin-keskin** (premium tech / fintech), kişilik **Corporate**. Ciddi içerik: zıplama ve taşma (overshoot) yok.

**Tanıtım videosunda iki hız:** Gerilim bölümü (geri kalma) **kinetik-keskin**: 0.2 s girişler, sert kesmeler, hızlanan sayaç, kademe 2 kare; renk yalnız mürekkep ve kızıl. Çözüm bölümü bu tablodaki sakin dile döner. Geçiş anı tek bir duraksama (≥0.5 s boş zemin) ile yapılır: gerilim → rahatlama.

| Özellik | Seçim |
|---|---|
| Yumuşatma | `cubic-bezier(0.2, 0, 0, 1)` (girişler); çıkışlarda `cubic-bezier(0.4, 0, 1, 1)` |
| Temel süre | 0.4 s (30 fps'te 12 kare). Büyük hareket 0.8 s, mikro 0.2 s |
| Geçiş ailesi | Yalnızca çapraz geçiş (crossfade) + 32 px yukarı kayma |
| Kademelendirme | Grup öğeleri arasında 0.1 s (3 kare), yukarıdan aşağı |
| Yoğunluk | Hareket ≤ 32 px, ölçek 0.96 → 1.00, taşma %0 |
| Bekleme | Her vuruştan sonra ≥ 0.3 s durgunluk |
| Tek "vay" anı | Onay tikinin çizilmesi. Logo açılışı aynı tiki daha sakin tekrar eder |

Hiyerarşi: kahraman (o sahnenin tek konusu) → destek → doku. Okunan metin döngüyle hareket ettirilmez.
