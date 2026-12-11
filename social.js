/* Cap Naturalisation : invitation à suivre la page Instagram
   - bande défilante permanente en haut du contenu de chaque page
   - message « Suivez-nous sur Instagram » (affiché une fois, rappel après 21 jours)
   Fichier autonome : styles injectés, aucune dépendance. */
/* Mesure d'audience sans cookie (GoatCounter), exemptée de consentement :
   pages vues + quelques événements anonymes (quiz, parcours). Aucun cookie, aucune donnée personnelle.
   Pour ne plus être compté : bouton dans les mentions légales (localStorage « skipgc »). */
(function () {
  'use strict';
  var GC_CODE = 'capnaturalisation';   // nom du compte GoatCounter (ex. « capnaturalisation »)
  var queue = [];
  function off() {
    try { if (localStorage.getItem('skipgc') === 't') return true; } catch (e) {}
    return !GC_CODE || GC_CODE.indexOf('A_REMPLIR') > -1 || location.hostname !== 'cap-naturalisation.fr';
  }
  function send(name) {
    var gc = window.goatcounter;
    if (gc && gc.count) gc.count({ path: 'evt/' + name, title: name, event: true });
    else queue.push(name);
  }
  window.capEvent = function (name) { if (!off()) send(name); };
  if (off()) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + GC_CODE + '.goatcounter.com/count');
  s.onload = function () { var q = queue; queue = []; q.forEach(send); };
  (document.head || document.documentElement).appendChild(s);
})();

/* Avis des utilisateurs : note en étoiles directement dans le site (1 clic), puis un mot facultatif.
   Affichée aux moments de réussite (examen blanc réussi, module validé, quiz ≥ 80 %), puis au retour
   quelques semaines après. Les réponses partent dans le Google Forms (une seule réponse par avis).
   Une seule fois par session ; « Plus tard » = pas avant 14 jours ; avis envoyé = plus jamais. */
(function () {
  'use strict';
  var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfl4qwAHJAb1NtKptno8hDg8awD9H5pT-ZP1Ku0gnUteLF5pg/formResponse';
  var F = { note: 'entry.267271126', etape: 'entry.900087255', aide: 'entry.1542828', texte: 'entry.1424159142', nom: 'entry.1803611119', accord: 'entry.1457450491' };
  var ACCORD_OUI = 'Oui, vous pouvez publier mon avis';
  var ETAPES = ['Examen civique réussi', 'Entretien passé', 'Naturalisation obtenue', 'Toujours en préparation'];
  var KEY = 'cap_avis', WIN = 'cap_avis_win';
  var LATER_MS = 14 * 24 * 3600 * 1000, BACK_MS = 21 * 24 * 3600 * 1000;
  var TXT = {
    examen: ['Examen blanc réussi, bravo ! 🎉', 'Que pensez-vous de Cap Naturalisation ? Un clic suffit.'],
    module: ['Module validé, bravo !', 'Le parcours vous plaît ? Notez-le en un clic.'],
    quiz:   ['Beau score, bravo !', 'Cap Naturalisation vous aide ? Notez-le en un clic.'],
    retour: ['Avez-vous passé votre examen ?', 'Notez Cap Naturalisation : votre avis aide les autres candidats.'],
    lien:   ['Votre avis compte', 'Notez Cap Naturalisation en un clic.']
  };
  function get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function ev(n, ctx) { try { if (window.capEvent) window.capEvent(n + (ctx ? '-' + ctx : '')); } catch (e) {} }
  function allowed() {
    var a = get(KEY);
    if (a && a.s === 'done') return false;
    if (a && a.s === 'later' && Date.now() - a.t < LATER_MS) return false;
    try { if (sessionStorage.getItem('cap_avis_seen')) return false; } catch (e) {}
    return true;
  }
  function post(data) {
    var p = new URLSearchParams();
    Object.keys(data).forEach(function (k) { var v = data[k]; if (Array.isArray(v)) v.forEach(function (x) { p.append(k, x); }); else if (v) p.append(k, v); });
    try { if (navigator.sendBeacon && navigator.sendBeacon(FORM, p)) return; } catch (e) {}
    try { fetch(FORM, { method: 'POST', mode: 'no-cors', body: p, keepalive: true }); } catch (e) {}
  }
  function css() {
    if (document.getElementById('avis-css')) return;
    var s = document.createElement('style'); s.id = 'avis-css';
    s.textContent = '.avis-card{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translate(-50%,140%);z-index:9999;width:min(92vw,420px);max-height:calc(100vh - 40px);overflow:auto;box-sizing:border-box;background:#fff;color:#0d2b5e;border-radius:18px;padding:18px 18px 16px;box-shadow:0 18px 50px -12px rgba(13,43,94,.45);border-top:5px solid #c1121f;font-family:"Figtree",system-ui,sans-serif;transition:transform .35s cubic-bezier(.2,.9,.3,1.2)}' +
      '.avis-card.on{transform:translate(-50%,0)}.avis-card.above-nav{bottom:calc(86px + env(safe-area-inset-bottom))}' +
      '.avis-card h2{margin:0 0 6px;font-size:1.08rem;line-height:1.25;padding-right:22px}.avis-card p{margin:0 0 10px;font-size:.95rem;line-height:1.4;color:#334155}' +
      '.avis-stars{display:flex;gap:6px;justify-content:center;margin:6px 0 10px}.avis-stars button{font-size:2.1rem;line-height:1;background:none;border:0;padding:2px 4px;color:#cbd5e1;cursor:pointer;transition:transform .12s}' +
      '.avis-stars.small{margin:0 0 4px}.avis-stars.small button{font-size:1.4rem;cursor:default}.avis-stars button.lit{color:#f5a524}.avis-stars button:hover{transform:scale(1.15)}' +
      '.avis-card textarea,.avis-card input[type=text]{width:100%;box-sizing:border-box;font:inherit;font-size:.95rem;border:1.5px solid #d3dae6;border-radius:10px;padding:8px 10px;margin:0 0 8px;color:#0d1b2e;background:#fff}' +
      '.avis-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}.avis-chips button{font:inherit;font-size:.82rem;font-weight:600;border:1.5px solid #d3dae6;background:#fff;color:#0d2b5e;border-radius:999px;padding:5px 10px;cursor:pointer}.avis-chips button.on{background:#0d2b5e;color:#fff;border-color:#0d2b5e}' +
      '.avis-card label{display:flex;gap:8px;align-items:flex-start;font-size:.86rem;color:#334155;margin:0 0 10px}' +
      '.avis-card .row{display:flex;gap:10px;flex-wrap:wrap}.avis-card .row button{font:inherit;font-weight:700;border-radius:12px;padding:10px 14px;cursor:pointer;border:2px solid #0d2b5e;background:#fff;color:#0d2b5e}' +
      '.avis-card .row .go{background:#0d2b5e;color:#fff;flex:1}.avis-card .x{position:absolute;top:8px;right:10px;border:0;padding:4px 8px;font-size:1.2rem;line-height:1;background:none;color:inherit;cursor:pointer}' +
      '.avis-card small{display:block;color:#64748b;font-size:.75rem;margin-top:8px}' +
      ':root[data-theme=dark] .avis-card{background:#16213a;color:#fff}:root[data-theme=dark] .avis-card p,:root[data-theme=dark] .avis-card label{color:#cbd5e1}:root[data-theme=dark] .avis-card textarea,:root[data-theme=dark] .avis-card input[type=text]{background:#0f172a;color:#fff;border-color:#334155}:root[data-theme=dark] .avis-card .row button,:root[data-theme=dark] .avis-chips button{background:transparent;color:#fff;border-color:#64748b}' +
      '@media (prefers-reduced-motion:reduce){.avis-card{transition:none}}';
    document.head.appendChild(s);
  }
  function show(ctx, force) {
    if ((!force && !allowed()) || document.querySelector('.avis-card')) return;
    try { sessionStorage.setItem('cap_avis_seen', '1'); } catch (e) {}
    css();
    var t = TXT[ctx] || TXT.quiz, d = document.createElement('div'), note = 0, sent = false;
    var nav = document.querySelector('.bottom-nav');
    d.className = 'avis-card' + (nav && getComputedStyle(nav).display !== 'none' && nav.getBoundingClientRect().height > 0 && !document.body.classList.contains('quiz-focus') ? ' above-nav' : '');
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Noter Cap Naturalisation');
    function close(state) {
      set(KEY, { s: state, t: Date.now() });
      window.removeEventListener('pagehide', flush);
      d.classList.remove('on'); setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 400);
    }
    // envoie la note (et le reste s'il a été rempli) une seule fois
    function send(extra) {
      if (sent || !note) return; sent = true;
      var data = {}; data[F.note] = String(note);
      if (extra) for (var k in extra) data[k] = extra[k];
      post(data);
    }
    function flush() { send(); }
    function step1() {
      d.innerHTML = '<button type="button" class="x" aria-label="Fermer">×</button><h2></h2><p></p><div class="avis-stars" role="radiogroup" aria-label="Note sur 5"></div><div class="row"><button type="button" class="later">Plus tard</button></div>';
      d.querySelector('h2').textContent = t[0]; d.querySelector('p').textContent = t[1];
      var box = d.querySelector('.avis-stars');
      for (var i = 1; i <= 5; i++) (function (n) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = '★';
        b.setAttribute('aria-label', n + ' étoile' + (n > 1 ? 's' : ''));
        b.onmouseenter = function () { [].forEach.call(box.children, function (c, j) { c.classList.toggle('lit', j < n); }); };
        b.onclick = function () { note = n; ev('note', String(n)); window.addEventListener('pagehide', flush); step2(); };
        box.appendChild(b);
      })(i);
      box.onmouseleave = function () { [].forEach.call(box.children, function (c) { c.classList.remove('lit'); }); };
      d.querySelector('.later').onclick = function () { ev('avis_later', ctx); close('later'); };
      d.querySelector('.x').onclick = function () { close('later'); };
    }
    function step2() {
      var good = note >= 4, etape = '';
      d.innerHTML = '<button type="button" class="x" aria-label="Fermer">×</button><div class="avis-stars small" aria-hidden="true">' + new Array(6).join('★').split('').map(function (s, j) { return '<button type="button" tabindex="-1" class="' + (j < note ? 'lit' : '') + '">★</button>'; }).join('') + '</div>' +
        '<h2>' + (good ? 'Merci ! Un mot pour les autres candidats ?' : 'Merci. Que pourrait-on améliorer ?') + '</h2>' +
        (good ? '<div class="avis-chips" aria-label="Où en êtes-vous ?"></div>' : '') +
        '<textarea rows="2" maxlength="600" placeholder="' + (good ? 'Ce qui vous a aidé… (facultatif)' : 'Votre suggestion… (facultatif)') + '"></textarea>' +
        (good ? '<input type="text" maxlength="60" placeholder="Prénom ou initiale, ville (facultatif)"><label><input type="checkbox"> J’accepte que mon avis soit publié sur le site</label>' : '') +
        '<div class="row"><button type="button" class="go">Envoyer</button><button type="button" class="skip">Passer</button></div>' +
        '<small>Votre note est comptée même si vous passez cette étape.</small>';
      if (good) {
        var chips = d.querySelector('.avis-chips');
        ETAPES.forEach(function (e) { var b = document.createElement('button'); b.type = 'button'; b.textContent = e; b.onclick = function () { etape = etape === e ? '' : e; [].forEach.call(chips.children, function (c) { c.classList.toggle('on', c.textContent === etape); }); }; chips.appendChild(b); });
      }
      function finish(withText) {
        var x = {};
        if (withText) {
          var tx = d.querySelector('textarea').value.trim();
          if (tx) x[F.texte] = tx;
          if (good) {
            var nm = d.querySelector('input[type=text]').value.trim(); if (nm) x[F.nom] = nm;
            if (etape) x[F.etape] = etape;
            if (d.querySelector('input[type=checkbox]').checked) x[F.accord] = ACCORD_OUI;
          }
          if (tx) ev('avis_texte', good ? 'positif' : 'amelioration');
        }
        send(x);
        d.innerHTML = '<h2>Merci pour votre avis ! 🇫🇷</h2><p>Il aide Cap Naturalisation à s’améliorer et encourage les autres candidats.</p>';
        setTimeout(function () { close('done'); }, 2200);
      }
      d.querySelector('.go').onclick = function () { finish(true); };
      d.querySelector('.skip').onclick = function () { finish(false); };
      d.querySelector('.x').onclick = function () { finish(false); };
      var ta = d.querySelector('textarea'); if (ta) ta.focus({ preventScroll: true });
    }
    step1();
    document.body.appendChild(d);
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('on'); }); });
    ev('avis_show', ctx);
  }
  // appelé aux moments de réussite : examen | module | quiz
  window.capAvis = function (ctx) {
    if (!get(WIN)) set(WIN, Date.now());
    setTimeout(function () { show(ctx); }, 1500);
  };
  // accès permanent (ex. lien « Noter le site ») : ignore la limite de session
  window.capNoter = function () { try { sessionStorage.removeItem('cap_avis_seen'); } catch (e) {} show('lien', true); };
  document.addEventListener('DOMContentLoaded', function () {
    var w = get(WIN);
    if (w && Date.now() - w > BACK_MS) setTimeout(function () { show('retour'); }, 6000);
    var host = document.querySelector('.sf-share') || document.querySelector('.foot-links');
    if (host) {
      var l = document.createElement('a'); l.href = '#'; l.setAttribute('data-noter', '1'); l.textContent = '★ Noter le site';
      l.style.cssText = 'display:inline-block;font-weight:700;margin:' + (host.classList.contains('sf-share') ? '10px 0 0' : '0') + ';color:inherit';
      if (host.classList.contains('sf-share')) host.parentNode.insertBefore(l, host.nextSibling); else host.appendChild(l);
    }
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-noter]'); if (a) { e.preventDefault(); window.capNoter(); } });
  });
})();

(function () {
  'use strict';
  var IG_URL = 'https://www.instagram.com/cap_naturalisation/';
  var IG_NAME = '@cap_naturalisation';
  var KEY = 'cap_ig';                       // {s:'seen'|'followed', t:timestamp}
  var REMIND_MS = 21 * 24 * 3600 * 1000;    // rappel au bout de 21 jours si « Plus tard »
  var DELAY_MS = 14000;                     // délai avant affichage du message

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function track(n, p) { try { if (window.trackEvent) window.trackEvent(n, p || {}); } catch (e) {} }
  function svg(p, cls) { return '<svg viewBox="0 0 24 24" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '>' + p + '</svg>'; }
  var IG_ICON = '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/>';

  /* ---------- styles ---------- */
  var css = [
    '.ig-tick{position:relative;display:flex;min-width:0;max-width:100%;box-sizing:border-box;contain:layout paint;align-items:center;gap:0;margin:0 0 1.4rem;border-radius:14px;overflow:hidden;background:linear-gradient(90deg,#0d2b5e,#16397a);color:#fff;text-decoration:none;font-family:"Figtree",system-ui,sans-serif;box-shadow:0 8px 22px -14px rgba(13,43,94,.7)}',
    '.ig-tick:hover .ig-track,.ig-tick:focus-visible .ig-track{animation-play-state:paused}',
    '.ig-tick:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}',
    '.ig-badge{flex:none;display:flex;align-items:center;gap:.5rem;padding:.7rem 1rem;background:linear-gradient(45deg,#d4561a,#e1306c 55%,#833ab4);font-weight:800;font-size:.82rem;letter-spacing:.02em;position:relative;z-index:2}',
    '.ig-badge svg{width:20px;height:20px;stroke:#fff;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.ig-view{flex:1;min-width:0;position:relative;height:2.7rem;overflow:hidden;white-space:nowrap;-webkit-mask-image:linear-gradient(90deg,transparent,#000 4%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 4%,#000 94%,transparent)}',
    '.ig-track{position:absolute;left:0;top:0;height:100%;align-items:center;display:inline-flex;animation:igscroll 46s linear infinite;will-change:transform}',
    '.ig-track span{display:inline-flex;align-items:center;gap:.9rem;padding:0 1.1rem;font-size:.9rem;font-weight:600}',
    '.ig-track span::after{content:"";width:6px;height:6px;border-radius:50%;background:#f59e0b;margin-left:.9rem}',
    '.ig-track b{color:#f59e0b;font-weight:800}',
    '.ig-go{flex:none;padding:.7rem 1rem;font-weight:800;font-size:.82rem;background:#fff;color:#0d2b5e;position:relative;z-index:2}',
    '@keyframes igscroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}',
    '@media (prefers-reduced-motion:reduce){.ig-track{animation:none}}',
    '@media (max-width:520px){.ig-go{display:none}.ig-badge{padding:.7rem .85rem}.ig-track span{font-size:.85rem}}',
    'body.quiz-focus .ig-tick{display:none}',
    /* modal */
    '.ig-back{position:fixed;inset:0;z-index:310;background:rgba(13,27,46,.58);display:flex;align-items:center;justify-content:center;padding:1rem;overflow-y:auto;animation:igfade .25s ease both}',
    'body.ig-open{overflow:hidden}',
    '.ig-card{position:relative;background:#fff;color:#1a2433;border:1px solid #e1e6ee;border-radius:20px;max-width:560px;width:100%;padding:0 0 1.4rem;margin:auto;box-shadow:0 24px 60px rgba(0,0,0,.3);overflow:hidden;font-family:"Figtree",system-ui,sans-serif;animation:igpop .35s cubic-bezier(.2,1.2,.4,1) both}',
    '.ig-hero{display:flex;align-items:center;gap:1rem;padding:1.5rem 1.6rem;background:linear-gradient(135deg,#0d2b5e,#1d4fa8);color:#fff}',
    '.ig-av{flex:none;width:68px;height:68px;border-radius:50%;padding:3px;background:linear-gradient(45deg,#d4561a,#e1306c 55%,#833ab4)}',
    '.ig-av img{width:100%;height:100%;border-radius:50%;display:block;background:#fff;object-fit:cover;border:3px solid #fff}',
    '.ig-hero small{display:block;font-size:.74rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#f59e0b}',
    '.ig-hero h2{font-family:"Barlow Condensed",system-ui,sans-serif;font-size:2rem;line-height:1.02;margin:.15rem 0 0;font-weight:700}',
    '.ig-x{position:absolute;top:.7rem;right:.7rem;width:34px;height:34px;border-radius:10px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.12);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}',
    '.ig-x svg{width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round}',
    '.ig-body{padding:1.2rem 1.6rem 0}',
    '.ig-lead{font-size:1rem;line-height:1.5;color:#3b4a5f;margin-bottom:.9rem}',
    '.ig-list{list-style:none;margin:0 0 1.2rem;padding:0}',
    '.ig-list li{display:flex;gap:.85rem;padding:.7rem 0;border-top:1px solid #e8edf4}',
    '.ig-ic{flex:none;width:40px;height:40px;border-radius:11px;background:#eef2fb;color:#0d2b5e;display:flex;align-items:center;justify-content:center}',
    '.ig-ic svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.ig-list strong{display:block;font-size:1rem;color:#1a2433}',
    '.ig-list p{margin:.1rem 0 0;font-size:.9rem;line-height:1.5;color:#5b6877}',
    '.ig-btns{display:flex;gap:.7rem;flex-wrap:wrap;align-items:center}',
    '.ig-follow{display:inline-flex;align-items:center;gap:.6rem;padding:.85rem 1.3rem;border-radius:12px;background:linear-gradient(45deg,#d4561a,#e1306c 55%,#833ab4);color:#fff;font-weight:800;font-size:1rem;text-decoration:none;border:0;cursor:pointer}',
    '.ig-follow svg{width:22px;height:22px;stroke:#fff;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.ig-later{padding:.85rem 1.1rem;border-radius:12px;border:1px solid #cdd6e3;background:#fff;color:#1a2433;font-weight:700;font-size:.95rem;cursor:pointer}',
    '.ig-done{display:block;margin:.9rem auto 0;background:none;border:0;color:#5b6877;font-size:.85rem;text-decoration:underline;cursor:pointer}',
    '@keyframes igfade{from{opacity:0}to{opacity:1}}@keyframes igpop{from{opacity:0;transform:translateY(24px) scale(.96)}to{opacity:1;transform:none}}',
    '@media (prefers-reduced-motion:reduce){.ig-card,.ig-back{animation:none}}',
    '@media (max-width:480px){.ig-hero h2{font-size:1.7rem}.ig-btns .ig-follow,.ig-btns .ig-later{width:100%;justify-content:center}}',
    /* thème sombre */
    ':root[data-theme=dark] .ig-card{background:#16202f;color:#e8edf5;border-color:#2b3a50}',
    ':root[data-theme=dark] .ig-lead,:root[data-theme=dark] .ig-list p{color:#aab6c7}',
    ':root[data-theme=dark] .ig-list strong{color:#f1f5fb}',
    ':root[data-theme=dark] .ig-list li{border-color:#2b3a50}',
    ':root[data-theme=dark] .ig-ic{background:#22324a;color:#9db8e8}',
    ':root[data-theme=dark] .ig-later{background:#1b2738;color:#e8edf5;border-color:#34455e}',
    ':root[data-theme=dark] .ig-done{color:#aab6c7}',
    ':root[data-theme=dark] .ig-back{background:rgba(0,0,0,.7)}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'ig-css'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  /* ---------- bande défilante ---------- */
  var MSGS = [
    'Suivez <b>' + IG_NAME + '</b> sur Instagram',
    'Les <b>nouveautés</b> du site, annoncées en premier',
    'Des <b>quiz</b> et des conseils d’entretien en vidéos courtes',
    'Posez vos <b>questions</b> à la communauté',
    'Un Reel pour réviser en 20 secondes',
    '100 % gratuit, sans publicité'
  ];
  function buildTicker() {
    if (document.getElementById('ig-tick')) return;
    var host = document.querySelector('main.main') || document.querySelector('main') || document.querySelector('.wrap,.container,.page');
    var one = MSGS.map(function (m) { return '<span>' + m + '</span>'; }).join('');
    var a = document.createElement('a');
    a.id = 'ig-tick'; a.className = 'ig-tick'; a.href = IG_URL; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', 'Suivre Cap Naturalisation sur Instagram (s’ouvre dans un nouvel onglet)');
    a.innerHTML = '<span class="ig-badge">' + svg(IG_ICON) + 'Instagram</span>' +
      '<span class="ig-view"><span class="ig-track" aria-hidden="true">' + one + one + '</span></span>' +
      '<span class="ig-go">Suivre →</span>';
    a.addEventListener('click', function () { track('instagram_click', { source: 'bandeau' }); });
    if (host) host.insertBefore(a, host.firstChild); else document.body.insertBefore(a, document.body.firstChild);
  }

  /* ---------- message d'invitation ---------- */
  var last = null;
  function state() { try { return JSON.parse(ls(KEY) || 'null'); } catch (e) { return null; } }
  function save(s) { ls(KEY, JSON.stringify({ s: s, t: Date.now() })); }
  function due() {
    var s = state();
    if (!s) return true;
    if (s.s === 'followed') return false;
    return Date.now() - s.t > REMIND_MS;
  }
  var ITEMS = [
    ['<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', 'Les nouveautés en premier', 'Nouvelles fonctionnalités, nouvelles questions, mises à jour du Livret du citoyen : tout est annoncé sur la page.'],
    ['<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M10 9.5l5 2.5-5 2.5z"/>', 'Des quiz et des conseils en vidéos courtes', 'Réviser en 20 secondes, repérer les pièges de l’entretien, retenir les points clés de l’examen civique.'],
    ['<path d="M4 5h16v11H9l-5 4z"/>', 'Posez vos questions', 'Une question sur l’examen, l’entretien ou le dossier ? Écrivez-nous en message ou en commentaire : vos questions inspirent les prochains contenus.'],
    ['<path d="M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>', 'Une communauté qui prépare la même étape', 'Retrouvez d’autres candidats, échangez, et ne restez pas seul(e) face à la préparation.']
  ];
  function onKey(e) {
    if (e.key === 'Escape') { closeIg('later'); return; }
    if (e.key !== 'Tab') return;
    var f = document.querySelectorAll('#ig-modal button,#ig-modal a'); if (!f.length) return;
    var a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
  function closeIg(kind) {
    var m = document.getElementById('ig-modal'); if (m) m.remove();
    document.body.classList.remove('ig-open');
    document.removeEventListener('keydown', onKey);
    save(kind === 'followed' ? 'followed' : 'seen');
    if (last && last.focus) try { last.focus(); } catch (e) {}
  }
  window.closeInstagramInvite = closeIg;
  window.showInstagramInvite = function () {
    if (document.getElementById('ig-modal')) return;
    last = document.activeElement;
    var h = '<div class="ig-back" id="ig-modal" role="dialog" aria-modal="true" aria-labelledby="ig-title"><div class="ig-card">' +
      '<button type="button" class="ig-x" aria-label="Fermer" id="ig-x">' + svg('<path d="M6 6l12 12M18 6L6 18"/>') + '</button>' +
      '<div class="ig-hero"><div class="ig-av"><img src="icons/logo.png" alt="" width="62" height="62"></div><div><small>Restez connecté</small><h2 id="ig-title">Suivez Cap Naturalisation sur Instagram</h2></div></div>' +
      '<div class="ig-body"><p class="ig-lead">Le site est gratuit, et la page ' + IG_NAME + ' est <strong>le meilleur moyen de ne rien rater</strong>.</p><ul class="ig-list">';
    ITEMS.forEach(function (x) { h += '<li><span class="ig-ic">' + svg(x[0]) + '</span><div><strong>' + x[1] + '</strong><p>' + x[2] + '</p></div></li>'; });
    h += '</ul><div class="ig-btns"><a class="ig-follow" id="ig-follow" href="' + IG_URL + '" target="_blank" rel="noopener noreferrer">' + svg(IG_ICON) + 'Suivre ' + IG_NAME + '</a>' +
      '<button type="button" class="ig-later" id="ig-later">Plus tard</button></div>' +
      '<button type="button" class="ig-done" id="ig-done">J’ai déjà suivi la page</button></div></div></div>';
    document.body.insertAdjacentHTML('beforeend', h);
    document.body.classList.add('ig-open');
    document.getElementById('ig-x').onclick = function () { closeIg('later'); };
    document.getElementById('ig-later').onclick = function () { track('instagram_later', {}); closeIg('later'); };
    document.getElementById('ig-done').onclick = function () { track('instagram_already', {}); closeIg('followed'); };
    document.getElementById('ig-follow').addEventListener('click', function () { track('instagram_click', { source: 'message' }); closeIg('followed'); });
    document.getElementById('ig-modal').addEventListener('click', function (e) { if (e.target.id === 'ig-modal') closeIg('later'); });
    document.getElementById('ig-follow').focus();
    document.addEventListener('keydown', onKey);
    track('instagram_invite_view', {});
  };

  function busy() {
    var b = document.body;
    return !!(document.getElementById('wn-modal') || b.classList.contains('quiz-focus') || b.classList.contains('wn-open'));
  }
  function schedule(tries) {
    if (!due()) return;
    setTimeout(function () {
      if (busy() && tries < 6) { schedule(tries + 1); return; }
      if (!busy()) window.showInstagramInvite();
    }, DELAY_MS);
  }

  function init() {
    buildTicker();
    schedule(0);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
