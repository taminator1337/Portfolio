# Plan – Portfolio (HTML + CSS)

Bygger portfoliosajten utifrån Figma-filen **Portfolio**, sidan **Claude → sektionen "Finished"**.
Komponenter: sidan **Components**. Variabler/textstilar: sidan **Design foundation** + Figma-variabler.

Varje steg avslutas med en commit. Efter varje steg jämförs resultatet mot Figma i webbläsaren
på 375, 390, 1440 och 1728 px.

## Underlag

| Vy | Figma-nod |
|---|---|
| Startsida desktop (1440) | `269:2120` |
| Startsida mobil (375) | `158:2146` |
| Case desktop (1440) | `158:2223` |
| Case mobil (375) | `158:2218` |
| Navigation (Desktop / Mobile stängd / Mobile öppen) | `29:58` |
| Case details (Open/Closed × Desktop/Mobile) | `96:1392` |
| Case grid | `114:1852` |
| Media card (16:9, 4:5, 5:4) | `45:356` |
| Case-kort desktop (Default/Hover): MIRA, Stitches, Alpha Leap, Ride & Roast, Embra, Libras Hundhjälp | `252:1752`, `252:1730`, `250:1321`, `242:1681`, `260:1798`, `260:1774` |
| Case-kort mobil | `269:1849` |
| Link (Default/Hover, S/L) | `30:71` |
| Ikoner (ArrowUpRight, Copy, Eye, EyeClosed …) | `93:579` |
| About + CV desktop / mobil | `194:1126` / `194:1122` (komponent `176:2462`) |
| MIRA case desktop / mobil | `326:2638` / `326:2713` |
| Stitches case desktop / mobil | `346:3047` / `346:3032` |
| Alpha Leap case desktop / mobil | `363:3397` / `363:3383` |

## Tekniska beslut

- **Ren HTML + CSS.** Lite vanilla-JS (en fil) används bara där det krävs: mobilmenyn, Show details och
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
about.html
mira.html, stitches.html, alpha-leap.html,
ride-and-roast.html, embra.html, libras-hundhjalp.html
css/
  reset.css
  tokens.css        ← variabler från Figma
  base.css          ← typografi, grid, layout
  components.css    ← nav, knappar, media card, case details, contact
js/
  main.js
images/
  icons/            ← ikoner från Figma
  cases/            ← omslagsbilder och filmer till case-korten
    mira/           ← bilderna på MIRA-sidan
    stitches/       ← bilder och film (stitches-case.mp4) på Stitches-sidan
    alpha-leap/     ← bilderna på Alpha Leap-sidan
  about/            ← bilderna på About-sidan (exporterade svartvita från Figma)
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

### Uppdatering 2026-11-30 (Figma: hover på case-korten)

- Sex case i stället för fyra. Case-sidorna heter efter caset (mira.html …).
- Startsidan: riktiga omslagsbilder. På mobil står titel och kundnamn under bilden. På desktop
  med mus blir bilden suddig vid hover och texten glider in ovanpå (även vid tangentbordsfokus).
  Pekskärmar utan hover får mobilvarianten med text under bilden.
- Case grid: "Case text" bredvid 4:5-bilderna.
- Alpha Leap och Stitches har filmer (MP4) som spelas i loop utan ljud. Med "minska rörelse"
  påslaget står de still på en bildruta.
- Hero: introtexten spänner över alla 12 kolumner.
- Avstånd som inte är variabler i Figma än (8/4/16 px i kortet, 47/59/73/91 px i hover-läget)
  är hårdkodade med kommentarer. De byts mot variabler när de finns i Figma.

### Uppdatering 2026-11-30 (Figma: MIRA-sidan)

- mira.html har riktig text och riktiga bilder. Case details är stängd från start, som på de andra case-sidorna.
- Telefonbilden: på desktop en bred 16:9-bild. På mobil är den bredare än skärmen, går att svepa
  i sidled och rullar långsamt fram och tillbaka. Den vita toningen till vänster ligger kvar när
  bilden rullar. Rullningen pausar när man rör bilden och är avstängd vid "minska rörelse".
- Under telefonbilden: bred bild och sedan text bredvid en 4:5-bild (fyra lika höga rader på desktop).
- Avvikelse på mobil: Figmas "Article + btn" har fast höjd 398 px men texten är 347 px. Sidan följer
  texten och blir därför 43 px kortare.

### Uppdatering 2026-11-30 (Figma: övergång i Case details)

- Show details / stäng följer prototypen i komponenten: Smart animate, Ease out, 300 ms åt båda
  hållen. Höjden växer, texten tonas in på plats och knappen glider till sin nya plats och bredd.

### Uppdatering 2026-11-30 (Figma: Stitches-sidan)

- stitches.html har riktig text, bilder och två filmer. Överst spelas samma film som på case-kortet
  (Figma visar dess första, vita bildruta). Den breda 16:9-rutan spelar stitches-case.mp4
  (stickmönstret), med en stillbild från Figma som poster.
- Under: 4:5-bild med text bredvid, bred film, och 4:5-bild med citatet i Satoshi
  (centrerat på desktop, högerställt på mobil).
- Alla filmer med autoplay står still vid "minska rörelse".

### Uppdatering 2026-11-30 (Figma: Alpha Leap-sidan)

- alpha-leap.html har riktig text och bilder. Överst spelas samma film som på case-kortet (Figma visar
  dess första bildruta). Under: bred bild (badge), 4:5-bild till höger med text till vänster, och
  laptopbilden som visas hel (contain).
- Den grå bisatsen i artikeln har färgen #6a6969 direkt från Figma (ingen variabel än).

## Väntar på / senare

- [ ] **Påminnelse:** gör en variant av kopiera-knappen för läget "kopierat". Fram till dess visas "Kopierat!" bredvid knappen.
- [ ] Copy-ikon på desktop-knappen uppdateras i Figma (jag bygger den med copy-ikon redan nu).
- [x] Hover-effekter på case-korten (övriga hover-effekter, t.ex. knappar, när de finns i Figma).
- [ ] Avståndsvariablerna för case-korten läggs in i Figma.
- [x] About-sidan (about.html) byggd från "About + CV".
- [ ] Contact-sidan designas senare (Contact-länken går till Contact me längst ner).
- [ ] "Gallery slider" byter namn i Figma (det är inte en karusell).
- [ ] "Case" i menyn tas fram igen och får ett mål.
- [ ] Riktiga bilder och texter på case-sidorna (MIRA, Stitches och Alpha Leap klara).
- [ ] Testa i Safari och Firefox.
