/* ACCUEIL.JS — Guidage de la page d'accueil (sans charger le moteur de l'appli)
   1. « Que préparez-vous ? » : choix d'un objectif, mémorisé (localStorage cap_goal).
   2. « Votre prochaine étape » : une carte avec un seul bouton principal, adaptée à l'objectif.
   3. Cadran et étapes du parcours de naturalisation.
   La progression est lue dans cap_app_v1 ; les totaux viennent de appli/moteur.js (cap_app_meta2). */
(function () {
  var GOALS = {
    nat: { label: "La naturalisation", sub: "Livret du citoyen, examen civique et entretien", p: "nat",
      lead: "Votre parcours complet, case par case : le Livret du citoyen, puis l’examen civique, puis l’entretien.",
      more: [["test-nationalite-francaise.html", "Faire un test de niveau"], ["entretien-naturalisation.html", "Voir les questions d’entretien"]] },
    csp: { label: "L’examen civique CSP", sub: "Carte de séjour pluriannuelle", p: "excsp",
      lead: "Les 5 thèmes de la liste officielle CSP, puis des examens blancs de 40 questions.",
      more: [["quiz-examen-civique.html", "Simulation de 40 questions"], ["examen-civique-csp.html", "Liste officielle des questions CSP"]] },
    cr: { label: "L’examen civique CR", sub: "Carte de résident", p: "excr",
      lead: "Les 5 thèmes de la liste officielle CR, puis des examens blancs de 40 questions.",
      more: [["quiz-examen-civique.html", "Simulation de 40 questions"], ["examen-civique-cr.html", "Liste officielle des questions CR"]] },
    entretien: { label: "Mon entretien approche", sub: "Entretien de naturalisation en préfecture", p: "entretien",
      lead: "Les questions incontournables, les questions de valeurs et des entretiens blancs à l’oral.",
      more: [["jour-j.html", "Indiquer la date de mon entretien"], ["questions-par-prefecture.html", "Questions posées par préfecture"]] }
  };
  var TOTALS = { nat: 195, livret: 130, exnat: 48, excsp: 48, excr: 48, entretien: 17 };
  var PREFIX = { nat: null, livret: ["lv-"], exnat: ["ex-nat-"], excsp: ["ex-csp-"], excr: ["ex-cr-"], entretien: ["en-"] };
  var NAT_STEPS = [
    { t: "Le Livret du citoyen", s: "15 chapitres en leçons, quiz et mises en situation", p: "lv-", n: 130 },
    { t: "L’examen civique", s: "5 thèmes officiels et examens blancs de 40 questions", p: "ex-nat-", n: 48 },
    { t: "L’entretien", s: "Questions orales, valeurs et entretiens blancs", p: "en-", n: 17 }
  ];
  function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null"); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function track(n, o) { try { if (window.trackEvent) window.trackEvent(n, o || {}); } catch (e) {} }
  function doneIds() { var S = ls("cap_app_v1"); return S && S.done ? Object.keys(S.done) : []; }
  function progress(pid) {
    var meta = ls("cap_app_meta2"), m = meta && meta.filter(function (x) { return x.id === pid; })[0], ids = doneIds();
    var inP = m ? function (mod) { return m.mods.indexOf(mod) >= 0; } : function (mod) { var p = PREFIX[pid]; return !p || p.some(function (x) { return mod.indexOf(x) === 0; }); };
    var k = ids.filter(function (id) { return inP(id.split("#")[0]); }).length, n = m && m.n ? m.n : TOTALS[pid];
    return { k: Math.min(k, n), n: n };
  }

  /* ---------- 1 et 2 : objectif et prochaine étape ---------- */
  function goalBox() {
    var box = document.getElementById("goal-box"); if (!box) return;
    var g = ls("cap_goal"), G = g && GOALS[g];
    if (!G) {
      box.className = "goal goal-ask";
      box.innerHTML = '<div class="goal-hd"><span class="goal-k">Bienvenue</span><h2 id="goal-t">Que préparez-vous ?</h2><p>Choisissez votre objectif : on vous montre par où commencer, étape par étape.</p></div>' +
        '<div class="goal-opts" role="group" aria-labelledby="goal-t">' + Object.keys(GOALS).map(function (k) {
          return '<button type="button" class="goal-opt" data-goal="' + k + '"><strong>' + esc(GOALS[k].label) + '</strong><small>' + esc(GOALS[k].sub) + '</small></button>';
        }).join("") + '</div>';
      return;
    }
    var pr = progress(G.p), pct = pr.n ? Math.round(pr.k / pr.n * 100) : 0;
    var btn = pr.k ? (pr.k >= pr.n ? "Revoir mon parcours" : "Continuer mon parcours") : "Commencer mon parcours";
    var where = "";
    if (G.p === "nat") { var acc = 0, ids = doneIds(); for (var i = 0; i < NAT_STEPS.length; i++) { var st = NAT_STEPS[i], k = ids.filter(function (id) { return id.indexOf(st.p) === 0; }).length; if (k < st.n) { where = "Étape " + (i + 1) + " sur 3 · " + st.t; break; } } }
    box.className = "goal goal-next";
    box.innerHTML = '<div class="goal-hd"><span class="goal-k">Votre objectif · ' + esc(G.label) + ' <button type="button" class="goal-chg" data-goal-reset="1">Changer</button></span><h2>' + (pr.k ? "Votre prochaine étape" : "Par où commencer") + '</h2><p>' + esc(where ? where + ". " + G.lead : G.lead) + '</p></div>' +
      '<div class="goal-prog" aria-label="' + pr.k + ' cases faites sur ' + pr.n + '"><span class="goal-bar"><i style="width:' + pct + '%"></i></span><span>' + pr.k + ' / ' + pr.n + ' cases</span></div>' +
      '<a class="goal-go" href="parcours-naturalisation.html#' + G.p + '" data-track="goal_continue">' + btn + ' →</a>' +
      '<div class="goal-more">' + G.more.map(function (m) { return '<a href="' + m[0] + '">' + esc(m[1]) + '</a>'; }).join("") + '</div>';
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-goal],[data-goal-reset],[data-track]"); if (!b) return;
    if (b.hasAttribute("data-goal")) { ls("cap_goal", b.getAttribute("data-goal")); track("goal_select", { goal: b.getAttribute("data-goal") }); goalBox(); var go = document.querySelector("#goal-box .goal-go"); if (go) go.focus(); }
    else if (b.hasAttribute("data-goal-reset")) { try { localStorage.removeItem("cap_goal"); } catch (er) {} goalBox(); }
    else track(b.getAttribute("data-track"), { goal: ls("cap_goal") || "" });
  });

  /* ---------- 3 : cadran et étapes du parcours ---------- */
  function route() {
    var dial = document.getElementById("hero-dial"); if (!dial) return;
    var ids = doneIds(), meta = ls("cap_app_meta");
    var G = NAT_STEPS.map(function (d, i) {
      var m = meta && meta[i], n = m && m.n ? m.n : d.n;
      var k = ids.filter(function (id) { var mod = id.split("#")[0]; return m && m.m ? m.m.indexOf(mod) >= 0 : mod.indexOf(d.p) === 0; }).length;
      return { t: d.t, s: d.s, n: n, k: Math.min(k, n) };
    });
    var tot = 0, fait = 0, cur = -1;
    G.forEach(function (g, i) { tot += g.n; fait += g.k; if (cur < 0 && g.k < g.n) cur = i; });
    var R = 62, C = 2 * Math.PI * R, off = C * (1 - (tot ? fait / tot : 0));
    dial.innerHTML = '<svg width="168" height="168" viewBox="0 0 150 150" role="img" aria-label="Parcours : ' + fait + ' cases faites sur ' + tot + '"><circle cx="75" cy="75" r="' + R + '" fill="none" style="stroke:var(--c-todo)" stroke-width="14"/><circle cx="75" cy="75" r="' + R + '" fill="none" style="stroke:var(--c-ok)" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (fait ? off.toFixed(1) : C.toFixed(1)) + '" transform="rotate(-90 75 75)"/><text x="75" y="80" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="40" style="fill:var(--text)">' + fait + '</text><text x="75" y="102" text-anchor="middle" font-family="Figtree,Arial,sans-serif" font-size="12" style="fill:var(--text-3)">cases sur ' + tot + '</text></svg><div class="hd-cap">Mon parcours</div>';
    var segs = document.getElementById("hr-segs"), list = document.getElementById("hr-list"), go = document.getElementById("hr-go");
    if (segs) segs.innerHTML = G.map(function (g, i) { return '<i class="' + (g.k >= g.n ? "ok" : (i === cur ? "cur" : "")) + '"></i>'; }).join("");
    if (list) list.innerHTML = G.map(function (g, i) {
      var c = g.k >= g.n ? "ok" : (i === cur ? "cur" : "");
      return '<li class="' + c + '"><a href="parcours-naturalisation.html#nat"><span class="hr-dot">' + (g.k >= g.n ? "✓" : (i + 1)) + '</span><span class="hr-t"><strong>' + g.t + '</strong><small>' + g.s + ' · ' + g.k + '/' + g.n + ' cases</small></span><span class="hr-chip">' + (g.k >= g.n ? "Validé" : (i === cur ? (g.k ? "En cours" : "À commencer") : "À faire")) + '</span></a></li>';
    }).join("");
    if (go) { go.textContent = fait >= tot ? "Revoir mon parcours" : (fait ? "Continuer mon parcours" : "Commencer le parcours"); go.setAttribute("href", "parcours-naturalisation.html#nat"); }
  }
  function run() { goalBox(); route(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
