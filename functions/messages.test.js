const test = require("node:test"), assert = require("node:assert");
const { trackMessage: m, mail } = require("./messages");
const t = { creator: "a", visibility: "public", reviewedBy: "adm" };
test("tatt ned og satt tilbake", () => { assert.match(m(t, { ...t, archived: true }).subject, /tatt ned/); assert.match(m({ ...t, archived: true }, { ...t, archived: false }).subject, /tilbake/); });
test("avvist med begrunnelse", () => { const x = m({ ...t, visibility: "friends", review: "pending" }, { ...t, visibility: "friends", review: "rejected", reviewNote: "Navn" }); assert.match(x.subject, /ikke godkjent/); assert.match(x.text, /Navn/); });
test("trukket tilbake", () => assert.match(m(t, { ...t, visibility: "friends", review: "rejected" }).subject, /trukket/));
test("ingen e-post ved vanlige endringer", () => { assert.equal(m(t, { ...t, title: "x" }), null); assert.equal(m(null, t), null); assert.equal(m({ ...t, review: "pending" }, { ...t, review: "approved" }), null); });
test("emnet kan ikke få linjeskift", () => assert.ok(!/[\r\n]/.test(mail("a\nBcc: x", { subject: "s", text: "t" }).subject)));
