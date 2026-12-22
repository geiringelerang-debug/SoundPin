# E-postvarsel til eieren

Sender e-post når et spor tas ned, avvises, skjules etter melding eller settes tilbake. Går bare til bekreftede e-postadresser. Avsender er geiringelerang@gmail.com, og svar havner der. Gmail tillater rundt 500 e-poster i døgnet.

## Oppsett

1. Google-kontoen må ha totrinnsbekreftelse. Lag et app-passord på https://myaccount.google.com/apppasswords (navn: SoundPin). Det er 16 tegn.
2. Kjør i Google Cloud Shell, innlogget som eieren av prosjektet:

```
git clone https://github.com/geiringelerang-debug/SoundPin && cd SoundPin
npm --prefix functions install
npx firebase-tools login --no-localhost
npx firebase-tools functions:secrets:set GMAIL_APP_PASSWORD --project soundpin-50207
npx firebase-tools deploy --only functions --project soundpin-50207
```

Den fjerde kommandoen spør etter passordet. Lim det inn der, aldri i repoet eller i en melding. Feiler den siste kommandoen første gang med beskjed om tillatelser for Eventarc, vent noen minutter og kjør den på nytt.

App-passordet kan trekkes tilbake når som helst på samme side.
