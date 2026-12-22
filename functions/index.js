// SoundPin – serverfunksjoner (versjon 13): e-post til eieren når et spor tas ned, avvises, skjules eller settes tilbake.
// Settes opp slik det står i functions/README.md. Uten funksjonene får eieren bare beskjeden inne i appen.
const { onDocumentUpdated, onDocumentCreated, onDocumentDeleted } = require("firebase-functions/v2/firestore");
const { defineSecret } = require("firebase-functions/params");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { getAuth } = require("firebase-admin/auth");
const nodemailer = require("nodemailer");
const { trackMessage, HIDDEN, SHOWN, mail } = require("./messages");

initializeApp();
const GMAIL_USER = "geiringelerang@gmail.com";                 // avsender (byttes når SoundPin får eget domene)
const GMAIL_APP_PASSWORD = defineSecret("GMAIL_APP_PASSWORD"); // app-passord fra Google-kontoen, ligger bare i Secret Manager
const opts = document => ({ document, region: "europe-west3", secrets: [GMAIL_APP_PASSWORD], maxInstances: 3 });   // samme region som databasen

async function send(uid, title, m) {
  if (!uid || !m) return;
  const user = await getAuth().getUser(uid).catch(() => null);
  if (!user?.email || !user.emailVerified) { console.info("Ingen bekreftet e-post", uid); return; }
  const pass = GMAIL_APP_PASSWORD.value().replace(/\s/g, "");      // Google viser passordet med mellomrom
  await nodemailer.createTransport({ service: "gmail", auth: { user: GMAIL_USER, pass } }).sendMail({ from: { name: "SoundPin", address: GMAIL_USER }, to: user.email, ...mail(title, m) });
}
exports.trackChanged = onDocumentUpdated(opts("sp_tracks/{id}"), e => {
  const a = e.data.after.data();
  return send(a.creator, a.title, trackMessage(e.data.before.data(), a));
});
// Skjult etter melding, og vist igjen. Tas sporet ned, slettes også sp_hidden; da har trackChanged alt gitt beskjed.
const hiddenChange = (e, m) => getFirestore().doc(`sp_tracks/${e.params.id}`).get().then(s => {
  if (s.exists && !(m === SHOWN && s.data().archived)) return send(s.data().creator, s.data().title, m);
});
exports.trackHidden = onDocumentCreated(opts("sp_hidden/{id}"), e => hiddenChange(e, HIDDEN));
exports.trackShown = onDocumentDeleted(opts("sp_hidden/{id}"), e => hiddenChange(e, SHOWN));
