# Product Marketing Context

**Document version:** v2
**Last updated:** 2026-12-08

> Kod tabanından otomatik taslak (product-marketing skill, seçenek 1). `[Doğrula]` ile işaretli satırlar varsayımdır; gerçek müşteri görüşmesi veya karar olmadan yazıldı. Müşteri dili bölümü henüz gerçek alıntı içermiyor.

## Product Overview
**Name:** Gündemde (eski çalışma adı PoliticAI; ekip siyasete özel bir ad istemedi)
**One-liner:** Haber düştüğü an, iletişim profilinizin diliyle üç taslak yazar; editör düzenler ve onaylar.
**What it does:** Güncel Türkiye haberlerini RSS kaynaklarından toplar. Seçilen haber için iletişim profiline (kimlik, bakış açısı, hitap, temalar, üslup örnekleri) uygun üç taslak üretir: sert, uzlaşmacı, espriyle. Her taslak otomatik moderasyondan geçer (yasaklı kelime/konu, küfür, karakter sınırı, URL, hashtag, emoji); editör kaynağı açıp düzenler, onaylar ya da reddeder. Her işlem denetim kaydına yazılır.
**Product category:** Siyasi iletişim için yapay zekâ destekli içerik masası (sosyal medya içerik asistanı).
**Product type:** Web uygulaması (SaaS; bugün tek müşteri / tek hesap).
**Business model:** Aylık abonelik + kurulum ücreti önerildi, karar verilmedi [Doğrula]. Önerilen aralıklar: tek hesap 7.500–12.000 TL/ay, milletvekili/büyükşehir 20.000–35.000 TL/ay, ajans 60.000–150.000 TL/ay, seçim dönemi paketi 150.000–400.000 TL.

## Target Audience
**Target companies:** Siyasi danışmanlık firmaları ve medya ajansları; doğrudan siyasetçi ofisleri (milletvekili, belediye başkanı, aday).
**Decision-makers:** Ajans sahibi / iletişim direktörü; siyasetçinin basın danışmanı.
**Primary use case:** Gündemdeki haberlere hızlı, tutarlı ve riski kontrol edilmiş yorum paylaşmak.
**Jobs to be done:**
- Gündemi kaçırmadan her gün paylaşılabilir yorum taslakları hazırlamak
- Siyasetçinin sesini farklı yazarlar arasında tutarlı tutmak
- Yanlış veya riskli bir paylaşımın yayına çıkmasını önlemek
**Use cases:**
- Sabah gündem taraması: yeni haberler → taslak → onay
- Bir haber için üç farklı tonu yan yana koyup doğru tonu seçmek
- Ajansın birden çok siyasetçiyi aynı ekiple yönetmesi (v2, henüz yok)

## Personas
| Persona | Cares about | Challenge | Value we promise |
|---------|-------------|-----------|------------------|
| Editör / sosyal medya sorumlusu (kullanıcı) | Hız, doğru ton | Her habere sıfırdan metin yazmak | Dakikalar içinde üç taslak, düzenlemeye hazır |
| Basın danışmanı (onaylayan) | İtibar riski, tutarlılık | Hatalı paylaşımın sorumluluğu | Hiçbir şey onaysız çıkmaz; kim neyi onayladı kayıtlı |
| Ajans sahibi (karar verici) | Kâr marjı, ölçek | Hesap başına yazar maliyeti | Aynı ekiple daha fazla hesap [Doğrula] |

## Problems & Pain Points
**Core problem:** Gündem saatlik değişiyor; her habere siyasetçinin sesine uygun, hatasız yorum yazmak zaman alıyor.
**Why alternatives fall short:**
- Genel yapay zekâ sohbetleri profil, yasaklı kelime ve onay akışı tutmaz; her seferinde baştan anlatmak gerekir
- Ajans yazarı pahalı ve ses yazardan yazara değişir
- Otomatik paylaşım araçları siyasi içerikte kabul edilemez risk taşır
**What it costs them:** Yazar saatleri, geç kalan yorumlar, kriz anında yanlış kelime.
**Emotional tension:** Gündemin gerisinde kalma kaygısı: başkaları yorum yapmışken hâlâ ilk cümleyi yazıyor olmak. İkincil: "Yanlış bir tweet her şeyi bozar" korkusu.

## Competitive Landscape
**Direct:** Türkiye'de siyasete özel, onay akışlı bir yapay zekâ tweet aracı tespit edilmedi [Doğrula — rakip araştırması yapılmadı].
**Secondary:** Genel sosyal medya yönetim araçlarının yapay zekâ asistanları — siyasi üslup profili, moderasyon ve denetim kaydı yok.
**Indirect:** Ajans içerik yazarı veya basın danışmanının elle yazması — pahalı, yavaş, tutarsız ses.

## Differentiation
**Key differentiators:**
- Profil tabanlı ses: bakış açısı, hitap, temalar ve beğenilen örnekler her üretime girer
- Aynı haber için üç ton yan yana
- Otomatik moderasyon bayrakları + zorunlu insan onayı + denetim kaydı
- Doğruluk kuralları: haberde olmayan iddia, rakam, icraat yazılmaz; kaynak bağlantısı editörün önünde
**How we do it differently:** Yapay zekâ taslak yazar, karar insanda kalır.
**Why that's better:** Hız yapay zekâdan, güven editörden.
**Why customers choose us:** [Doğrula — henüz müşteri yok]

## Objections
| Objection | Response |
|-----------|----------|
| "Yapay zekâ yanlış bir şey yazarsa?" | Hiçbir taslak onaysız çıkmaz; kaynak haber yanında, moderasyon bayrakları üstünde. |
| "Bizim sesimizi tutturamaz." | Profil ve üslup örnekleri her üretime girer; editör düzenler, düzenleme oranı ölçülür. |
| "Verilerimiz nereye gidiyor?" | Haber metni ve profil yalnızca seçilen yapay zekâ sağlayıcısına gider; anahtarlar sunucuda. [Doğrula — KVKK metni yazılmadı] |

**Anti-persona:** Tam otomatik, onaysız paylaşım isteyenler; seçmen hedeflemesi veya rakip hakkında içerik isteyenler.

## Switching Dynamics
**Push:** Yazar maliyeti, gündeme geç kalma, tutarsız ses.
**Pull:** Dakikalar içinde üç taslak; risk kontrolü.
**Habit:** WhatsApp üzerinden taslak gönderip onay almak [Doğrula].
**Anxiety:** Yapay zekâ hatası, veri gizliliği, seçim mevzuatı.

## Customer Language
**How they describe the problem:** [Doğrula — gerçek alıntı yok]
**How they describe us:** [Doğrula — gerçek alıntı yok]
**Words to use:** taslak, onay, editör masası, üslup, ton, kaynak, gündem
**Words to avoid:** "otomatik paylaşım", "bot", "tek tuşla yayınla" (X yayını henüz yok; olsa da onay zorunlu)
**Glossary:**
| Term | Meaning |
|------|---------|
| İletişim profili | Kimlik, bakış açısı, hitap, temalar, yasaklı kelimeler, üslup örnekleri |
| Taslak | Yapay zekânın ürettiği, onay bekleyen metin |
| Ton | sert / uzlaşmacı / espriyle |
| Moderasyon bayrağı | Otomatik kontrolün işaretlediği risk (ör. yasaklı kelime) |

## Brand Voice
| Attribute | Means | Doesn't mean | Example line |
|-----------|-------|--------------|--------------|
| Hızlı | Kısa, kesin cümleler; aciliyet hissi | Panik, korku tellallığı, abartı | "Gündem beklemez." |
| Editoryal | Gazete masası dili: kaynak, taslak, onay | Gazete manşeti gibi bağırmak | "Haberi seç, üç taslağı karşılaştır, onayla." |
| Tarafsız | Her siyasi görüşten müşteriye hizmet eden dil | Renksiz; görüşü olmayan ürün | "Sizin sesiniz, sizin kararınız." |
| Güven veren | Risk ve sınırları açıkça söyler | Korku satmak | "Haberde olmayan iddia yazılmaz." |

**Tone by context:**
- Support: önce yanıt, sonra adım; hata bizdeyse ilk cümlede söyle
- Launch: somut yetenek + bir sayı; süperlatif yok. Tanıtımda ana tetik geri kalma kaygısı; doğrulanmamış rakam veya "rakipleriniz kullanıyor" iddiası yok
- Errors: ne oldu + ne yapmalı (uygulamadaki hata mesajları bu kalıpta)
- Sales: danışmandan danışmana, kısa, tek istek
- Social: hâlâ ölçülü; parti, kişi, slogan yok
**Terms we own:** Hep gündemde, editör masası, iletişim profili, son söz sizde
**Never use (and why):** "Seçmen hedefleme" (ürün bunu yapmaz ve yapmamalı); parti adları ve renkleri (tarafsızlık); "otomatik yayın" (insan onayı ilkesi)

## Proof Points
**Metrics:** [Doğrula — henüz kullanım verisi yok]
**Customers:** Yok (pilot aşaması)
**Value themes:**
| Theme | Proof |
|-------|-------|
| Güvenlik | Zorunlu onay, denetim kaydı, moderasyon bayrakları (kodda mevcut) |
| Doğruluk | Prompt'taki doğruluk kuralları, kaynak bağlantısı |

## Goals
**Business goal:** İlk pilot müşteriler (ajans veya siyasetçi ofisi) [Doğrula]
**Conversion action:** Pilot görüşmesi talebi
**Current metrics:** Yok

## Learnings
*Decisions and tested lessons. Newest first. Keep it to about 20 active entries.*
| Date | Learning | Evidence | Applies to | Status |
|------|----------|----------|------------|--------|
| 2026-12-08 | Ad Gündemde oldu; tanıtım mesajı "geri kalma" kaygısı üzerine kuruldu | Ekip brifingi | Marka, video, uygulama | active |
| 2026-12-08 | Varsayılan model adayı Sonnet 5.5; insan düzenlemesi ve kaynak bağlantısı Opus farkını telafi ediyor | Kullanıcı kararı; düzenleme oranı ölçülecek | Fiyatlandırma, ürün | watch |

## Changelog
*Newest first. One line per revision: what changed and why.*
- v2 (2026-12-08) — Ad Gündemde; duygusal tetik ve ses "geri kalma"ya göre güncellendi (ekip brifingi).
- v1 (2026-12-08) — Initial context, kod tabanından taslak.
