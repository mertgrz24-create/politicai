# Gündemde tanıtım videosu (Remotion)

31 sn, 1920×1080, 30 fps, seslendirmesiz. Marka ve hareket kuralları: `../../.agents/brand.md`.

```sh
npm ci
npm run dev                      # Remotion Studio; her sahne "Sahneler" klasöründe ayrı kompozisyon
npx remotion render GundemdeTanitim out/gundemde-tanitim.mp4 --codec=h264 --crf=18
node scripts/build-logo.mjs      # logo SVG'lerini ve src/brand/logo.json'u yeniden üretir
```

- Kurgu `src/GundemdeTanitim.tsx`, sahneler `src/scenes/`. İki hız:
  - Gerilim (geri kalma): Hook → Behind → Others → Beat. Mürekkep zemin, sert kesme, kelime kelime maske açılışı, hızlanan saat.
  - Rahatlama: Reveal → Speed → Approve → Contrast → End. Kâğıt zemin, 12 karelik çapraz geçiş, sakin yumuşatma.
  - İkisi arasında ≥0.5 sn boş zemin.
- Fontlar `public/fonts/` (SIL OFL). Örnek haber, kişiler ve taslaklar kurgusaldır; sayı ve "herkes kullanıyor" iddiası yoktur, X yayını iddia edilmez.
- Remotion lisansı: bireyler ve en fazla 3 çalışanlı şirketler için ücretsiz; daha büyük kuruluşlar Company License alır.
