# Gündemde tanıtım videosu (Remotion)

31 sn, 1920×1080, 30 fps, seslendirmesiz. Marka ve hareket kuralları: `../../.agents/brand.md`.

```sh
npm ci
npm run dev                      # Remotion Studio; her sahne "Sahneler" klasöründe ayrı kompozisyon
npx remotion render GundemdeTanitim out/gundemde-tanitim.mp4 --codec=h264 --crf=18
npx remotion render GundemdeDikey out/gundemde-dikey.mp4 --codec=h264 --crf=18   # 9:16 açık sürüm
node scripts/build-logo.mjs      # logo SVG'lerini ve src/brand/logo.json'u yeniden üretir
```

- Kurgu `src/GundemdeTanitim.tsx`, sahneler `src/scenes/`. İki hız:
  - Gerilim (geri kalma): Hook → Behind → Others → Beat. Mürekkep zemin, sert kesme, kelime kelime maske açılışı, hızlanan saat.
  - Rahatlama: Reveal → Speed → Approve → Contrast → End. Kâğıt zemin, 12 karelik çapraz geçiş, sakin yumuşatma.
  - İkisi arasında ≥0.5 sn boş zemin.
- Dikey sürüm `src/vertical/` (1080×1920, 32.5 sn): aynı palet, yalnız açık zeminler; gerilim `tint` (#F0E7DB), rahatlama `surface` (#FFFDF9).
  - Güvenli alan: üstten 200, alttan 320, yanlardan 120 px (Reels/TikTok arayüzü ve sağdaki ikonlar).
  - Vuruş sahnesi: "Gündem seni beklemez." → "seni beklemez." yukarı çıkar → "Gündemden geri kalma!" gelir ("-den" eki cümleyi dilbilgisel tutar).
- Fontlar `public/fonts/` (SIL OFL). Örnek haber, kişiler ve taslaklar kurgusaldır; sayı ve "herkes kullanıyor" iddiası yoktur, X yayını iddia edilmez.
- Remotion lisansı: bireyler ve en fazla 3 çalışanlı şirketler için ücretsiz; daha büyük kuruluşlar Company License alır.
