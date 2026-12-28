# Designhub

Prøv den her: https://jensbjorgo.github.io/designhub/

En personlig samling designretninger for små nettspill og sidene rundt dem, pluss noen sider som ikke er spill (en CV formet som en kvittering og en turløype tegnet som et kart). Forsiden åpner med en stor ASCII-logo. Rull ned til hjulet, en sylinder der hvert design er en vegg. Snurr den for å bla, og hold inne for å zoome inn i designet. Åpne et design, og du kan endre farger, fonter, hjørner og luft, flytte elementer, skrive om tekst og endre rekkefølgen på seksjonene. Du kan også starte fra en tom side og bygge den opp av ferdige seksjoner. Når du er fornøyd, laster du ned resultatet som en selvstendig HTML-fil.

## Kjør lokalt

Prosjektet har ingen avhengigheter og ingen byggesteg. Det trenger bare en statisk server, fordi nettlesere ikke laster JavaScript-moduler fra `file://`.

```sh
python3 -m http.server 5173
# eller
npx serve .
```

Åpne deretter <http://localhost:5173>.

## Publiser på GitHub Pages

1. Push mappen til et repo.
2. Gå til **Settings → Pages**, og velg grenen `main` med rotmappen.
3. Siden bruker hash-ruting (`#/d/nordlys`), så den trenger ikke noe serveroppsett.

## Slik bruker du den

| Handling | Hvordan |
| --- | --- |
| Bla i hjulet | Dra, scroll sidelengs (eller Shift+scroll), piltastene, eller klikk på et navn i løpebåndet |
| Åpne et design | Hold musa inne på det fremste kortet til boblen sprekker (trykk på mobil), Enter, eller **Åpne** |
| Lag en ny side | Bla til kortet med **+** og hold inne, eller trykk **Lag ny side**. Legg til seksjoner i panelet, gi siden et navn, og slett den under **Siden** |
| Endre farger | Fargefelt, hex-kode, ferdige paletter, fargetonehjul eller lys/mørk-bytte |
| Flytte elementer | Velg **Flytt** og dra. Shift gir fri plassering, dobbeltklikk setter tilbake |
| Skrive om tekst | Velg **Tekst**, klikk og skriv. Enter lagrer |
| Seksjoner | Dra i listen, bruk pilene, eller skjul med øyet |
| Angre | Cmd/Ctrl+Z, og Shift+Cmd/Ctrl+Z for å gjøre om |
| Eksportere | **Last ned HTML** (fontene bakes inn), CSS-variabler eller JSON |

Endringene lagres i `localStorage` i nettleseren din. Ingenting sendes noe sted.

## Struktur

```
index.html            Inngang, med Content Security Policy
css/                  Stil for hub og editor
js/main.js            Ruting mellom hub og editor
js/hub.js             Logoen, 3D-sylinderen og boblepekeren
js/editor.js          Editoren og eksporten
js/core/              DOM-hjelper, farger, fonter, lagring og rendering
js/designs/           Ett design per fil, og custom.js for egne sider
assets/fonts/         Selvhostede fonter med lisenser
```

## Legg til et nytt design

Kopier en fil i `js/designs/`, gi den ny `id`, nytt navn og egen CSS, og importer den i `js/designs/index.js`. Hvert design har:

- `tokens`: seks farger (`bg`, `surface`, `text`, `muted`, `accent`, `accent2`) som brukes som `var(--bg)` osv. i CSS-en
- `fonts`: overskrift og brødtekst, valgt blant fontene i `js/core/fonts.js`
- `presets`: ferdige paletter
- `sections`: funksjoner som bygger DOM med `h()`. Elementer med `m: 'navn'` kan flyttes, og har de bare tekst, kan teksten redigeres

Designene rendres i shadow DOM, så CSS-en deres påvirker aldri resten av siden. Bruk `@container page (max-width: …)` i stedet for media queries, slik at mobilvisningen i editoren virker.

## Sikkerhet

Se [SECURITY.md](SECURITY.md).

## Fonter

Alle fontene ligger lokalt i `assets/fonts/` og er lisensiert under SIL Open Font License 1.1. Lisensfilene ligger i `assets/fonts/licenses/`.
