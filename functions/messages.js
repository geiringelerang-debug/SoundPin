// Hva eieren skal få vite når et spor endrer status. Ren logikk uten Firebase, så den kan testes for seg.
// before/after: sporet i sp_tracks før og etter endringen (null = finnes ikke).
function trackMessage(before, after) {
  if (!before || !after) return null;                          // nytt eller slettet spor
  if (after.reviewedBy && after.reviewedBy === after.creator) return null;   // eieren har gjort det selv
  const note = after.reviewNote ? `\n\nBegrunnelse: ${after.reviewNote}` : "";
  if (!before.archived && after.archived) return { subject: "er tatt ned", text: "er tatt ned av administrator og vises ikke lenger for noen. Det er ikke slettet." };
  if (before.archived && !after.archived) return { subject: "er tilbake", text: "er satt tilbake og vises igjen som før." };
  if (before.review !== "rejected" && after.review === "rejected") return before.visibility === "public"
    ? { subject: "er trukket tilbake", text: "er trukket tilbake fra «Alle». Vennene dine kan fortsatt høre det." + note }
    : { subject: "ble ikke godkjent", text: "ble ikke godkjent for å deles med alle. Vennene dine kan fortsatt høre det." + note };
  if (before.pendingEdit && !after.pendingEdit && after.reviewNote) return { subject: "– endringen ble ikke godkjent", text: "vises som før. Endringen din ble ikke godkjent." + note };
  return null;
}
const HIDDEN = { subject: "er skjult til det er kontrollert", text: "er meldt som krenkende eller upassende. Det er skjult for andre til en administrator har sett på det." };
const SHOWN = { subject: "vises igjen", text: "er kontrollert av administrator og vises igjen." };
function mail(title, m) {
  const t = String(title || "Sporet ditt").replace(/[\r\n]+/g, " ").slice(0, 80);
  return { subject: `SoundPin: «${t}» ${m.subject}`, text: `Hei!\n\nSporet ditt «${t}» ${m.text}\n\nDu finner sporet i SoundPin under Profil → Mine spor. Har du spørsmål, kan du svare på denne e-posten.\n\nHilsen SoundPin` };
}
module.exports = { trackMessage, HIDDEN, SHOWN, mail };
