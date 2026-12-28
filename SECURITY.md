# Sikkerhet

Designhub er en ren statisk side. Den har ingen server, ingen innlogging, ingen API-nøkler og ingen tredjepartsavhengigheter. Det er derfor lite å angripe, men noen ting er likevel gjort bevisst.

## Hva som er gjort

- **Ingen hemmeligheter i repoet.** Prosjektet trenger ingen nøkler eller miljøvariabler. `.gitignore` stopper `.env` og lignende filer i tilfelle de dukker opp senere.
- **Ingen avhengigheter.** Ingen npm-pakker, ingen CDN-er og ingen eksterne skript, så det finnes ingen forsyningskjede å kompromittere.
- **Ingen eksterne kall.** Fontene er selvhostet. Siden kontakter ingen andre domener, og ingenting om brukeren lekker til tredjeparter.
- **Streng Content Security Policy** i `index.html`:
  - `script-src 'self'`: bare skriptene i repoet kan kjøre, ingen inline-skript og ingen `eval`
  - `style-src 'self'`: ingen inline `<style>`. Designene bruker constructable stylesheets.
  - `connect-src 'self'`, `font-src 'self'`, `default-src 'none'`
  - `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`
  - `require-trusted-types-for 'script'`: nettleseren nekter `innerHTML` og andre HTML-injeksjonspunkter
- **Ingen HTML-injeksjon.** All DOM bygges med `createElement` og `textContent`. Tekst brukeren skriver behandles alltid som ren tekst.
- **Validering av lagret data.** Alt som leses fra `localStorage` sjekkes mot designets definisjon før det brukes. Farger må være gyldige hex-koder, fonter må finnes i listen, tall begrenses, ukjente nøkler forkastes og tekst kortes ned. Listen over egne sider godtar bare id-er på formen `egen-<tall>`, og blokkene på en egen side må være av en kjent type.
- **`referrer: no-referrer`**, så lenker ut ikke sender adressen videre.
- **Eksporterte HTML-filer** inneholder bare designets egen CSS og markup, uten skript.

## Begrensninger

- `frame-ancestors` (vern mot clickjacking) kan ikke settes med en meta-tag. GitHub Pages tillater ikke egne HTTP-headere. Hoster du siden et sted som tillater det, for eksempel Netlify eller Cloudflare Pages, bør du legge til:
  ```
  Content-Security-Policy: frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  ```
- Data i `localStorage` er ikke kryptert. Den er bare lesbar for samme opprinnelse, men ikke lagre noe sensitivt i tekstfeltene.

## Melde fra om sårbarheter

Opprett en privat sikkerhetsmelding via **Security → Report a vulnerability** i GitHub-repoet, i stedet for en offentlig issue.
