# PoliticAI tanıtım videosu (Remotion)

36 sn, 1920×1080, 30 fps, seslendirmesiz. Marka kuralları: `../../.agents/brand.md`.

```sh
npm ci
npm run dev                      # Remotion Studio; her sahne "Sahneler" klasöründe ayrı kompozisyon
npx remotion render PoliticAITanitim out/politicai-tanitim.mp4 --codec=h264 --crf=18
node scripts/build-logo.mjs      # logo SVG'lerini ve src/brand/logo.json'u yeniden üretir
```

- Sahneler `src/scenes/`, ana kurgu `src/PoliticAITanitim.tsx` (yalnızca 12 karelik çapraz geçiş).
- Fontlar `public/fonts/` (SIL OFL). Örnek haber ve taslaklar kurgusaldır; X yayını iddia edilmez.
- Remotion lisansı: bireyler ve en fazla 3 çalışanlı şirketler için ücretsiz; daha büyük kuruluşlar Company License alır.
