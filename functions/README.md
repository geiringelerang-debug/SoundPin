# E-postvarsel til eieren

Sender e-post når et spor tas ned, avvises, skjules etter melding eller settes tilbake. Går bare til bekreftede e-postadresser.

Før oppsett trengs en e-postkonto som kan sende via SMTP. Avsenderdomenet bør ha SPF og DKIM, ellers havner e-posten lett i søppelpost.

Kjør i Google Cloud Shell, innlogget som eieren av prosjektet:

```
git clone https://github.com/geiringelerang-debug/SoundPin && cd SoundPin
npm --prefix functions install
npx firebase-tools login --no-localhost
npx firebase-tools functions:secrets:set SMTP_URL --project soundpin-50207
npx firebase-tools deploy --only functions --project soundpin-50207
```

`SMTP_URL` har formen `smtps://bruker:passord@server:465`. Spesialtegn i brukernavn og passord må URL-kodes (`@` blir `%40`). Verdien lagres i Secret Manager, aldri i repoet. Ved utrulling spør verktøyet om `MAIL_FROM`, f.eks. `SoundPin <post@dittdomene.no>`.
