/* =====================================================================
   APP.JS — Cap Naturalisation, l'appli de parcours
   Moteur : banque de questions unifiée, plateaux de cases, lecteur d'exercices,
   examens blancs, révisions, progression (localStorage, aucun appel réseau).
   Dépend de : data/livret.js, data/questions.js, data/civique.js, data/interview.js,
               data/prefecture.js, js/lecons.js, js/parcours.js
   ===================================================================== */
(function () {
"use strict";

/* ===================== OUTILS ===================== */
var $ = function (i) { return document.getElementById(i); };
var ROOT = $("cap-app");
function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function norm(t) { return String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim(); }
function hash(s) { var h = 5381; for (var k = 0; k < s.length; k++) h = ((h << 5) + h + s.charCodeAt(k)) | 0; return (h >>> 0).toString(36); }
function lev(a, b) { var m = a.length, n = b.length, d = [], i, j; for (i = 0; i <= m; i++) d[i] = [i]; for (j = 0; j <= n; j++) d[0][j] = j; for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; }
function dayKey(t) { return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate(); }
function track(n, o) { try { if (window.trackEvent) window.trackEvent(n, o || {}); } catch (e) {} }

/* ===================== ÉTAT ===================== */
var KEY = "cap_app_v1";
function blank() { return { done: {}, stamp: {}, it: {}, xp: 0, days: [], unl: {}, exams: [], oral: {}, last: "" }; }
function load() { try { var d = JSON.parse(localStorage.getItem(KEY) || "null"); var b = blank(); if (!d) return b; for (var k in b) if (d[k] === undefined) d[k] = b[k]; return d; } catch (e) { return blank(); } }
function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
var S = load();
function streak() { var n = 0, t = new Date(); for (var i = 0; i < 400; i++) { if (S.days.indexOf(dayKey(t)) >= 0) n++; else if (i > 0) break; t.setDate(t.getDate() - 1); } return n; }
function markDay() { var t = dayKey(new Date()); if (S.days.indexOf(t) < 0) { S.days.push(t); S.days = S.days.slice(-200); } }
function stat(id, ok) { var s = S.it[id] || [0, 0]; if (ok) s[0]++; else s[1]++; S.it[id] = s; }
function weak(id) { var s = S.it[id]; return s && s[1] > 0 && s[1] >= s[0]; }

/* ===================== BANQUE DE QUESTIONS ===================== */
var SEC_RX = [
 ["an", /déclaration des droits de l|ddhc|charte des droits et devoirs|article (1|4|6|9|10|11|13|16)\b.*déclaration/i],
 ["2c", /europ|\beuro\b|schengen|maastricht|traité de rome|strasbourg|bruxelles|brexit|royaume-uni|ode à la joie|cee\b|ceca/i],
 ["1a", /devise|drapeau|tricolore|marianne|marseillaise|14 juillet|symbole|\bcoq\b|fraternit|discrimin|sexisme|racis|antisémit|égalité (femmes|hommes|entre)/i],
 ["1b", /laïc|religi|culte|1905|neutralit|indivisible|signe|voile|prosélyt|blasphème|souveraineté|référendum|article 1/i],
 ["2b", /commune|\bmaire\b|département|région|préfet|outre-mer|collectivit|mayotte|municipa|guadeloupe|martinique|réunion|guyane/i],
 ["2a", /président|premier ministre|gouvernement|parlement|assemblée nationale|sénat|député|sénateur|pouvoir (exécutif|législatif|judiciaire)|élect|\bvote|voter|suffrage|conseil constitutionnel|élysée|matignon|démocratie|état de droit|séparation des pouvoirs/i],
 ["4p", /guerre mondiale|1914|1918|1939|1940|1944|1945|de gaulle|résistance|vichy|shoah|débarquement|jules ferry|colonis|1958|ve république|peine de mort|simone veil|mitterrand|1981|mai 68|armistice|libération|8 mai|11 novembre|badinter|joséphine baker|marie curie/i],
 ["4a", /révolution|bastille|napoléon|louis x|\broi\b|clovis|jeanne d|henri iv|empire|esclavage|lumières|voltaire|1789|1848|monarchie|1792|1804|schoelcher|versailles/i],
 ["4b", /fleuve|montagne|mont-blanc|alpes|pyrénées|océan|\bmer\b|méditerranée|manche|capitale|habitants|population|frontière|\bîle\b|loire|seine|rhône|garonne|\bport\b|massif|volcan|forêt/i],
 ["4c", /musée|louvre|orsay|peintre|écrivain|poète|chanteu|tour eiffel|molière|hugo|piaf|monet|rodin|cathédrale|patrimoine|langue française|francophon|tour de france|fête de la musique|gastronom|fromage|\bvin\b|sculpteur|compositeur|cinéma|festival|olympique|coupe du monde/i],
 ["5c", /mariage|marié|divorce|enfant|école|parent|naissance|famille|scolar|collège|lycée|maternelle|baccalauréat|brevet|majorité numérique|congé (paternité|maternité|parental)/i],
 ["5b", /travail|emploi|salari|salaire|smic|contrat|cdd|cdi|france travail|chômage|syndica|prud|entreprise|employeur/i],
 ["5a", /santé|médecin|hôpital|vitale|sécurité sociale|mutuelle|urgence|samu|pompier|logement|locataire|propriétaire|permis|conduire|tabac|fumer|alcool|assurance|déchet|déchèterie|\b(15|17|18|112|115|119)\b/i],
 ["3a", /liberté d|droit (de|à|au)|dignit|vie privée|avort|ivg|pma|gpa|contracept|avocat|justice|présomption|défenseur des droits|associat|manifest|presse|expression|garde à vue|environnement/i],
 ["3b", /impôt|infraction|délit|crime|contravention|tribunal|police|gendarm|obligation|devoir|secours|danger|jdc|défense|militaire|recens/i]
];
var TH_SECS = { 1: ["1a", "1b"], 2: ["2a", "2b", "2c"], 3: ["3a", "3b", "an"], 4: ["4a", "4p", "4b", "4c"], 5: ["5a", "5b", "5c"] };
var QZ_TH = { "🏛️ Histoire": 4, "⚖️ Institutions": 2, "🎨 Culture & Symboles": 4, "🤝 Droits & Citoyenneté": 3, "🌍 Géographie & Europe": 4, "🏡 Société & Quotidien": 5 };
var CV_TH = {}; Object.keys(THEMES).forEach(function (k) { CV_TH[THEMES[k]] = +k; });
function secOf(txt, allowed) { for (var i = 0; i < SEC_RX.length; i++) { var s = SEC_RX[i][0]; if ((!allowed || allowed.indexOf(s) >= 0) && SEC_RX[i][1].test(txt)) return s; } return null; }
function thOfSec(s) { return LECONS[s] ? LECONS[s].th : 0; }

var ITEMS = [], BYID = {};
function addItem(o) { if (BYID[o.id]) o.id += "x" + ITEMS.length; ITEMS.push(o); BYID[o.id] = o; }
function buildBank() {
 if (typeof LV !== "undefined") LV.forEach(function (c) {
  if (c[0] === "av") return;
  var sec = c[0] === "4a" && c[1] > 42 ? "4p" : c[0];
  addItem({ id: "lv" + hash(c[1] + c[2]), f: "lv", kind: "qcm", th: thOfSec(sec), sec: sec, q: c[2], a: c[3], d: null, e: "", src: "Livret du citoyen, p. " + c[1], men: ["nat", "csp", "cr"] });
 });
 if (typeof QUESTIONS !== "undefined") QUESTIONS.forEach(function (q) {
  var a = q.choix[q.correct], d = q.choix.filter(function (x, i) { return i !== q.correct; });
  var sec = secOf(q.question + " " + a), th = sec ? thOfSec(sec) : (QZ_TH[q.theme] || 4);
  if (sec && th !== thOfSec(sec)) th = thOfSec(sec);
  addItem({ id: "qz" + hash(q.question), f: "qz", kind: "qcm", th: th, sec: sec, q: q.question, a: a, d: d, e: q.reponse || "", src: "Quiz Cap Naturalisation", men: ["nat"] });
 });
 if (typeof CIVIQUE_QUESTIONS !== "undefined") CIVIQUE_QUESTIONS.forEach(function (q) {
  if (/Réponse selon les propositions/i.test(q.reponse)) return;
  var th = CV_TH[q.theme] || 1, sec = secOf(q.question + " " + q.reponse, TH_SECS[th]);
  addItem({ id: "cv" + hash(q.question + q.source.join("")), f: "cv", kind: "qcm", th: th, sec: sec, q: q.question, a: q.reponse, d: null, e: "", src: "Liste officielle " + q.source.map(function (s) { return s.toUpperCase(); }).join(" et "), men: q.source.concat(["nat"]) });
 });
 LIVRET_ORDRE.forEach(function (sec) {
  var P = LECONS[sec].pairs || [];
  P.forEach(function (pr, i) {
   var d = P.filter(function (x, j) { return j !== i; }).map(function (x) { return x[1]; });
   addItem({ id: "pr" + hash(sec + pr[0]), f: "pr", kind: "qcm", th: LECONS[sec].th, sec: sec, q: "« " + pr[0] + " » : à quoi cela correspond-il ?", a: pr[1], d: d, e: "", src: "Livret du citoyen · " + LECONS[sec].t, men: [] });
  });
 });
 MES.forEach(function (m, i) {
  addItem({ id: "ms" + hash(m.ctx), f: "ms", kind: "mes", th: m.th, sec: m.sec, ctx: m.ctx, q: m.q, a: m.o[0], d: m.o.slice(1), e: m.e, src: "Livret du citoyen, p. " + m.p, men: ["nat", "csp", "cr"] });
 });
}
/* ---- Mauvaises propositions cohérentes avec la question ----
   1. la question a ses propres mauvaises réponses (quiz du site, mises en situation, paires) : on les utilise ;
   2. réponse chiffrée (date, nombre, durée) : on change le nombre (1905 → 1915, 577 → 348…) ;
   3. sinon : réponse d'une autre question du même type (qui, où, quand…) et du même chapitre. */
function cut(a) { return String(a).replace(/\s*\(.*$/, "").replace(/[.!]+$/, "").trim(); }
function qkind(it) {
 var q = it.q.toLowerCase(), a = cut(it.a);
 if (/^(oui|non)\b/i.test(it.a)) return "yn";
 if (/^(en quelle année|depuis quand|de quand|quand |à quelle date|depuis quelle année)/.test(q) || (a.length <= 30 && /\b(1[0-9]{3}|20[0-9]{2})\b/.test(a))) return "date";
 if (/^(combien|à partir de quel âge|jusqu.à quel âge|quel est l.âge|quelle est la durée|pour combien de temps|à quelle fréquence|quel numéro)/.test(q) || (a.length <= 30 && /^\D{0,12}\d/.test(a))) return "num";
 if (/^qui (est|était) /.test(q)) return "person";
 if (/^qui /.test(q)) return "who";
 if (/^(qu.est.ce qu|que signifie|que représente|à quoi sert|à quoi correspond|quel est le rôle|quelle est la mission)/.test(q)) return "def";
 if (/^(où|dans quelle ville|quelle ville|quel pays|quel fleuve|quelle mer|quel océan|quelle chaîne|quelle île|quelle région|sur quel continent)/.test(q)) return "place";
 return "txt";
}
function fmtN(n, sp) { var t = String(n); return sp ? t.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : t; }
function numVariants(it, n) {
 var a = cut(it.a); if (a.length > 45) return [];
 var m = a.match(/\d[\d  ]*\d|\d/); if (!m) return [];
 var raw = m[0], v = parseInt(raw.replace(/[  ]/g, ""), 10), sp = /[  ]/.test(raw), out = [], seen = {}; seen[v] = 1;
 var year = v >= 1000 && v <= 2100;
 for (var t = 0; t < 40 && out.length < n; t++) {
  var w;
  if (year) w = v + [-50, -30, -20, -10, -5, -3, -2, 2, 3, 5, 10, 20, 30][Math.floor(Math.random() * 13)];
  else if (v <= 12) w = v + [-3, -2, -1, 1, 2, 3, 4][Math.floor(Math.random() * 7)];
  else w = Math.round(v * [0.5, 0.6, 0.75, 0.8, 1.25, 1.4, 1.5, 2][Math.floor(Math.random() * 8)]);
  if (w < 1 || seen[w] || (year && w > 2026)) continue;
  seen[w] = 1; out.push(a.replace(raw, fmtN(w, sp)));
 }
 return out;
}
function options(it, n) {
 if (it.d && it.d.length >= n) return { a: it.a, d: shuf(it.d).slice(0, n) };
 var k = qkind(it);
 if (k === "yn") { var yes = /^oui/i.test(it.a); return { a: yes ? "Oui" : "Non", d: [yes ? "Non" : "Oui"], full: it.a }; }
 if (k === "date" || k === "num") { var nv = numVariants(it, n); if (nv.length >= n) return { a: cut(it.a), d: nv }; }
 var L = it.a.length, seen = {}; seen[norm(it.a)] = 1;
 var c = ITEMS.filter(function (x) { return x !== it && x.kind === "qcm" && x.f !== "pr" && (x.f === it.f || it.f === "lv") && qkind(x) === k; });
 var sameTh = c.filter(function (x) { return x.th === it.th; });
 if (k !== "date" && k !== "num" && sameTh.length >= n) c = sameTh;
 c = c.map(function (x) { return [Math.abs(x.a.length - L) + Math.random() * 25 - (it.sec && x.sec === it.sec ? 25 : 0) - (x.th === it.th ? 10 : 0), x.a]; }).sort(function (a, b) { return a[0] - b[0]; });
 var out = [];
 for (var i = 0; i < c.length && out.length < n; i++) { var kk = norm(c[i][1]); if (!seen[kk]) { seen[kk] = 1; out.push(c[i][1]); } }
 return { a: it.a, d: out };
}
function distr(it, n) { return options(it, n).d; }
/* Vrai ou faux : seulement les questions dont la fausse proposition reste cohérente */
function vfOK(it) { if (it.kind !== "qcm" && it.kind !== "mes") return false; if (it.d && it.d.length) return it.a.length < 160; var k = qkind(it); return (k === "date" || k === "num") ? numVariants(it, 1).length > 0 : (k === "yn" || k === "who" || k === "person"); }
function vfPool(m) {
 var secs = m.secs || [m.sec], base = (m.qcm || []).concat(ITEMS.filter(function (x) { return x.f === "pr" && secs.indexOf(x.sec) >= 0; }));
 var p = base.filter(vfOK); return p.length >= 4 ? p : p.concat((m.mes || []).filter(vfOK));
}
function shortAns(it) {
 if (it.kind !== "qcm" || it.f === "lv") return null;
 var a = it.a.replace(/\s*\(.*$/, "").replace(/[.!]+$/, "").trim();
 if (/^(le|la|les|l’|l'|un|une)\s/i.test(a) && a.split(" ").length > 5) return null;
 return a.length >= 1 && a.length <= 30 && a.split(/\s+/).length <= 5 && a.indexOf(":") < 0 ? a : null;
}

/* ===================== MODULES ===================== */
var MOD = {};
function pickSmart(pool, n) {
 return pool.map(function (x) { var s = S.it[x.id], sc = !s ? 1 : (weak(x.id) ? 0 : (s[0] >= 2 && !s[1] ? 3 : 2)); return [sc + Math.random() * 1.5, x]; })
  .sort(function (a, b) { return a[0] - b[0]; }).slice(0, n).map(function (a) { return a[1]; });
}
function chronoOf(secs) { var best = []; secs.forEach(function (s) { var c = LECONS[s] && LECONS[s].chrono || []; if (c.length > best.length) best = c; }); return best; }
function pairsOf(secs) { var p = []; secs.forEach(function (s) { p = p.concat(LECONS[s] && LECONS[s].pairs || []); }); return p; }
function buildModules() {
 LIVRET_ORDRE.forEach(function (s) {
  var L = LECONS[s], secs = [s];
  var qcm = ITEMS.filter(function (x) { return x.kind === "qcm" && x.sec === s; });
  if (qcm.length < 10) qcm = qcm.concat(shuf(ITEMS.filter(function (x) { return x.kind === "qcm" && x.th === L.th && x.sec !== s; })).slice(0, 10 - qcm.length));
  var mes = ITEMS.filter(function (x) { return x.kind === "mes" && x.sec === s; });
  if (mes.length < 3) mes = mes.concat(ITEMS.filter(function (x) { return x.kind === "mes" && x.th === L.th && x.sec !== s; }));
  var half = Math.ceil(L.cards.length / 2);
  var m = { id: "lv-" + s, t: L.t, k: "lv", th: L.th, sec: s, secs: secs, qcm: qcm, mes: mes, pairs: L.pairs || [], chrono: L.chrono || [],
   cards1: L.cards.slice(0, L.cards.length > 4 ? half : L.cards.length), cards2: L.cards.length > 4 ? L.cards.slice(half) : [] };
  var pat = ["lecon", "qcm"];
  pat.push(m.cards2.length ? "lecon2" : "vf");
  pat.push(m.cards2.length ? "vf" : "trou");
  pat.push(m.mes.length >= 3 ? "mes" : "trou");
  pat.push("chance");
  pat.push(m.pairs.length >= 4 ? "relier" : "qcm");
  if (m.chrono.length >= 4) pat.push("ordre");
  pat.push("defi");
  m.cases = pat.map(function (k) { return fix(m, k); });
  MOD[m.id] = m;
 });
 ["nat", "csp", "cr"].forEach(function (men) {
  [1, 2, 3, 4, 5].forEach(function (th) {
   var qcm = ITEMS.filter(function (x) { return x.kind === "qcm" && x.th === th && x.men.indexOf(men) >= 0 && (men === "nat" ? x.f !== "lv" : x.f === "cv"); });
   var mes = ITEMS.filter(function (x) { return x.kind === "mes" && x.th === th; });
   var secs = TH_SECS[th];
   var m = { id: "ex-" + men + "-" + th, t: THEMES[th], k: "ex", th: th, men: men, secs: secs, qcm: qcm, mes: mes, pairs: pairsOf(secs), chrono: chronoOf(secs) };
   var pat = ["qcm", "qcm", mes.length >= 3 ? "mes" : "vf", "chance", "trou", mes.length >= 6 ? "mes" : "vf", m.pairs.length >= 4 ? "relier" : "qcm", "revision", "defi"];
   m.cases = pat.map(function (k) { return fix(m, k); });
   MOD[m.id] = m;
  });
  MOD["ex-" + men + "-blanc"] = { id: "ex-" + men + "-blanc", t: "Examens blancs", k: "blanc", men: men, cases: [{ k: "examen" }, { k: "examen" }, { k: "examen" }] };
 });
 var allMes = ITEMS.filter(function (x) { return x.kind === "mes" && (x.th === 1 || x.th === 3); });
 MOD["en-motiv"] = { id: "en-motiv", t: "Les questions incontournables", k: "en", cases: [{ k: "oral", src: "int", from: 0, n: 4 }, { k: "oral", src: "int", from: 4, n: 4 }, { k: "oral", src: "int", from: 8, n: 4 }, { k: "piege" }, { k: "oral", src: "int", rnd: 1, n: 5, label: "Révision orale" }] };
 MOD["en-valeurs"] = { id: "en-valeurs", t: "Les questions de valeurs", k: "en", th: 1, secs: ["1a", "1b", "an"], mes: allMes, pairs: pairsOf(["an"]), cards1: LECONS.an.cards, qcm: ITEMS.filter(function (x) { return x.kind === "qcm" && (x.sec === "an" || x.sec === "1b"); }), cases: [{ k: "lecon" }, { k: "mes" }, { k: "relier" }, { k: "mes" }, { k: "chance" }, { k: "defi" }] };
 MOD["en-pref"] = { id: "en-pref", t: "Les questions posées en préfecture", k: "en", cases: [{ k: "oral", src: "pref", rnd: 1, n: 5 }, { k: "oral", src: "pref", rnd: 1, n: 5 }, { k: "oral", src: "pref", rnd: 1, n: 5 }, { k: "oral", src: "pref", rnd: 1, n: 5 }] };
 MOD["en-blanc"] = { id: "en-blanc", t: "Entretiens blancs", k: "en", cases: [{ k: "entretien" }, { k: "entretien" }] };
 Object.keys(MOD).forEach(function (id) { MOD[id].cases.forEach(function (c, i) { c.id = id + "#" + i; c.mod = id; }); });
}
function fix(m, k) {
 if (k === "trou" && trouPool(m).length < 4) k = m.mes && m.mes.length >= 2 ? "mes" : "vf";
 if (k === "ordre" && (!m.chrono || m.chrono.length < 4)) k = "vf";
 if (k === "vf" && vfPool(m).length < 4) k = m.mes && m.mes.length >= 2 ? "mes" : "qcm";
 if (k === "relier" && (!m.pairs || m.pairs.length < 4)) k = "qcm";
 return { k: k };
}
function trouPool(m) { return (m.qcm || []).filter(function (x) { return shortAns(x); }); }

/* ===================== TYPES DE CASES ===================== */
var P = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
var IC = {
 book: '<svg viewBox="0 0 24 24" ' + P + '><path d="M3 5h6a3 3 0 0 1 3 3v11a2.5 2.5 0 0 0-2.5-2.5H3zM21 5h-6a3 3 0 0 0-3 3v11a2.5 2.5 0 0 1 2.5-2.5H21z"/></svg>',
 qcm: '<svg viewBox="0 0 24 24" ' + P + '><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/></svg>',
 mes: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 5h11v8H8l-4 3zM15 9h5v8l-3-2h-6v-2"/></svg>',
 vf: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 12l4 4 6-8M14 14l6 6M20 14l-6 6"/></svg>',
 relier: '<svg viewBox="0 0 24 24" ' + P + '><circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6l10 12M7 18L17 6"/></svg>',
 ordre: '<svg viewBox="0 0 24 24" ' + P + '><path d="M10 6h10M10 12h10M10 18h10M4 6h1M4 12h1M4 18h1"/></svg>',
 trou: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 19h16M6 15l9-9 3 3-9 9H6z"/></svg>',
 oral: '<svg viewBox="0 0 24 24" ' + P + '><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
 chance: '<svg viewBox="0 0 24 24" ' + P + '><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/></svg>',
 revision: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>',
 defi: '<svg viewBox="0 0 24 24" ' + P + '><path d="M5 21V4M5 4h12l-2 4 2 4H5"/></svg>',
 examen: '<svg viewBox="0 0 24 24" ' + P + '><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
 piege: '<svg viewBox="0 0 24 24" ' + P + '><path d="M12 3l9 16H3zM12 10v4M12 17h.01"/></svg>',
 entretien: '<svg viewBox="0 0 24 24" ' + P + '><circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3 2.5-5 5-5s5 2 5 5M14 20c0-2.5 1.5-4 3-4s3 1.5 3 4"/></svg>',
 lock: '<svg viewBox="0 0 24 24" ' + P + '><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
 star: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>',
 flame: '<svg viewBox="0 0 24 24"><path fill="#e8590c" d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-2.5 1.2-4 2.5-5.2.2 1.7 1 2.7 2 3.2-.6-3.2.1-6.2.5-9z"/></svg>',
 bolt: '<svg viewBox="0 0 24 24"><path fill="#f0b429" d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
 x: '<svg viewBox="0 0 24 24" width="20" height="20" ' + P + '><path d="M6 6l12 12M18 6L6 18"/></svg>',
 back: '<svg viewBox="0 0 24 24" width="22" height="22" ' + P + '><path d="M15 6l-6 6 6 6"/></svg>',
 spk: '<svg viewBox="0 0 24 24" width="18" height="18" ' + P + '><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6"/></svg>',
 flag: '<svg viewBox="0 0 24 24" ' + P + '><path d="M5 21V4M5 4h12l-2 4 2 4H5"/></svg>',
 target: '<svg viewBox="0 0 24 24" ' + P + '><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>',
 card: '<svg viewBox="0 0 24 24" ' + P + '><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.5-1.5 1.7-2 3-2s2.5.5 3 2M14 10h4M14 13h3"/></svg>',
 mic: '<svg viewBox="0 0 24 24" ' + P + '><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
 home: '<svg viewBox="0 0 24 24" ' + P + '><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg>',
 chart: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
 clock: '<svg viewBox="0 0 24 24" width="18" height="18" ' + P + '><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
};
var TY = {
 lecon: ["Leçon", "#1f4fa8", "book"], lecon2: ["Leçon", "#1f4fa8", "book"], qcm: ["Connaissance", "#0d2b5e", "qcm"], mes: ["Mise en situation", "#d9480f", "mes"],
 vf: ["Vrai ou faux", "#0c8599", "vf"], relier: ["Relier", "#7048e8", "relier"], ordre: ["Chronologie", "#5c940d", "ordre"], trou: ["Compléter", "#c2255c", "trou"],
 oral: ["Oral", "#e67700", "oral"], chance: ["Case chance", "#b7791f", "chance"], revision: ["Révision", "#495057", "revision"], defi: ["Défi", "#c1121f", "defi"],
 examen: ["Examen blanc", "#c1121f", "examen"], piege: ["Bon réflexe ?", "#0c8599", "piege"], entretien: ["Entretien blanc", "#c1121f", "entretien"]
};

/* ===================== MASCOTTE ===================== */
function cap(m, s) {
 var e = '<ellipse cx="49" cy="58" rx="5" ry="6" fill="#0d2b5e"/><ellipse cx="71" cy="58" rx="5" ry="6" fill="#0d2b5e"/><circle cx="51" cy="56" r="1.8" fill="#fff"/><circle cx="73" cy="56" r="1.8" fill="#fff"/>', mo = '<path d="M51 71 Q60 80 69 71" fill="none" stroke="#0d2b5e" stroke-width="3" stroke-linecap="round"/>';
 if (m === "happy") { e = '<path d="M42 58 Q49 50 56 58" fill="none" stroke="#0d2b5e" stroke-width="3.5" stroke-linecap="round"/><path d="M64 58 Q71 50 78 58" fill="none" stroke="#0d2b5e" stroke-width="3.5" stroke-linecap="round"/>'; mo = '<path d="M47 70 Q60 86 73 70 Z" fill="#0d2b5e"/>'; }
 if (m === "think") mo = '<path d="M52 74 H68" stroke="#0d2b5e" stroke-width="3" stroke-linecap="round"/>';
 return '<svg class="cap cap-' + m + '" width="' + s + '" height="' + s + '" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="110" rx="32" ry="6" fill="#0d2b5e" opacity=".12"/><ellipse cx="46" cy="104" rx="11" ry="6" fill="#0d2b5e"/><ellipse cx="74" cy="104" rx="11" ry="6" fill="#0d2b5e"/><circle cx="19" cy="68" r="9" fill="#1f4fa8"/><circle cx="101" cy="68" r="9" fill="#1f4fa8"/><circle cx="60" cy="62" r="42" fill="#1f4fa8"/><circle cx="60" cy="62" r="33" fill="#f4f7fd"/><polygon points="60,2 68,26 60,21 52,26" fill="#c1121f"/>' + e + '<circle cx="40" cy="71" r="5" fill="#f4a3a8" opacity=".7"/><circle cx="80" cy="71" r="5" fill="#f4a3a8" opacity=".7"/>' + mo + '</svg>';
}
function say(m, t, s) { return '<div class="say">' + cap(m, s || 64) + '<div class="bub">' + t + '</div></div>'; }
function stars(n, big) { var h = ""; for (var i = 1; i <= 3; i++) h += '<span class="' + (i <= n ? "is-on" : "") + '">' + IC.star + '</span>'; return '<span class="stars' + (big ? " big" : "") + '" role="img" aria-label="' + n + ' étoile' + (n > 1 ? "s" : "") + ' sur 3">' + h + '</span>'; }

/* ===================== NAVIGATION ===================== */
var view = "home", curP = null, G = null, timer = null;
function show(v) {
 view = v;
 ["v-home", "v-board", "v-play", "v-rev", "v-prog"].forEach(function (id) { $(id).hidden = id !== "v-" + v; });
 ROOT.classList.toggle("playing", v === "play");
 document.body.classList.toggle("quiz-focus", v === "play");
 ROOT.querySelectorAll(".tab").forEach(function (b) { b.classList.toggle("is-on", b.dataset.go === v || (v === "board" && b.dataset.go === "home")); });
 var y = ROOT.getBoundingClientRect().top + window.scrollY - 90; if (window.scrollY > y) window.scrollTo(0, Math.max(0, y));
 top();
}
function top() {
 if (!$("t-xp")) return;
 $("t-xp").innerHTML = IC.bolt + S.xp + " XP";
 var s = streak(); $("t-st").innerHTML = IC.flame + s + " j";
}

/* ---------- Accueil : catalogue des parcours ---------- */
function casesOf(p) { var c = []; p.groups.forEach(function (g) { g.mods.forEach(function (m) { if (MOD[m]) c = c.concat(MOD[m].cases); }); }); return c; }
function progressOf(p) { var c = casesOf(p), n = c.filter(function (x) { return S.done[x.id] !== undefined; }).length; return [n, c.length]; }
function home() {
 var last = PARCOURS.filter(function (p) { return p.id === S.last; })[0];
 var h = say(S.xp ? "wave" : "happy", S.xp ? "Content de te revoir ! Choisis un parcours ou reprends là où tu t’étais arrêté." : "Salut, moi c’est Cap. Choisis ton parcours : chaque case du plateau est un petit défi. À la fin, tu connais tout le Livret et tu es prêt pour ton entretien.", 72);
 if (last) { var pr = progressOf(last); h += '<button type="button" class="resume" data-p="' + last.id + '" style="--c:' + last.c + '"><span class="ri">' + IC[last.ic] + '</span><span><small>Reprendre</small><strong>' + esc(last.t) + '</strong><span class="bar"><i style="width:' + (pr[0] / pr[1] * 100) + '%"></i></span></span><span class="go">Continuer</span></button>'; }
 h += '<h2 class="h2">Les parcours</h2><div class="grid">';
 PARCOURS.forEach(function (p) {
  var pr = progressOf(p), nm = 0; p.groups.forEach(function (g) { nm += g.mods.length; });
  h += '<button type="button" class="course" data-p="' + p.id + '" style="--c:' + p.c + '"><span class="ch"><span class="ci">' + IC[p.ic] + '</span>' + (p.tag ? '<span class="tag">' + p.tag + '</span>' : "") + '</span><strong>' + esc(p.t) + '</strong><small class="cs">' + esc(p.s) + '</small><span class="cd">' + esc(p.d) + '</span><span class="meta">' + nm + ' modules · ' + pr[1] + ' cases</span><span class="bar"><i style="width:' + (pr[0] / pr[1] * 100) + '%"></i></span><span class="cp">' + (pr[0] ? pr[0] + "/" + pr[1] + " cases" : "Commencer") + '</span></button>';
 });
 h += '</div>';
 $("v-home").innerHTML = h;
}

/* ---------- Plateau d'un parcours ---------- */
function flat(p) { var c = casesOf(p); return c; }
function isUnl(p, i, list) { return S.unl[p.id] || i === 0 || S.done[list[i - 1].id] !== undefined; }
function board(pid) {
 var p = PARCOURS.filter(function (x) { return x.id === pid; })[0]; if (!p) return;
 curP = p; S.last = pid; save(S);
 var list = flat(p), idx = {}; list.forEach(function (c, i) { idx[c.id] = i; });
 var cur = -1; for (var i = 0; i < list.length; i++) if (S.done[list[i].id] === undefined && isUnl(p, i, list)) { cur = i; break; }
 var pr = progressOf(p);
 var h = '<div class="bhead" style="--c:' + p.c + '"><button type="button" class="iconbtn" data-a="home" aria-label="Retour aux parcours">' + IC.back + '</button><div><small>' + esc(p.s) + '</small><h1>' + esc(p.t) + '</h1></div></div>';
 h += '<div class="bstat"><span class="bar"><i style="width:' + (pr[0] / pr[1] * 100) + '%"></i></span><span>' + pr[0] + '/' + pr[1] + ' cases</span></div>';
 h += '<div class="legend">' + ["lecon", "qcm", "mes", "vf", "relier", "ordre", "trou", "chance", "defi"].map(function (k) { return '<span><i style="background:' + TY[k][1] + '"></i>' + TY[k][0] + '</span>'; }).join("") + '</div>';
 p.groups.forEach(function (g) {
  h += '<h2 class="grp">' + esc(g.t) + '</h2>';
  g.mods.forEach(function (mid) {
   var m = MOD[mid]; if (!m) return;
   var nd = m.cases.filter(function (c) { return S.done[c.id] !== undefined; }).length;
   h += '<section class="mod' + (S.stamp[mid] ? " stamped" : "") + '"><div class="mhead"><div><h3>' + esc(m.t) + '</h3><small>' + (m.k === "lv" ? "Livret, p. " + LECONS[m.sec].cards[0][2] + " · " : "") + (m.k === "ex" ? MENTIONS[m.men] + " · " : "") + nd + '/' + m.cases.length + ' cases</small></div>' + (S.stamp[mid] ? '<span class="stamp" title="Module validé le ' + esc(S.stamp[mid]) + '">' + IC.ok + '</span>' : "") + '</div><div class="tiles">';
   m.cases.forEach(function (c, j) {
    var i = idx[c.id], dn = S.done[c.id] !== undefined, ok = isUnl(p, i, list), t = TY[c.k] || TY.qcm;
    var col = j % 4, row = Math.floor(j / 4); if (row % 2) col = 3 - col;
    var cls = "tile" + (dn ? " is-done" : i === cur ? " is-cur" : ok ? "" : " lock");
    h += '<div class="cell" style="grid-row:' + (row + 1) + ';grid-column:' + (col + 1) + '"><button type="button" class="' + cls + '" style="--tc:' + t[1] + '" data-c="' + c.id + '" ' + (ok ? "" : "disabled") + ' aria-label="Case ' + (j + 1) + ' : ' + t[0] + (dn ? ", faite" : ok ? "" : ", verrouillée") + '"><span class="tn">' + (j + 1) + '</span>' + (dn ? IC.ok : ok ? IC[t[2]] : IC.lock) + (i === cur ? '<span class="pawn">' + cap("wave", 46) + '</span>' : "") + '</button><span class="tl">' + (c.label || t[0]) + '</span>' + (dn && S.done[c.id] > 0 ? stars(S.done[c.id]) : "") + '</div>';
   });
   h += '<svg class="ca-path" aria-hidden="true"></svg></div></section>';
  });
 });
 h += '<p class="foot">' + (S.unl[pid] ? "" : '<button type="button" class="link" data-a="unl">Je connais déjà une partie : tout débloquer</button>') + '</p>';
 $("v-board").innerHTML = h;
 show("board");
 requestAnimationFrame(paths);
 var c = $("v-board").querySelector(".tile.is-cur"); if (c) setTimeout(function () { try { c.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {} }, 60);
}
function paths() {
 document.querySelectorAll("#v-board .tiles").forEach(function (t) {
  var svg = t.querySelector(".ca-path"), b = t.getBoundingClientRect();
  var pts = [].slice.call(t.querySelectorAll(".tile")).map(function (n) { var q = n.getBoundingClientRect(); return [q.left + q.width / 2 - b.left, q.top + q.height / 2 - b.top]; });
  if (pts.length < 2 || !b.width) return;
  var d = "M" + pts[0][0] + " " + pts[0][1];
  for (var i = 1; i < pts.length; i++) { var a = pts[i - 1], c = pts[i]; if (Math.abs(a[1] - c[1]) < 4) d += " L" + c[0] + " " + c[1]; else { var r = (c[1] - a[1]) / 2; var x = a[0] > b.width / 2 ? a[0] + r * .9 : a[0] - r * .9; d += " C" + x + " " + a[1] + " " + x + " " + c[1] + " " + c[0] + " " + c[1]; } }
  svg.setAttribute("viewBox", "0 0 " + b.width + " " + b.height);
  svg.innerHTML = '<path d="' + d + '" fill="none" stroke="var(--road)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="var(--bg)" stroke-width="2.5" stroke-dasharray="7 9" stroke-linecap="round"/>';
 });
}
var ro = new ResizeObserver(function () { if (view === "board") paths(); });
ro.observe(document.body);

/* ===================== GÉNÉRATION DES SESSIONS ===================== */
function steps(c, m, k) {
 k = k || c.k;
 var st = [];
 if (k === "lecon" || k === "lecon2") {
  var cards = k === "lecon" ? m.cards1 : m.cards2;
  cards.forEach(function (x) { st.push({ k: "card", h: x[0], x: x[1], p: x[2] }); });
  pickSmart(m.qcm.filter(function (x) { return x.f === "lv" || x.sec === m.sec; }).length ? m.qcm.filter(function (x) { return x.f === "lv" || x.sec === m.sec; }) : m.qcm, 2).forEach(function (it) { st.push({ k: "qcm", it: it }); });
 }
 else if (k === "qcm") pickSmart(m.qcm, 5).forEach(function (it) { st.push({ k: "qcm", it: it }); });
 else if (k === "vf") pickSmart(vfPool(m), 6).forEach(function (it) { st.push({ k: "vf", it: it, t: Math.random() < .5 }); });
 else if (k === "mes") pickSmart(m.mes, 4).forEach(function (it) { st.push({ k: "qcm", it: it }); });
 else if (k === "trou") pickSmart(trouPool(m), 4).forEach(function (it) { st.push({ k: "trou", it: it }); });
 else if (k === "relier") st.push({ k: "relier", p: shuf(m.pairs).slice(0, 5) });
 else if (k === "ordre") { var ch = m.chrono, n = Math.min(5, ch.length), keep = shuf(ch.map(function (x, i) { return i; })).slice(0, n).sort(function (a, b) { return a - b; }); st.push({ k: "ordre", items: keep.map(function (i) { return ch[i]; }) }); }
 else if (k === "revision") { var wk = m.qcm.concat(m.mes || []).filter(function (x) { return weak(x.id); }); (wk.length >= 3 ? shuf(wk).slice(0, 6) : pickSmart(m.qcm, 5)).forEach(function (it) { st.push({ k: "qcm", it: it }); }); }
 else if (k === "defi") {
  pickSmart(m.qcm, m.mes && m.mes.length ? 5 : 7).forEach(function (it) { st.push({ k: "qcm", it: it }); });
  if (m.mes && m.mes.length) pickSmart(m.mes, 2).forEach(function (it) { st.push({ k: "qcm", it: it }); });
  var vp = vfPool(m); if (vp.length) st.push({ k: "vf", it: pickSmart(vp, 1)[0], t: Math.random() < .5 });
  st = shuf(st);
 }
 else if (k === "oral") {
  var pool = c.src === "int" ? INTERVIEW_QUESTIONS.map(function (q, i) { return { id: "in" + i, q: q.question, why: q.pourquoi, tips: q.conseils, ex: q.exemple, no: q.eviter }; }) : prefPool();
  var pick = c.rnd ? pickOral(pool, c.n) : pool.slice(c.from, c.from + c.n);
  pick.forEach(function (o) { st.push({ k: "oral", o: o }); });
 }
 else if (k === "piege") {
  var good = []; INTERVIEW_QUESTIONS.forEach(function (q) { good = good.concat(q.conseils); });
  shuf(good).slice(0, 4).map(function (t) { return { t: t, ok: true }; }).concat(shuf(PITFALLS).slice(0, 4).map(function (t) { return { t: t, ok: false }; }))
   .sort(function () { return Math.random() - .5; }).forEach(function (x) { st.push({ k: "piege", x: x }); });
 }
 else if (k === "entretien") {
  pickOral(INTERVIEW_QUESTIONS.map(function (q, i) { return { id: "in" + i, q: q.question, why: q.pourquoi, tips: q.conseils, ex: q.exemple, no: q.eviter }; }), 3)
   .concat(pickOral(prefPool(), 5)).forEach(function (o) { st.push({ k: "oral", o: o, exam: 1 }); });
  pickSmart(ITEMS.filter(function (x) { return x.kind === "mes" && (x.th === 1 || x.th === 3); }), 2).forEach(function (it) { st.push({ k: "qcm", it: it }); });
 }
 return st;
}
function prefPool() { var a = []; (typeof PREFECTURE_QUESTIONS !== "undefined" ? PREFECTURE_QUESTIONS : []).forEach(function (p) { p.questions.forEach(function (q) { a.push({ id: "pf" + hash(q.q), q: q.q, pref: p.prefecture, r: q.r, tips: q.conseil ? [q.conseil] : [] }); }); }); return a; }
function pickOral(pool, n) { return pool.map(function (o) { var s = S.oral[o.id]; return [(s === 2 ? 2 : s === 1 ? 0 : 1) + Math.random() * 1.5, o]; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, n).map(function (a) { return a[1]; }); }

function examSteps(men) {
 var out = [];
 [1, 2, 3, 4, 5].forEach(function (th) {
  var plan = EXAM_PLAN[th], nm = plan[1], nk = plan[0] - nm;
  var kpool = ITEMS.filter(function (x) { return x.kind === "qcm" && x.th === th && x.men.indexOf(men) >= 0 && (men === "nat" ? x.f !== "lv" : x.f === "cv"); });
  var mpool = ITEMS.filter(function (x) { return x.kind === "mes" && x.th === th; });
  shuf(kpool).slice(0, nk).forEach(function (it) { out.push({ k: "qcm", it: it, ex: 1 }); });
  shuf(mpool).slice(0, nm).forEach(function (it) { out.push({ k: "qcm", it: it, ex: 1 }); });
 });
 return out;
}

/* ===================== LECTEUR ===================== */
function openCase(cid) {
 var mid = cid.split("#")[0], m = MOD[mid], c = m.cases[+cid.split("#")[1]];
 var k = c.k, intro = null;
 if (k === "chance") {
  var opts = ["qcm", "vf", "mes", "relier", "ordre", "trou"].filter(function (t) { return (t !== "vf" || vfPool(m).length >= 4) && (t !== "mes" || (m.mes && m.mes.length >= 2)) && (t !== "relier" || (m.pairs && m.pairs.length >= 4)) && (t !== "ordre" || (m.chrono && m.chrono.length >= 4)) && (t !== "trou" || trouPool(m).length >= 4); });
  k = opts[Math.floor(Math.random() * opts.length)]; intro = k;
 }
 var st = k === "examen" ? examSteps(m.men) : steps(c, m, k);
 G = { c: c, m: m, k: c.k, run: k, st: st, at: 0, ok: 0, q: 0, err: 0, fails: [], rq: [], intro: intro, t0: Date.now(), oral: [] };
 if (curP && !flat(curP).some(function (x) { return S.done[x.id] !== undefined; })) track("parcours_start", { p: curP.id });
 track("case_start", { c: cid, k: k });
 show("play");
 if (k === "examen") { G.end = Date.now() + 45 * 60000; tick(); timer = setInterval(tick, 1000); }
 if (intro) dice(intro); else render();
}
function tick() { if (!G || G.run !== "examen") { clearInterval(timer); return; } var r = Math.max(0, G.end - Date.now()), el = $("clock"); if (el) el.innerHTML = IC.clock + Math.floor(r / 60000) + ":" + ("0" + Math.floor(r / 1000) % 60).slice(-2); if (!r) { clearInterval(timer); finish(); } }
function dice(k) {
 put(say("happy", "Case chance ! Je lance le dé…") + '<div class="dice"><div class="die">' + IC.chance + '</div><p>Tu tombes sur : <strong>' + TY[k][0] + '</strong></p></div>' + cont("C’est parti"));
}
function head() {
 var n = G.st.length, t = TY[G.k] || TY.qcm;
 return '<div class="pbar"><button type="button" class="iconbtn" data-a="quit" aria-label="Quitter la case">' + IC.x + '</button><div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + G.at + '"><i style="width:' + (G.at / n * 100) + '%"></i></div>' + (G.run === "examen" ? '<span class="clock" id="clock"></span>' : '<span class="pk" style="--tc:' + t[1] + '">' + t[0] + '</span>') + '</div>';
}
function put(h) { $("v-play").innerHTML = head() + '<div class="body">' + h + '</div>'; var f = $("v-play").querySelector("[data-focus]"); if (f) try { f.focus({ preventScroll: true }); } catch (e) {} if (G && G.run === "examen") tick(); }
function cont(l, cls) { return '<div class="act"><button type="button" class="ca-btn ' + (cls || "") + '" data-a="next" data-focus>' + (l || "Continuer") + '</button></div>'; }
function spk(t) { return "speechSynthesis" in window ? '<button type="button" class="spk" data-a="tts" data-t="' + esc(t) + '" aria-label="Écouter">' + IC.spk + '</button>' : ""; }
function render() {
 if (G.at >= G.st.length) return finish();
 var s = G.st[G.at]; G.s = {};
 if (s.k === "card") card(s); else if (s.k === "qcm") qcm(s); else if (s.k === "vf") vf(s); else if (s.k === "trou") trou(s);
 else if (s.k === "relier") relier(s); else if (s.k === "ordre") ordre(s); else if (s.k === "oral") oral(s, false); else if (s.k === "piege") piege(s);
}
function next() { try { speechSynthesis.cancel(); } catch (e) {} G.at++; if (G.at >= G.st.length && G.rq.length) { G.st = G.st.concat(G.rq.map(function (s) { var c = {}; for (var k in s) c[k] = s[k]; c.again = 1; return c; })); G.rq = []; } render(); }
function grade(good, s) {
 G.q++; if (good) G.ok++; else { G.err++; G.fails.push(s.it || null); if (G.k !== "defi" && G.run !== "examen" && !s.again && s.it) G.rq.push(s); }
 if (s.it) stat(s.it.id, good);
}
function srcLine(it) { return it && it.src ? '<span class="src">' + esc(it.src) + '</span>' : ""; }

function card(s) { put(say("happy", "À retenir") + '<article class="ca-card"><h3>' + esc(s.h) + spk(s.h + ". " + s.x) + '</h3><p>' + esc(s.x) + '</p><span class="src">Livret du citoyen, p. ' + s.p + '</span></article>' + cont("J’ai compris")); }
function qcm(s) { var it = s.it, o = options(it, 3); G.s.full = o.full || ""; G.s.opts = shuf([{ t: o.a, ok: true }].concat(o.d.map(function (t) { return { t: t, ok: false }; }))); drawQ(s); }
function drawQ(s) {
 var it = s.it, S2 = G.s, ex = s.ex, o = S2.opts.map(function (x, k) { var c = "ca-opt" + (S2.done && !ex && x.ok ? " is-ok" : "") + (S2.done && !ex && S2.sel === k && !x.ok ? " is-ko" : "") + (S2.done && ex && S2.sel === k ? " is-on" : ""); return '<button type="button" class="' + c + '" ' + (S2.done ? "disabled" : 'data-a="ans" data-k="' + k + '"') + '><b>' + "ABCD".charAt(k) + '</b><span>' + esc(x.t) + '</span></button>'; }).join("");
 var fb = "";
 if (S2.done && !ex) { var good = S2.opts[S2.sel].ok; fb = '<div class="ca-fb ' + (good ? "is-ok" : "is-ko") + '" role="status"><strong>' + (good ? (it.kind === "mes" ? "C’est le bon réflexe." : "Exact !") : "Pas tout à fait.") + '</strong>' + (good ? "" : '<p>Bonne réponse : ' + esc(S2.opts.filter(function (x) { return x.ok; })[0].t) + '</p>') + (S2.full ? '<p>' + esc(S2.full) + '</p>' : "") + (it.e ? '<p>' + esc(it.e) + '</p>' : "") + srcLine(it) + '</div>' + cont("Continuer", good ? "" : "red"); }
 var lead = ex ? '<div class="exn">Question ' + (G.at + 1) + ' / ' + G.st.length + ' · ' + esc(THEMES[it.th]) + (it.kind === "mes" ? " · mise en situation" : "") + '</div>' : say(S2.done ? (S2.opts[S2.sel].ok ? "happy" : "think") : "think", it.kind === "mes" ? "Mise en situation : que fais-tu ?" : (s.again ? "On la revoit une fois." : "Question de connaissance."));
 put(lead + (it.ctx ? '<div class="ctx">' + esc(it.ctx) + '</div>' : "") + '<div class="q">' + esc(it.q) + spk((it.ctx ? it.ctx + " " : "") + it.q) + '</div><div class="opts">' + o + '</div>' + fb);
}
function vf(s) { var it = s.it, o = options(it, 1); G.s.good = o.full || o.a; G.s.shown = s.t || !o.d.length ? o.a : o.d[0]; if (G.s.shown === o.a) s.t = true; drawVF(s); }
function drawVF(s) {
 var it = s.it, S2 = G.s, fb = "";
 var b = function (v, l) { var c = "ca-opt half" + (S2.done && v === s.t ? " is-ok" : "") + (S2.done && S2.sel === v && v !== s.t ? " is-ko" : ""); return '<button type="button" class="' + c + '" ' + (S2.done ? "disabled" : 'data-a="vf" data-v="' + (v ? 1 : 0) + '"') + '><span>' + l + '</span></button>'; };
 if (S2.done) { var good = S2.sel === s.t; fb = '<div class="ca-fb ' + (good ? "is-ok" : "is-ko") + '" role="status"><strong>' + (good ? "Bien vu !" : "Raté.") + '</strong><p>' + (s.t ? "C’était bien la bonne réponse." : "La bonne réponse est : " + esc(S2.good)) + '</p>' + (it.e ? '<p>' + esc(it.e) + '</p>' : "") + srcLine(it) + '</div>' + cont("Continuer", good ? "" : "red"); }
 put(say(S2.done ? (S2.sel === s.t ? "happy" : "think") : "think", "Vrai ou faux : cette réponse est-elle juste ?") + (it.ctx ? '<div class="ctx">' + esc(it.ctx) + '</div>' : "") + '<div class="q">' + esc(it.q) + '</div><div class="prop"><small>Réponse proposée</small>' + esc(S2.shown) + '</div><div class="opts row">' + b(true, "Vrai") + b(false, "Faux") + '</div>' + fb);
}
function trou(s) {
 var it = s.it, a = shortAns(it), others = options(it, 3).d.map(cut).filter(function (x) { return x && x.length <= 40 && norm(x) !== norm(a); });
 if (others.length < 3) others = others.concat(shuf(trouPool(G.m).filter(function (x) { return x !== it && norm(shortAns(x)) !== norm(a) && qkind(x) === qkind(it); }).map(shortAns))).slice(0, 3);
 G.s.ans = a; G.s.chips = shuf([a].concat(others)); G.s.txt = ""; drawT(s);
}
function drawT(s) {
 var it = s.it, S2 = G.s, fb = "";
 var ch = S2.chips.map(function (c) { return '<button type="button" class="chip-o" ' + (S2.done ? "disabled" : 'data-a="chip" data-v="' + esc(c) + '"') + '>' + esc(c) + '</button>'; }).join("");
 if (S2.done) fb = '<div class="ca-fb ' + (S2.good ? "is-ok" : "is-ko") + '" role="status"><strong>' + (S2.good ? "Exact !" : "Réponse attendue : " + esc(S2.ans)) + '</strong>' + (it.e ? '<p>' + esc(it.e) + '</p>' : "") + srcLine(it) + '</div>' + cont("Continuer", S2.good ? "" : "red");
 put(say(S2.done ? (S2.good ? "happy" : "think") : "think", "Écris la réponse. Besoin d’aide ? Touche une proposition.") + '<div class="q">' + esc(it.q) + '</div><label class="lbl" for="inp">Ta réponse</label><input id="inp" class="inp" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(S2.txt) + '" ' + (S2.done ? "disabled" : "") + '><div class="chips">' + ch + '</div>' + (S2.done ? fb : '<div class="act"><button type="button" class="ca-btn" data-a="chk" id="chk"' + (norm(S2.txt) ? "" : " disabled") + '>Vérifier</button></div>'));
 if (!S2.done) { var i = $("inp"); i.focus({ preventScroll: true }); i.setSelectionRange(i.value.length, i.value.length); i.oninput = function () { S2.txt = i.value; $("chk").disabled = !norm(i.value); }; i.onkeydown = function (e) { if (e.key === "Enter" && norm(i.value)) checkT(); }; }
}
function checkT() { var s = G.st[G.at], S2 = G.s, a = norm(S2.ans), t = norm(S2.txt); S2.done = true; S2.good = t === a || (a.length > 5 && lev(a, t) <= Math.max(1, Math.floor(a.length / 8))); grade(S2.good, s); drawT(s); }
function relier(s) { var S2 = G.s; S2.L = shuf(s.p.map(function (x, i) { return i; })); S2.R = shuf(s.p.map(function (x, i) { return i; })); S2.m = {}; S2.sel = -1; S2.err = 0; drawR(s, "Relie chaque élément à sa réponse : touche à gauche, puis à droite."); }
function drawR(s, msg, bad) {
 var S2 = G.s, n = s.p.length, cnt = Object.keys(S2.m).length, used = {}; for (var k in S2.m) used[S2.m[k]] = 1;
 var L = S2.L.map(function (i) { var m = S2.m[i] !== undefined; return '<button type="button" class="pr' + (m ? " is-ok" : "") + (S2.sel === i ? " is-on" : "") + '" ' + (m ? "disabled" : 'data-a="pl" data-k="' + i + '"') + '>' + esc(s.p[i][0]) + '</button>'; }).join("");
 var R = S2.R.map(function (i) { var m = used[i]; return '<button type="button" class="pr' + (m ? " is-ok" : "") + (bad === i ? " shake" : "") + '" ' + (m ? "disabled" : 'data-a="prr" data-k="' + i + '"') + '>' + esc(s.p[i][1]) + '</button>'; }).join("");
 put(say(cnt === n ? "happy" : "think", msg) + '<div class="pairs"><div>' + L + '</div><div>' + R + '</div></div>' + (cnt === n ? cont() : ""));
}
function ordre(s) { var S2 = G.s; S2.pool = shuf(s.items.map(function (x, i) { return i; })); if (S2.pool.every(function (v, i) { return v === i; })) S2.pool.reverse(); S2.placed = []; drawO(s, "Touche les événements du plus ancien au plus récent."); }
function drawO(s, msg, bad) {
 var S2 = G.s, fin = S2.placed.length === s.items.length;
 var sl = s.items.map(function (x, i) { return '<li class="slot' + (S2.placed[i] !== undefined ? " is-ok" : "") + '"><span class="sn">' + (i + 1) + '</span><span>' + (S2.placed[i] !== undefined ? esc(s.items[i]) : "…") + '</span></li>'; }).join("");
 var pool = S2.pool.filter(function (v) { return S2.placed.indexOf(v) < 0; }).map(function (v) { return '<button type="button" class="ca-opt' + (bad === v ? " shake" : "") + '" data-a="ord" data-k="' + v + '"><span>' + esc(s.items[v].replace(/\s*\([^)]*\)\s*$/, "")) + '</span></button>'; }).join("");
 put(say(fin ? "happy" : "think", msg) + '<ol class="slots">' + sl + '</ol>' + (fin ? cont() : '<div class="opts">' + pool + '</div>'));
}
function oral(s, shown) {
 var o = s.o, tips = "";
 if (shown) {
  tips = '<div class="ca-fb is-ok"><strong>' + (o.why ? "Ce que l’agent cherche" : "Ce qu’on attend") + '</strong><p>' + esc(o.why || o.r || "") + '</p>' + (o.tips && o.tips.length ? '<strong>Conseils</strong><ul>' + o.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>' : "") + (o.ex && o.ex.length ? '<strong>Exemple de réponse</strong><p class="exq">' + esc(o.ex[Math.floor(Math.random() * o.ex.length)]) + '</p>' : "") + (o.no && o.no.length ? '<strong>À éviter</strong><ul>' + o.no.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>' : "") + '</div><div class="act"><button type="button" class="ca-btn" data-a="oralok" data-focus>Je maîtrise</button><button type="button" class="ca-btn alt" data-a="oralko">À retravailler</button></div>';
 }
 put(say("think", s.exam ? "Entretien blanc : l’agent te pose la question. Réponds à voix haute, en phrases complètes." : "Réponds à voix haute, comme devant l’agent, pendant 30 secondes à 1 minute.") + '<div class="ca-card"><span class="k">' + (o.pref ? "Posée à " + esc(o.pref) : "Question d’entretien") + '</span><p class="q">' + esc(o.q) + spk(o.q) + '</p></div>' + (shown ? tips : '<div class="act"><button type="button" class="ca-btn" data-a="tips" data-focus>J’ai répondu, voir les conseils</button></div>'));
}
function piege(s) {
 var x = s.x, S2 = G.s, fb = "";
 var b = function (v, l) { var c = "ca-opt half" + (S2.done && v === x.ok ? " is-ok" : "") + (S2.done && S2.sel === v && v !== x.ok ? " is-ko" : ""); return '<button type="button" class="' + c + '" ' + (S2.done ? "disabled" : 'data-a="pg" data-v="' + (v ? 1 : 0) + '"') + '><span>' + l + '</span></button>'; };
 if (S2.done) { var g = S2.sel === x.ok; fb = '<div class="ca-fb ' + (g ? "is-ok" : "is-ko") + '"><strong>' + (g ? "Bien vu !" : "Attention.") + '</strong><p>' + (x.ok ? "C’est un bon réflexe pour l’entretien." : "C’est une erreur fréquente à éviter le jour J.") + '</p></div>' + cont("Continuer", g ? "" : "red"); }
 put(say("think", "Bon réflexe ou piège à éviter pendant l’entretien ?") + '<div class="prop">' + esc(x.t) + '</div><div class="opts row">' + b(true, "Bon réflexe") + b(false, "Piège") + '</div>' + fb);
}

/* ---------- Fin de case ---------- */
function finish() {
 clearInterval(timer);
 var c = G.c, m = G.m, k = G.k, h, gain = 0; markDay();
 if (G.solo) { S.xp += 5; save(S); top(); $("v-play").innerHTML = '<div class="end">' + cap(G.err ? "think" : "happy", 120) + '<h2>Révision terminée</h2><p>' + G.ok + ' bonne' + (G.ok > 1 ? "s" : "") + ' réponse' + (G.ok > 1 ? "s" : "") + ' sur ' + G.q + '. Une question sort de ta liste quand tu la réussis plus souvent que tu ne la rates.</p><div class="act"><button type="button" class="ca-btn" data-a="board" data-focus>Terminer</button></div></div>'; return; }
 var first = S.done[c.id] === undefined;
 var uniq = []; G.fails.forEach(function (it) { if (it && uniq.indexOf(it) < 0) uniq.push(it); });
 var rev = uniq.length ? '<div class="ca-fb is-ko"><strong>À revoir</strong><ul>' + uniq.slice(0, 12).map(function (it) { return '<li><strong>' + esc(it.q) + '</strong><br>' + esc(it.a) + (it.src ? ' <span class="src">' + esc(it.src) + '</span>' : "") + '</li>'; }).join("") + '</ul></div>' : "";
 if (k === "examen") {
  var by = {}; G.st.forEach(function (s, i) { var t = s.it.th; by[t] = by[t] || [0, 0]; by[t][1]++; if (s.res) by[t][0]++; });
  var ok = G.ok, pass = ok >= 32;
  S.exams.push({ m: m.men, s: ok, d: new Date().toLocaleDateString("fr-FR") }); S.exams = S.exams.slice(-30);
  track("examen_blanc_fin", { res: (pass ? "reussi" : "rate"), s: ok });
  if (pass && window.capAvis) window.capAvis("examen");
  if (first || pass) S.done[c.id] = pass ? (ok >= 36 ? 3 : 2) : (S.done[c.id] || 1);
  gain = first ? 60 : 20; if (pass && m.cases.every(function (x) { return S.done[x.id] >= 2; })) S.stamp[m.id] = S.stamp[m.id] || new Date().toLocaleDateString("fr-FR");
  h = '<div class="end">' + cap(pass ? "happy" : "think", 120) + '<h2>' + ok + ' / 40</h2><p>' + (pass ? "Examen réussi ! Il fallait 32 bonnes réponses." : "Pas encore : il faut 32 bonnes réponses sur 40. Continue les thèmes où tu perds des points.") + '</p><div class="bars">' + [1, 2, 3, 4, 5].map(function (t) { var b = by[t] || [0, 0]; return '<div class="brow"><span>' + esc(THEMES[t]) + '</span><span class="bar"><i style="width:' + (b[1] ? b[0] / b[1] * 100 : 0) + '%"></i></span><b>' + b[0] + '/' + b[1] + '</b></div>'; }).join("") + '</div>' + rev + '<div class="act"><button type="button" class="ca-btn" data-a="board" data-focus>Retour au plateau</button><button type="button" class="ca-btn alt" data-a="again">Nouvel examen</button></div></div>';
 } else if (k === "defi") {
  var pass2 = G.q && G.ok / G.q >= .8;
  if (pass2) { if (!S.stamp[m.id]) { track("module_valide", { m: m.id }); if (window.capAvis) window.capAvis("module"); } S.done[c.id] = G.err === 0 ? 3 : G.err === 1 ? 2 : 1; S.stamp[m.id] = S.stamp[m.id] || new Date().toLocaleDateString("fr-FR"); gain = first ? 40 : 10; }
  h = '<div class="end">' + cap(pass2 ? "happy" : "think", 120) + '<h2>' + (pass2 ? "Module validé !" : "Presque…") + '</h2><p>' + G.ok + ' bonne' + (G.ok > 1 ? "s" : "") + ' réponse' + (G.ok > 1 ? "s" : "") + ' sur ' + G.q + '. ' + (pass2 ? "Comme à l’examen, il fallait 80 %. Tu gagnes le tampon du module." : "Il faut 80 % de bonnes réponses, comme à l’examen. Revois les cases du module et retente.") + '</p>' + (pass2 ? '<span class="bigstamp">' + IC.ok + '</span>' : "") + rev + nextBtns(pass2) + '</div>';
 } else {
  var graded = G.q > 0, st2 = graded ? (G.err === 0 ? 3 : G.err <= 2 ? 2 : 1) : (G.oral.length ? (G.oral.filter(Boolean).length === G.oral.length ? 3 : 2) : 0);
  if (first || st2 > (S.done[c.id] || 0)) S.done[c.id] = st2; gain = first ? 15 : 5;
  if (k === "entretien") { var nOk = G.oral.filter(Boolean).length; h = '<div class="end">' + cap(nOk >= 6 ? "happy" : "think", 120) + '<h2>Entretien terminé</h2><p>Tu maîtrises ' + nOk + ' question' + (nOk > 1 ? "s" : "") + ' orale' + (nOk > 1 ? "s" : "") + ' sur ' + G.oral.length + ' et ' + G.ok + ' mise' + (G.ok > 1 ? "s" : "") + ' en situation sur ' + G.q + '.' + (nOk >= 6 && G.ok === G.q ? " Tu es prêt pour le jour J !" : " Retravaille les questions marquées, puis refais un entretien blanc.") + '</p>' + rev + nextBtns(true) + '</div>'; }
  else h = '<div class="end">' + cap("happy", 120) + '<h2>Case réussie !</h2>' + (st2 ? stars(st2, true) : "") + '<p>' + (graded ? (st2 === 3 ? "Sans faute, bravo !" : st2 === 2 ? "Très bien, presque parfait." : "C’est validé. Refais la case pour gagner plus d’étoiles.") : "Une case de plus sur ton plateau.") + (gain ? " +" + gain + " XP" : "") + '</p>' + rev + nextBtns(true) + '</div>';
 }
 S.xp += gain; save(S); top(); track("case_end", { c: c.id, ok: G.ok, q: G.q });
 $("v-play").innerHTML = h; var f = $("v-play").querySelector("[data-focus]"); if (f) f.focus();
 if (curP && finalDone(curP) && !S["fin_" + curP.id]) { S["fin_" + curP.id] = 1; save(S); $("v-play").querySelector(".end").insertAdjacentHTML("afterbegin", '<div class="ca-fb is-ok final"><strong>Parcours « ' + esc(curP.t) + ' » terminé !</strong><p>' + (curP.id === "nat" ? "Tu as parcouru tout le Livret, l’examen civique et l’entretien. Tu es prêt pour ton entretien de naturalisation." : "Toutes les cases sont faites. Tu peux refaire les cases pour améliorer tes étoiles.") + '</p></div>'); }
}
function finalDone(p) { return casesOf(p).every(function (c) { return S.done[c.id] !== undefined; }); }
function nextBtns(ok) {
 var nx = null;
 if (curP && ok) { var list = flat(curP); for (var i = 0; i < list.length; i++) if (list[i].id === G.c.id) { nx = list[i + 1]; break; } }
 return '<div class="act">' + (nx ? '<button type="button" class="ca-btn" data-a="go" data-c="' + nx.id + '" data-focus>Case suivante</button><button type="button" class="ca-btn alt" data-a="board">Plateau</button>' : '<button type="button" class="ca-btn" data-a="board" data-focus>Retour au plateau</button>') + (ok ? "" : '<button type="button" class="ca-btn alt" data-a="again">Réessayer</button>') + '</div>';
}

/* ===================== RÉVISIONS & PROGRÈS ===================== */
function revisions() {
 var wk = ITEMS.filter(function (x) { return weak(x.id); }), byTh = {};
 wk.forEach(function (x) { byTh[x.th] = (byTh[x.th] || 0) + 1; });
 var h = '<h1 class="h1">Révisions</h1>' + say(wk.length ? "think" : "happy", wk.length ? "Tu as <strong>" + wk.length + " question" + (wk.length > 1 ? "s" : "") + "</strong> à retravailler. Une session de 10, c’est 5 minutes." : "Rien à revoir pour l’instant. Les questions ratées sur le plateau arriveront ici.");
 if (wk.length) { h += '<div class="act"><button type="button" class="ca-btn" data-a="revgo">Lancer une révision</button></div><div class="bars">' + [1, 2, 3, 4, 5].map(function (t) { return '<div class="brow"><span>' + esc(THEMES[t]) + '</span><b>' + (byTh[t] || 0) + '</b></div>'; }).join("") + '</div>'; }
 var or = Object.keys(S.oral).filter(function (k) { return S.oral[k] === 1; }).length;
 if (or) h += '<p class="small">' + or + ' question' + (or > 1 ? "s" : "") + ' d’entretien marquée' + (or > 1 ? "s" : "") + ' « à retravailler » : elles reviendront en priorité dans les cases Oral.</p>';
 $("v-rev").innerHTML = h;
}
function progres() {
 var by = {}; ITEMS.forEach(function (x) { var s = S.it[x.id]; if (!s) return; by[x.th] = by[x.th] || [0, 0]; by[x.th][0] += s[0]; by[x.th][1] += s[0] + s[1]; });
 var h = '<h1 class="h1">Mes progrès</h1><div class="kpis"><div><b>' + S.xp + '</b><span>XP</span></div><div><b>' + streak() + '</b><span>jours de suite</span></div><div><b>' + Object.keys(S.done).length + '</b><span>cases faites</span></div><div><b>' + Object.keys(S.stamp).length + '</b><span>tampons</span></div></div>';
 h += '<h2 class="h2">Réussite par thème</h2><div class="bars">' + [1, 2, 3, 4, 5].map(function (t) { var b = by[t] || [0, 0], p = b[1] ? Math.round(b[0] / b[1] * 100) : 0; return '<div class="brow"><span>' + esc(THEMES[t]) + '</span><span class="bar"><i style="width:' + p + '%"></i></span><b>' + (b[1] ? p + " %" : "—") + '</b></div>'; }).join("") + '</div>';
 h += '<h2 class="h2">Examens blancs</h2>' + (S.exams.length ? '<ul class="exl">' + S.exams.slice().reverse().map(function (e) { return '<li><span>' + esc(e.d) + ' · ' + esc(MENTIONS[e.m] || e.m) + '</span><b class="' + (e.s >= 32 ? "okc" : "koc") + '">' + e.s + '/40</b></li>'; }).join("") + '</ul>' : '<p class="small">Aucun examen blanc pour l’instant.</p>');
 h += '<h2 class="h2">Mes données</h2><p class="small">Ta progression reste sur cet appareil. Copie-la pour la sauvegarder ou la transférer.</p><div class="act"><button type="button" class="ca-btn alt" data-a="exp">Copier ma progression</button><button type="button" class="ca-btn alt" data-a="imp">Coller une progression</button><button type="button" class="ca-btn alt" data-a="rst">Tout effacer</button></div><div id="iobox"></div>';
 $("v-prog").innerHTML = h;
}
function revSession() {
 var wk = shuf(ITEMS.filter(function (x) { return weak(x.id); })).slice(0, 10);
 G = { c: { id: "rev" }, m: { qcm: wk, mes: [] }, k: "revision", run: "revision", st: wk.map(function (it) { return { k: "qcm", it: it }; }), at: 0, ok: 0, q: 0, err: 0, fails: [], rq: [], oral: [], solo: 1 };
 show("play"); render();
}

/* ===================== ÉVÉNEMENTS ===================== */
document.addEventListener("click", function (e) {
 var b = e.target.closest("button,[data-a]"); if (!b || !ROOT.contains(b)) return;
 if (b.dataset.p) return board(b.dataset.p);
 if (b.classList.contains("tile") && !b.disabled) return openCase(b.dataset.c);
 if (b.classList.contains("tab")) { var v = b.dataset.go; if (v === "home") { home(); show("home"); } if (v === "rev") { revisions(); show("rev"); } if (v === "prog") { progres(); show("prog"); } return; }
 var a = b.dataset.a; if (!a) return;
 var s = G && G.st[G.at], S2 = G && G.s;
 switch (a) {
  case "home": home(); show("home"); return;
  case "unl": S.unl[curP.id] = 1; save(S); board(curP.id); return;
  case "quit": clearInterval(timer); if (G && G.solo) { G = null; revisions(); show("rev"); } else board(curP ? curP.id : "nat"); return;
  case "board": if (G && G.solo) { revisions(); show("rev"); } else board(curP.id); return;
  case "go": return openCase(b.dataset.c);
  case "again": return openCase(G.c.id);
  case "next": return G.intro && G.at === 0 && !G.started ? (G.started = 1, render()) : next();
  case "tts": try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(b.dataset.t); u.lang = "fr-FR"; u.rate = .95; speechSynthesis.speak(u); } catch (err) {} return;
  case "ans": if (S2.done) return; S2.done = true; S2.sel = +b.dataset.k; s.res = S2.opts[S2.sel].ok; grade(s.res, s); if (s.ex) { G.at++; render(); } else drawQ(s); return;
  case "vf": if (S2.done) return; S2.done = true; S2.sel = b.dataset.v === "1"; grade(S2.sel === s.t, s); drawVF(s); return;
  case "pg": if (S2.done) return; S2.done = true; S2.sel = b.dataset.v === "1"; grade(S2.sel === s.x.ok, s); piege(s); return;
  case "chip": S2.txt = b.dataset.v; drawT(s); return;
  case "chk": return checkT();
  case "pl": S2.sel = +b.dataset.k; return drawR(s, "Maintenant, touche la bonne réponse à droite.");
  case "prr": { var k = +b.dataset.k; if (S2.sel < 0) return drawR(s, "Commence par un élément à gauche."); if (S2.sel === k) { S2.m[k] = k; S2.sel = -1; if (Object.keys(S2.m).length === s.p.length) { G.q++; if (!S2.err) G.ok++; else G.err += Math.min(S2.err, 2); } return drawR(s, Object.keys(S2.m).length === s.p.length ? "Bravo, tout est relié !" : "Exact ! Suivant."); } S2.err++; S2.sel = -1; return drawR(s, "Ce n’est pas ça, essaie encore.", k); }
  case "ord": { var v = +b.dataset.k; if (v === S2.placed.length) { S2.placed.push(v); if (S2.placed.length === s.items.length) { G.q++; if (!S2.err) G.ok++; else G.err += Math.min(S2.err, 2); } return drawO(s, S2.placed.length === s.items.length ? "Parfait, tout est dans l’ordre !" : "Bien vu. Et ensuite ?"); } S2.err = (S2.err || 0) + 1; return drawO(s, "Pas encore : cherche ce qui vient avant.", v); }
  case "tips": return oral(s, true);
  case "oralok": S.oral[s.o.id] = 2; G.oral.push(true); save(S); return next();
  case "oralko": S.oral[s.o.id] = 1; G.oral.push(false); G.fails.push({ q: s.o.q, a: "Question d’entretien à retravailler à l’oral" }); save(S); return next();
  case "revgo": return revSession();
  case "exp": { var t = JSON.stringify(S); $("iobox").innerHTML = '<textarea class="io" readonly rows="4">' + esc(t) + '</textarea>'; try { navigator.clipboard.writeText(t).then(function () { $("iobox").insertAdjacentHTML("beforeend", '<p class="small">Copié dans le presse-papiers.</p>'); }); } catch (err) {} return; }
  case "imp": $("iobox").innerHTML = '<textarea class="io" id="iot" rows="4" placeholder="Colle ici ta progression"></textarea><div class="act"><button type="button" class="ca-btn" data-a="impok">Importer</button></div>'; return;
  case "impok": try { var d = JSON.parse($("iot").value); if (!d || typeof d !== "object" || !d.done) throw 0; S = load(); for (var kk in d) S[kk] = d[kk]; save(S); progres(); top(); } catch (err) { $("iobox").insertAdjacentHTML("beforeend", '<p class="small koc">Ce texte n’est pas une progression valide.</p>'); } return;
  case "rst": $("iobox").innerHTML = '<p class="small">Effacer toute ta progression ? C’est définitif.</p><div class="act"><button type="button" class="ca-btn red" data-a="rstok">Oui, tout effacer</button></div>'; return;
  case "rstok": S = blank(); save(S); progres(); top(); return;
 }
});
document.addEventListener("keydown", function (e) {
 if (view !== "play" || e.ctrlKey || e.metaKey || e.altKey || (e.target && e.target.tagName === "INPUT")) return;
 var n = "1234".indexOf(e.key); if (n < 0) n = "abcd".indexOf(e.key.toLowerCase());
 if (n >= 0) { var o = $("v-play").querySelectorAll('.opts [data-a]'); if (o[n]) o[n].click(); }
});

/* ===================== DÉMARRAGE ===================== */
buildBank(); buildModules();
try { localStorage.setItem("cap_app_meta2", JSON.stringify(PARCOURS.map(function (p) { var mods = []; p.groups.forEach(function (g) { mods = mods.concat(g.mods); }); return { id: p.id, mods: mods, n: mods.reduce(function (a, id) { return a + (MOD[id] ? MOD[id].cases.length : 0); }, 0) }; }))); } catch (e) {}
try { localStorage.setItem("cap_app_meta", JSON.stringify(PARCOURS[0].groups.map(function (g) { return { t: g.t, m: g.mods, n: g.mods.reduce(function (a, id) { return a + (MOD[id] ? MOD[id].cases.length : 0); }, 0) }; }))); } catch (e) {}
window.CAP = { ITEMS: ITEMS, MOD: MOD, S: function () { return S; }, options: options, vfPool: vfPool, qkind: qkind };
var start = (location.hash || "").slice(1);
if (PARCOURS.some(function (p) { return p.id === start; })) board(start); else { home(); show("home"); }
})();
