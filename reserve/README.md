# Reserven: butikken på Cloudflare

Butikken kjører på Vercel. Denne mappa gjør at den kan flyttes til Cloudflare på under en time hvis Vercel stenger kontoen, eller hvis vi velger å flytte for å slippe abonnement. Den er prøvd lokalt 24. desember 2026, ikke på Cloudflares egne servere.

Hvorfor Cloudflare: domenet ligger der allerede, gratisplanen kan brukes av bedrifter så lenge siden ikke selv tar imot kortnummer (det gjør Fourthwall), og bilder, skrift og kode er gratis uten tak. Sider og priser går gjennom `worker.js`, og der er taket 100 000 oppslag i døgnet. Det rekker til omtrent 25 000 besøk i døgnet.

## Slik flyttes butikken

1. Hent siste versjon inn i denne grenen: `git merge main`.
2. Cloudflare: Workers, Create, Import a repository. Velg Vox-Clunibus og grenen `reserve-cloudflare`.
   Deploy command: `npx wrangler deploy -c reserve/wrangler.jsonc`
3. Legg inn `FW_STOREFRONT_TOKEN` under Settings, Variables and Secrets. Verdien står i Fourthwall (Storefront API).
4. Prøv butikken på adressen som slutter på workers.dev: forsiden, en skjorte, handlekurven, kassen (ikke betal), og at prisen er i kroner.
5. Settings, Domains and Routes, Add, Custom domain: `www.voxclunibus.com` og `voxclunibus.com`. Si ja til å erstatte de gamle oppføringene. Ikke rør MX og TXT, de er e-posten.
6. Vent til siden er oppe, og slå av prosjektet på Vercel etter en uke.

## Det som ikke følger med

Besøkstallene kommer fra Vercel og stopper. Cloudflare Web Analytics er gratis og uten informasjonskapsler, men teller ikke stegene «lagt i handlekurv» og «til kassen». Den trenger også et tillegg i sikkerhetsreglene i `vercel.json`: `https://static.cloudflareinsights.com` under script-src og `https://cloudflareinsights.com` under connect-src. Personvernsiden må oppdateres med ny leverandør samme dag.
