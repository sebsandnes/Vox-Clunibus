# Reserven: butikken på Cloudflare

Butikken kjører på Vercel. Denne mappa gjør at den kan flyttes til Cloudflare på under en time. To grunner til å gjøre det: Vercels gratisplan er ikke for butikker, og de kan stenge kontoen. Prøvd lokalt 24. desember 2026 med alt som er publisert den dagen. **Ikke prøvd på Cloudflares egne servere.**

Hvorfor Cloudflare: domenet ligger der allerede, gratisplanen kan brukes av bedrifter så lenge siden ikke selv tar imot kortnummer (det gjør Fourthwall), og bilder, skrift og kode er gratis uten tak. Sider og priser går gjennom `worker.js`, og der er taket 100 000 oppslag i døgnet. Det rekker til omtrent 20 000 besøk i døgnet.

## Slik flyttes butikken

Trinn 1 gjør Claude. Resten er anslått til tjue minutter for Sebastian. Butikken på Vercel går til adressen byttes i trinn 5. Selve byttet kan gi noen minutter uten side, så gjør det på en rolig tid.

1. Hent siste versjon inn i denne grenen (`git merge main`), kjør testen, og push.
2. Cloudflare: **Workers & Pages**, **Create**, **Import a repository**. Velg Vox-Clunibus og grenen `reserve-cloudflare`.
   Build command: la stå tom. Deploy command: `npx wrangler deploy -c reserve/wrangler.jsonc`
3. **Settings**, **Variables and Secrets**: legg inn `FW_STOREFRONT_TOKEN`. Verdien står hos Fourthwall under Settings, For Developers.
4. Åpne adressen som slutter på workers.dev, på mobilen. Se på: forsiden, en skjorte, handlekurven, kassen (ikke betal), at prisen er i kroner med moms, og at `/pairs` og `/tt` virker.
5. **Settings**, **Domains & Routes**, **Add**, **Custom domain**: først `www.voxclunibus.com`, så `voxclunibus.com`. Si ja til å erstatte de gamle oppføringene. **Ikke rør MX og TXT. De er e-posten.**
6. Samme dag: bytt ut teksten om Vercel på personvernsiden, se under.
7. Vent en uke. Slå så av prosjektet på Vercel.

Menyene er skrevet etter Cloudflares hjelpesider og kan hete litt annet.

## Hvis noe går galt: tilbake til Vercel

1. Fjern de to adressene under Domains & Routes.
2. Under DNS for voxclunibus.com legger du inn to oppføringer:
   * CNAME, navn `www`, verdi `cname.vercel-dns.com`
   * A, navn `@`, verdi `76.76.21.21`
3. Vent noen minutter. Verdiene er hentet fra Vercel 24. desember 2026. Ta likevel et bilde av DNS siden før du begynner.

## Besøkstallene

Vercels telling stopper. I stedet teller butikken selv: `_vercel/insights/script.js` ligger på samme adresse som Vercels, så ingen sider må endres, og `count` i `worker.js` skriver én linje per besøk og per steg mot kassen. Side, land, mobil eller datamaskin, og hvilket nettsted de kom fra. Ingen informasjonskapsler, og IP adressen skrives aldri ned.

Tallene leses under **Workers**, **voxclunibus**, **Logs**. Gratisplanen tar vare på dem i syv dager (regel fra 1. desember 2026), så de må leses minst én gang i uken. Stegene heter `/steg/lagt-i-handlekurv` og `/steg/til-kassen`.

## Personvernsiden (trenger ja fra Sebastian)

| Der det står | Skal det stå |
|---|---|
| Vercel: drift av nettsiden og besøkstelling | Cloudflare: drift av nettsiden og besøkstelling |
| Vi teller besøk med Vercel Web Analytics, som ikke bruker informasjonskapsler ... | Vi teller besøk selv, uten informasjonskapsler: siden, landet, om det er mobil eller datamaskin, og hvilket nettsted du kom fra. IP adressen din lagres ikke i tellingen. Tallene slettes etter syv dager. |
| Vercel: hosting of the website and counting of visits | Cloudflare: hosting of the website and counting of visits |
| We count visits with Vercel Web Analytics, which uses no cookies ... | We count visits ourselves, without cookies: the page, the country, phone or computer, and the website you came from. Your IP address is not stored with it. The numbers are deleted after seven days. |

## Det som ikke er prøvd

* Cloudflares egne servere, og om bygget går gjennom der.
* Kursen fra Fourthwall herfra. Den er sperret i miljøet der dette ble laget. Svarer den ikke, viser siden dollar, som på Vercel.
* Forhåndsvisning av lenker når adressen peker hit. Går oppslaget til egen side ikke gjennom, får robotene en enklere side med riktig tittel og bilde.
