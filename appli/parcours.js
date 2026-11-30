/* =====================================================================
   PARCOURS.JS — Le catalogue des parcours (comme les « cours » de Coddy)
   Un parcours = une suite de modules. Un module = un plateau de cases.
   Les modules sont partagés : un chapitre fait dans « Livret du citoyen »
   est aussi validé dans « Naturalisation ».

   Types de modules :
     lv-<section>      chapitre du Livret (voir LIVRET_ORDRE dans lecons.js)
     ex-<mention>-<1..5>  entraînement examen civique par thème (mention : nat, csp, cr)
     ex-<mention>-blanc   examens blancs (40 questions, 45 min)
     en-motiv, en-valeurs, en-pref, en-blanc   entretien de naturalisation
   ===================================================================== */

var PARCOURS = [
 { id: "nat", t: "Naturalisation", s: "Le parcours complet",
   d: "Tout le Livret du citoyen, l’entraînement à l’examen civique et la préparation de l’entretien en préfecture. À la fin, tu es prêt pour ton entretien.",
   c: "#0d2b5e", ic: "flag", tag: "Recommandé",
   groups: [
    { t: "Étape 1 · Le Livret du citoyen", mods: LIVRET_ORDRE.map(function (s) { return "lv-" + s; }) },
    { t: "Étape 2 · L’examen civique", mods: ["ex-nat-1", "ex-nat-2", "ex-nat-3", "ex-nat-4", "ex-nat-5", "ex-nat-blanc"] },
    { t: "Étape 3 · L’entretien", mods: ["en-motiv", "en-valeurs", "en-pref", "en-blanc"] }
   ] },
 { id: "livret", t: "Livret du citoyen", s: "Édition mai 2026",
   d: "Les 5 parties du livret officiel, chapitre par chapitre : leçons, quiz, mises en situation et mini-jeux.",
   c: "#1f4fa8", ic: "book",
   groups: [
    { t: "Partie 1 · Principes et valeurs", mods: ["lv-1a", "lv-1b"] },
    { t: "Partie 2 · Institutions", mods: ["lv-2a", "lv-2b", "lv-2c"] },
    { t: "Partie 3 · Droits et devoirs", mods: ["lv-3a", "lv-3b", "lv-an"] },
    { t: "Partie 4 · Histoire, géographie, culture", mods: ["lv-4a", "lv-4p", "lv-4b", "lv-4c"] },
    { t: "Partie 5 · Vivre en France", mods: ["lv-5a", "lv-5b", "lv-5c"] }
   ] },
 { id: "exnat", t: "Examen civique", s: "Mention naturalisation",
   d: "Les 5 thèmes officiels, les mises en situation et des examens blancs au format réel : 40 questions, 45 minutes, 32 bonnes réponses.",
   c: "#c1121f", ic: "target",
   groups: [{ t: "Thèmes et examens blancs", mods: ["ex-nat-1", "ex-nat-2", "ex-nat-3", "ex-nat-4", "ex-nat-5", "ex-nat-blanc"] }] },
 { id: "excsp", t: "Examen civique CSP", s: "Carte de séjour pluriannuelle",
   d: "Entraînement sur la liste officielle de questions CSP, thème par thème, jusqu’à l’examen blanc.",
   c: "#0c8599", ic: "card",
   groups: [{ t: "Thèmes et examens blancs", mods: ["ex-csp-1", "ex-csp-2", "ex-csp-3", "ex-csp-4", "ex-csp-5", "ex-csp-blanc"] }] },
 { id: "excr", t: "Examen civique CR", s: "Carte de résident",
   d: "Entraînement sur la liste officielle de questions CR, thème par thème, jusqu’à l’examen blanc.",
   c: "#7048e8", ic: "card",
   groups: [{ t: "Thèmes et examens blancs", mods: ["ex-cr-1", "ex-cr-2", "ex-cr-3", "ex-cr-4", "ex-cr-5", "ex-cr-blanc"] }] },
 { id: "entretien", t: "Entretien", s: "En préfecture",
   d: "Les questions incontournables, les questions de valeurs, celles posées en préfecture et des entretiens blancs à l’oral.",
   c: "#e67700", ic: "mic",
   groups: [{ t: "Préparer l’entretien", mods: ["en-motiv", "en-valeurs", "en-pref", "en-blanc"] }] }
];

var MENTIONS = { nat: "Naturalisation", csp: "Carte de séjour pluriannuelle", cr: "Carte de résident" };
