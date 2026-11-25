# Plan – Portfolio (HTML + CSS)

Bygger portfoliosajten utifrån Figma-filen **Portfolio**, sidan **Claude → sektionen "Finished"**.
Komponenter: sidan **Components**. Variabler/textstilar: sidan **Design foundation** + Figma-variabler.

Varje steg avslutas med en commit. Efter varje steg jämförs resultatet mot Figma i webbläsaren
på 375, 390, 1440 och 1728 px.

## Underlag

| Vy | Figma-nod |
|---|---|
| Startsida desktop (1440) | `158:2151` |
| Startsida mobil (375) | `158:2146` |
| Case desktop (1440) | `158:2223` |
| Case mobil (375) | `158:2218` |
| Navigation (Desktop / Mobile stängd / Mobile öppen) | `29:58` |
| Case details (Open/Closed × Desktop/Mobile) | `96:1392` |
| Case grid | `114:1852` |
| Media card (16:9, 4:5, 5:4) | `45:356` |
| Link (Default/Hover, S/L) | `30:71` |
| Ikoner (ArrowUpRight, Copy, Eye, EyeClosed …) | `93:579` |

## Tekniska beslut

- **Ren HTML + CSS.** Lite vanilla-JS (en fil) används bara där det krävs: mobilmenyn, Read more och
  kopiering av e-postadressen till urklipp. Kopiering går inte att göra utan JS.
- **Designvariabler → CSS custom properties.** Figma-variablerna har en mobil- och en desktop-mode.
  De blir variabler på `:root` som byts i en media query:
  - mobil: 6 kolumner, marginal 8 px, gap 8 px
  - desktop (från 768 px): 12 kolumner, marginal 16 px, gap 16 px
- **Typsnitt:** Satoshi (rubriker) hämtas via Fontshare och Inter (brödtext) via Google Fonts. De kan flyttas in lokalt senare om det behövs.
- **Brytpunkter:** mobil följer 375-designen och fungerar upp till 390 px (iPhone 13/14).
  Mellanlägen, som surfplatta, anpassas. Desktop följer 1440-designen och är flytande upp till 1728 px
  (MacBook 16"). Över 1728 px centreras innehållet.
  Anpassningar mellan 768 och 1199 px: Role/Period och artikeln i Case details får 6 kolumner var.
  Rubriken "Digital Designer" får hela bredden så att den inte bryts under 1440 px.
- **Radhöjder** följer Figmas avrundade värden (till exempel 19 px för 16 px Inter), så att höjderna stämmer exakt.
- **Animationer** för öppna/stänga i Case details och i mobilmenyn. Respekterar
  `prefers-reduced-motion`.
- **Tillgänglighet:** semantisk HTML, `aria-expanded` på knappar som fäller ut, synligt fokus och
  alt-texter.

## Filstruktur

```
index.html
case-1.html … case-4.html
css/
  reset.css
  tokens.css        ← variabler från Figma
  base.css          ← typografi, grid, layout
  components.css    ← nav, knappar, media card, case details, contact
js/
  main.js
images/             ← platshållare tills riktiga bilder finns
```

## Steg

0. **Plan och repo.** Skapa ett lokalt git-repo med `PLAN.md`, `README.md` och `.gitignore`.
1. **Grund.** Filstruktur, reset, typsnitt, tokens (färger, typografi, radier, grid) och baslayout.
2. **Navigation.** Desktop och mobil, öppna/stäng-animation och länkar. "Case" är dold tills vidare.
   About och Contact visas men har inga sidor än.
3. **Contact me.** Rubrik och knapp som kopierar e-postadressen (tamikonilsson@proton.me) till
   urklipp, med copy-ikon och "Kopierat!" bredvid. LinkedIn-knapp som länkar till
   https://www.linkedin.com/in/tamikonilsson/. Vänsterställd på desktop och högerställd på mobil.
4. **Startsida.** Hero ("Digital Designer"), "A selection of my work" och fyra Media cards som länkar till
   respektive case-sida.
5. **Case-mall.** Case details (Open/Closed med animation och ikonbyte Eye/EyeClosed) och Case grid
   (4:5, 16:9 och 4:5 förskjutna).
6. **Fyra case-sidor** byggda på mallen, med platshållarinnehåll.
7. **Responsiv finputs.** Kontroll på 375, 390, mellanlägen, 1440 och 1728. Pixeljämförelse mot Figma.
8. **Kvalitet.** HTML/CSS-validering, tillgänglighet, test i Safari, Chrome och Firefox.

## Status

Steg 0–8 är klara (se git-loggen). Kvalitetskontrollen i steg 8 täckte HTML-struktur, CSS,
konsolfel, kontrast, tangentbord och skärmläsarnamn i Chromium. Safari och Firefox är inte testade.

## Väntar på / senare

- [ ] **Påminnelse:** gör en variant av kopiera-knappen för läget "kopierat". Fram till dess visas "Kopierat!" bredvid knappen.
- [ ] Copy-ikon på desktop-knappen uppdateras i Figma (jag bygger den med copy-ikon redan nu).
- [ ] Hover-effekter läggs till i Figma.
- [ ] About- och Contact-sidorna designas senare.
- [ ] "Gallery slider" byter namn i Figma (det är inte en karusell).
- [ ] "Case" i menyn tas fram igen och får ett mål.
- [ ] Riktiga bilder och texter till casen.
- [ ] About-länken pekar på `#` tills About-sidan finns.
- [ ] Testa i Safari och Firefox.
