/* =========================================================
   Alignement CSS – logique des démos, du quiz et des défis
   ========================================================= */

/* ---------------------------------------------------------
   1. MOTEUR DES DÉMOS
   Chaque contrôle porte :
     data-target : sélecteur (dans la démo) des éléments à modifier
     data-sel    : sélecteur affiché dans le code généré (facultatif)
     data-prop   : (select) propriété CSS à modifier
     data-css    : (checkbox) déclarations appliquées si coché
     data-note / data-note-on / data-note-off : explications
   --------------------------------------------------------- */

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Retourne la liste [propriété, valeur] d'un contrôle ('' = rien à appliquer)
function declarationsOf(ctrl) {
  if (ctrl.type === "checkbox") {
    return ctrl.dataset.css.split(";").filter(Boolean).map(d => {
      const i = d.indexOf(":");
      return [d.slice(0, i).trim(), ctrl.checked ? d.slice(i + 1).trim() : ""];
    });
  }
  return [[ctrl.dataset.prop, ctrl.value]];
}

function applyDemo(demo) {
  const controls = [...demo.querySelectorAll("[data-target]")];

  // 1) on efface toutes les propriétés gérées par les contrôles
  controls.forEach(ctrl => {
    demo.querySelectorAll(ctrl.dataset.target).forEach(el => {
      declarationsOf(ctrl).forEach(([p]) => el.style.removeProperty(p));
    });
  });

  // 2) on applique les valeurs actives et on prépare le code affiché
  const rules = new Map(); // sélecteur -> Map(propriété -> valeur)
  controls.forEach(ctrl => {
    const sel = ctrl.dataset.sel || ctrl.dataset.target;
    declarationsOf(ctrl).forEach(([p, v]) => {
      if (v === "") return;
      demo.querySelectorAll(ctrl.dataset.target).forEach(el => el.style.setProperty(p, v));
      if (!rules.has(sel)) rules.set(sel, new Map());
      rules.get(sel).set(p, v);
    });
  });

  // 3) code CSS coloré
  const pre = demo.querySelector("pre.code");
  if (pre) {
    let html = "";
    rules.forEach((decls, sel) => {
      html += `<span class="sel">${escapeHtml(sel)}</span> {\n`;
      decls.forEach((v, p) => {
        html += `  <span class="prop">${p}</span>: <span class="val">${escapeHtml(v)}</span>;\n`;
      });
      html += "}\n";
    });
    pre.innerHTML = html.trim() || "/* aucune règle appliquée : comportement par défaut */";
  }
  updateBadges();
  updateBaseline();
}

function noteOf(ctrl) {
  if (ctrl.type === "checkbox") {
    return ctrl.checked ? ctrl.dataset.noteOn : ctrl.dataset.noteOff;
  }
  const opt = ctrl.selectedOptions[0];
  return opt && opt.dataset.note;
}

function showNote(demo, text) {
  const note = demo.querySelector(".note");
  if (!note || !text) return;
  note.textContent = text;
  note.classList.remove("flash");
  void note.offsetWidth; // relance l'animation
  note.classList.add("flash");
}

/* Validation de certaines démos « objectif » : on MESURE le résultat réel.
   Retourne { ok, msg } ou null si l'objectif n'est pas atteint. */
const DEMO_CHECKS = {
  // 2.3 : centrer l'image – deux solutions à trouver
  "d-imgpiege": {
    found: new Set(),
    test(demo) {
      const parent = demo.querySelector(".x-figparent"), img = demo.querySelector(".x-figimg");
      const cs = getComputedStyle(parent), r = parent.getBoundingClientRect(), i = img.getBoundingClientRect();
      const left = r.left + parent.clientLeft + parseFloat(cs.paddingLeft);
      const right = r.left + parent.clientLeft + parent.clientWidth - parseFloat(cs.paddingRight);
      if (Math.abs((i.left + i.right) / 2 - (left + right) / 2) > 2) return null;
      const block = getComputedStyle(img).display === "block";
      this.found.add(block ? "block" : "inline");
      const sol = block
        ? "image en display:block + margin: 0 auto"
        : "image inline + text-align:center sur le PARENT";
      return this.found.size === 2
        ? `🎉 Image centrée (${sol}). Les DEUX solutions sont trouvées, bravo !`
        : `✅ Image centrée ! Solution 1/2 trouvée : ${sol}. Cherche maintenant l'autre…`;
    }
  }
};

function runCheck(demo) {
  const chk = DEMO_CHECKS[demo.id];
  if (!chk) return;
  let box = demo.querySelector(".valid");
  if (!box) {
    box = document.createElement("p");
    box.className = "valid";
    demo.querySelector(".stage").after(box);
  }
  const msg = chk.test(demo);
  box.textContent = msg || "";
  box.hidden = !msg;
}

function initDemos() {
document.querySelectorAll(".demo:not(.static)").forEach(demo => {
  demo.querySelectorAll("[data-target]").forEach(ctrl => {
    ctrl.addEventListener("change", () => {
      applyDemo(demo);
      const decl = declarationsOf(ctrl).map(([p, v]) => v ? `${p}: ${v}` : null).filter(Boolean).join("; ");
      showNote(demo, noteOf(ctrl) || (decl ? `Appliqué : ${decl}.` : "Propriété retirée : comportement par défaut."));
      runCheck(demo);
    });
  });

  // Boutons « préréglages » : {"idDuControle": "valeur", ...}
  demo.querySelectorAll("[data-preset]").forEach(btn => {
    btn.addEventListener("click", () => {
      const preset = JSON.parse(btn.dataset.preset);
      const notes = [];
      Object.entries(preset).forEach(([id, value]) => {
        const ctrl = demo.querySelector(`[data-id="${id}"]`);
        ctrl.value = value;
        const n = noteOf(ctrl);
        if (n) notes.push(n);
      });
      applyDemo(demo);
      showNote(demo, notes.join(" "));
    });
  });

  applyDemo(demo);
});
}

/* ---------------------------------------------------------
   2. CONTOURS COLORÉS selon le display réellement calculé
   --------------------------------------------------------- */
function updateBadges() {
  document.querySelectorAll("[data-badge]").forEach(el => {
    el.dataset.d = getComputedStyle(el).display;
    el.title = "display: " + el.dataset.d;
  });
}

document.getElementById("toggleBoxes").addEventListener("change", e => {
  document.getElementById("main").classList.toggle("show-boxes", e.target.checked);
});

/* ---------------------------------------------------------
   3. LIGNE DE BASE (démo 3.1)
   Un inline-block vide de hauteur 0 a son bas posé sur la baseline :
   on mesure sa position pour placer la ligne rouge.
   --------------------------------------------------------- */
const vLine = document.querySelector(".valign-line");
const probe = document.createElement("span");
probe.style.cssText = "display:inline-block;width:0;height:0;";
vLine.insertBefore(probe, vLine.querySelector(".big"));

function updateBaseline() {
  if (!vLine) return;
  const top = probe.getBoundingClientRect().top - vLine.getBoundingClientRect().top - vLine.clientTop;
  vLine.querySelector(".baseline-mark").style.top = top + "px";
}
window.addEventListener("resize", updateBaseline);
window.addEventListener("load", () => { updateBadges(); updateBaseline(); });

/* ---------------------------------------------------------
   4. QUIZ
   --------------------------------------------------------- */
const QUIZ = [
  {
    q: "Une image <img> se trouve dans une <div>. Comment la centrer horizontalement (sans changer son display) ?",
    opts: ["img { text-align: center; }", "div { text-align: center; }", "img { margin: 0 auto; }", "div { vertical-align: middle; }"],
    a: 1,
    expl: "L'image est inline : elle se centre comme un mot, grâce à text-align sur son PARENT. margin:0 auto ne marche que si l'image est en display:block."
  },
  {
    q: "Une <div class=\"carte\"> a une largeur de 400px. Comment la centrer horizontalement dans la page ?",
    opts: [".carte { text-align: center; }", "body { text-align: center; }", ".carte { margin: 0 auto; }", ".carte { vertical-align: center; }"],
    a: 2,
    expl: "Un bloc avec une largeur se centre avec des marges gauche et droite automatiques. text-align ne centrerait que le TEXTE de la carte, pas la carte elle-même."
  },
  {
    q: "Une <div> SANS largeur définie a margin: 0 auto, mais elle ne semble pas centrée. Pourquoi ?",
    opts: ["margin:auto ne fonctionne qu'en flexbox", "Elle occupe déjà toute la largeur : il n'y a pas d'espace libre à répartir", "Il faut écrire margin: auto auto", "Il faut ajouter position: relative"],
    a: 1,
    expl: "Un bloc avec width:auto remplit tout son parent. Il faut lui donner une width (ou width: fit-content) pour qu'il reste de la place aux marges auto."
  },
  {
    q: "Une petite icône <img> à côté d'un texte apparaît trop haute. Que faire ?",
    opts: ["p { vertical-align: middle; }", "img { vertical-align: middle; }", "img { text-align: middle; }", "img { margin: auto; }"],
    a: 1,
    expl: "vertical-align s'applique sur l'élément inline lui-même (l'enfant) et l'aligne par rapport à la ligne de texte. Le mettre sur le paragraphe (bloc) ne fait rien."
  },
  {
    q: "Comment centrer verticalement un paragraphe dans une <section> de 300px de haut ?",
    opts: ["p { vertical-align: middle; }", "section { vertical-align: middle; }", "section { display: flex; align-items: center; }", "p { margin: auto 0; }"],
    a: 2,
    expl: "Pour des blocs, vertical-align est sans effet. Flexbox sur le parent avec align-items:center est la solution moderne. (margin:auto 0 ne centre verticalement QUE si le parent est en display:flex.)"
  },
  {
    q: "span { width: 200px; height: 50px; } n'a aucun effet. Pourquoi et comment corriger ?",
    opts: ["Le span est inline : width/height sont ignorés → display: inline-block", "Il faut écrire min-width", "Il faut ajouter !important", "Le span doit être dans une div"],
    a: 0,
    expl: "Les éléments inline ne sont pas dimensionnables. En inline-block (ou block), width et height sont pris en compte."
  },
  {
    q: "Dans un en-tête en display:flex, le logo est à gauche. Comment pousser le dernier bouton tout à droite ?",
    opts: ["header { text-align: right; }", ".bouton { margin-left: auto; }", ".bouton { vertical-align: right; }", ".bouton { align-self: flex-end; }"],
    a: 1,
    expl: "Dans un conteneur flex, une marge auto absorbe tout l'espace libre : margin-left:auto pousse l'élément (et ceux qui le suivent) à droite. align-self agit sur l'autre axe (vertical)."
  },
  {
    q: "Un badge « Nouveau » doit être en haut à droite d'une .carte. Quel code est correct ?",
    opts: [".badge { position: absolute; top: 0; right: 0; }", ".carte { position: relative; }  .badge { position: absolute; top: 0; right: 0; }", ".badge { margin-left: auto; }", ".badge { float: top-right; }"],
    a: 1,
    expl: "Un élément absolute se place par rapport au premier ancêtre positionné. Sans position:relative sur la carte, le badge irait dans le coin de la page !"
  },
  {
    q: "Un conteneur a display:flex et flex-direction: column. Comment centrer ses enfants HORIZONTALEMENT ?",
    opts: ["justify-content: center", "align-items: center", "text-align: center", "vertical-align: middle"],
    a: 1,
    expl: "En column, l'axe principal est vertical : justify-content agit verticalement et align-items horizontalement."
  },
  {
    q: "Une image dans une <div> avec bordure laisse un petit espace vide en bas. Quelle est la meilleure solution ?",
    opts: ["img { margin-bottom: 0; }", "div { padding: 0; }", "img { display: block; }", "img { height: 100%; }"],
    a: 2,
    expl: "L'image inline est posée sur la baseline : la ligne réserve en dessous la place des jambages (g, p, y). display:block (ou vertical-align:bottom/middle) supprime cet espace."
  },
  {
    q: "Un bouton fait 50px de haut et contient UNE ligne de texte. La façon la plus simple de centrer le texte verticalement (sans flex) ?",
    opts: ["vertical-align: middle", "line-height: 50px", "padding-top: 50%", "text-align: center"],
    a: 1,
    expl: "Avec line-height = hauteur, l'unique ligne de texte occupe toute la hauteur et le texte se retrouve au milieu. Attention : ça ne marche pas sur plusieurs lignes."
  },
  {
    q: "Trois cartes en display:inline-block ont des hauteurs différentes et sont alignées par le bas. Comment aligner leurs bords supérieurs ?",
    opts: [".parent { align-items: flex-start; }", ".parent { vertical-align: top; }", ".carte { vertical-align: top; }", ".carte { top: 0; }"],
    a: 2,
    expl: "Des inline-block s'alignent par défaut sur la baseline. vertical-align:top sur CHAQUE carte (l'enfant) les aligne en haut de la ligne. align-items ne marche que si le parent est flex."
  }
];

const quizEl = document.getElementById("quiz");
const scoreEl = document.getElementById("score");
let answered = 0, good = 0;

QUIZ.forEach((item, i) => {
  const box = document.createElement("div");
  box.className = "q";
  box.innerHTML = `<h4>${i + 1}. ${escapeHtml(item.q)}</h4><div class="opts"></div><p class="expl"></p>`;
  const opts = box.querySelector(".opts");
  item.opts.forEach((txt, j) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = txt;
    b.addEventListener("click", () => {
      if (box.classList.contains("answered")) return;
      box.classList.add("answered");
      answered++;
      if (j === item.a) good++;
      else b.classList.add("ko");
      opts.children[item.a].classList.add("ok");
      box.querySelector(".expl").textContent = (j === item.a ? "✅ Correct ! " : "❌ Non. ") + item.expl;
      scoreEl.textContent = `Score : ${good} / ${answered}` + (answered === QUIZ.length ? ` (sur ${QUIZ.length} questions)` : "");
    });
    opts.appendChild(b);
  });
  quizEl.appendChild(box);
});

/* ---------------------------------------------------------
   5. DÉFIS (iframe isolée + vérification par mesure)
   --------------------------------------------------------- */
const BASE_CSS = `
body { margin: 0; padding: 16px; font-family: "Segoe UI", sans-serif; }
.zone { border: 2px dashed #8a93a6; height: 260px; background: #f3f5f9; }
.cible { background: #18a058; color: #fff; padding: 10px; }
.icone { width: 28px; }
.carte { display: inline-block; width: 90px; background: #cfe0ff; border: 2px solid #2f6fdf; padding: 6px; overflow: hidden; }
.c1 { height: 60px; } .c2 { height: 120px; } .c3 { height: 90px; }
.barre { height: 70px; background: #1f2a44; padding: 0 12px; }
.barre a { color: #fff; padding: 6px 10px; }
.logo { width: 40px; }
.ligne { font-size: 18px; border: 1px dashed #8a93a6; padding: 10px; }
.ligne img { width: 60px; }
`;

// Mesures dans l'iframe (padding-box intérieure pour les conteneurs)
const R = (doc, sel) => doc.querySelector(sel).getBoundingClientRect();
function inner(doc, sel) {
  const el = doc.querySelector(sel), r = el.getBoundingClientRect();
  const left = r.left + el.clientLeft, top = r.top + el.clientTop;
  return { left, top, right: left + el.clientWidth, bottom: top + el.clientHeight,
           cx: left + el.clientWidth / 2, cy: top + el.clientHeight / 2 };
}
const cx = r => r.left + r.width / 2;
const cy = r => r.top + r.height / 2;
const near = (a, b, tol = 2) => Math.abs(a - b) <= tol;

const CHALLENGES = [
  {
    title: "1. Centrer un bloc",
    text: "Centre horizontalement le bloc vert .cible dans la zone (il doit garder une largeur plus petite que la zone).",
    html: `<div class="zone">\n  <div class="cible">Je suis un bloc</div>\n</div>`,
    css: `.cible {\n  \n}`,
    hint: "Un bloc se centre avec ses marges… mais seulement s'il a une largeur.",
    solution: `.cible {\n  width: 200px;\n  margin: 0 auto;\n}`,
    check(d) {
      const z = inner(d, ".zone"), c = R(d, ".cible");
      if (c.width >= z.right - z.left - 4) return [false, "Le bloc prend toute la largeur : donne-lui une largeur (width)."];
      if (!near(cx(c), z.cx)) return [false, "Le bloc n'est pas centré horizontalement."];
      return [true, "Bravo ! width + margin auto."];
    }
  },
  {
    title: "2. Inline à droite",
    text: "Aligne le lien et l'icône (éléments inline) contre le bord DROIT de la zone. Interdit de modifier leur display, position ou float.",
    html: `<div class="zone">\n  <a href="#" class="lien">Un lien</a>\n  <img class="icone" src="images/icone.svg" alt="">\n</div>`,
    css: `.zone {\n  \n}`,
    hint: "Les éléments inline s'alignent grâce à une propriété du PARENT.",
    solution: `.zone {\n  text-align: right;\n}`,
    check(d) {
      const z = inner(d, ".zone"), i = R(d, ".icone");
      for (const s of [".lien", ".icone"]) {
        const cs = d.defaultView.getComputedStyle(d.querySelector(s));
        if (cs.display !== "inline" || cs.position !== "static" || cs.float !== "none")
          return [false, `Tu as modifié display/position/float de ${s} : utilise plutôt une propriété du parent.`];
      }
      if (!near(i.right, z.right, 3)) return [false, "L'icône n'est pas collée au bord droit."];
      return [true, "Parfait : text-align: right sur le parent."];
    }
  },
  {
    title: "3. Icône au milieu",
    text: "Dans la ligne, l'image est posée sur la baseline. Aligne son milieu sur le milieu du texte.",
    html: `<p class="ligne">\n  <span class="txt">Texte</span>\n  <img src="images/photo.svg" alt="">\n  <span>suite du texte</span>\n</p>`,
    css: `.ligne img {\n  \n}`,
    hint: "La propriété se met sur l'image elle-même (l'enfant inline).",
    solution: `.ligne img {\n  vertical-align: middle;\n}`,
    check(d) {
      const img = R(d, ".ligne img"), t = R(d, ".txt");
      if (!near(cy(img), cy(t), 4)) return [false, `Le milieu de l'image est décalé de ${Math.round(cy(img) - cy(t))}px par rapport au texte.`];
      return [true, "Oui ! vertical-align: middle sur l'élément inline."];
    }
  },
  {
    title: "4. Centrage parfait",
    text: "Centre le bloc .cible horizontalement ET verticalement dans la zone (260px de haut).",
    html: `<div class="zone">\n  <div class="cible">Au centre !</div>\n</div>`,
    css: `.zone {\n  \n}\n.cible {\n  \n}`,
    hint: "Flexbox sur le parent : deux propriétés, une par axe.",
    solution: `.zone {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}`,
    check(d) {
      const z = inner(d, ".zone"), c = R(d, ".cible");
      if (c.width >= z.right - z.left - 4) return [false, "Le bloc prend toute la largeur de la zone : il faut qu'il soit plus petit (flex ou width)."];
      const okH = near(cx(c), z.cx), okV = near(cy(c), z.cy);
      if (okH && okV) return [true, "Centré dans les deux axes. 🎯"];
      return [false, (okH ? "Horizontal ✔ " : "Horizontal ✘ ") + (okV ? "Vertical ✔" : "Vertical ✘")];
    }
  },
  {
    title: "5. En bas à droite",
    text: "Colle le bloc .cible dans le coin INFÉRIEUR DROIT de la zone. Plusieurs méthodes possibles !",
    html: `<div class="zone">\n  <div class="cible">Coin</div>\n</div>`,
    css: `.zone {\n  \n}\n.cible {\n  \n}`,
    hint: "Position absolue (attention au parent !) ou flex avec justify-content et align-items en flex-end.",
    solution: `.zone {\n  position: relative;\n}\n.cible {\n  position: absolute;\n  right: 0;\n  bottom: 0;\n}`,
    check(d) {
      const z = inner(d, ".zone"), c = R(d, ".cible");
      if (!near(c.right, z.right) || !near(c.bottom, z.bottom))
        return [false, "Le bloc n'est pas exactement dans le coin inférieur droit de la zone. (Un absolute sans parent relative se place par rapport à la page !)"];
      return [true, "Coin atteint !"];
    }
  },
  {
    title: "6. Cartes inline-block",
    text: "Les 3 cartes (inline-block, hauteurs différentes) doivent être alignées par le HAUT et le groupe doit être CENTRÉ horizontalement. Sans flexbox : garde-les en inline-block.",
    html: `<div class="zone">\n  <div class="carte c1">A</div>\n  <div class="carte c2">B</div>\n  <div class="carte c3">C</div>\n</div>`,
    css: `.zone {\n  \n}\n.carte {\n  \n}`,
    hint: "Un inline-block s'aligne comme du texte : horizontalement grâce au parent, verticalement grâce à lui-même.",
    solution: `.zone {\n  text-align: center;\n}\n.carte {\n  vertical-align: top;\n}`,
    check(d) {
      const z = inner(d, ".zone");
      const cs = [...d.querySelectorAll(".carte")];
      if (cs.some(c => d.defaultView.getComputedStyle(c).display !== "inline-block") ||
          d.defaultView.getComputedStyle(d.querySelector(".zone")).display !== "block")
        return [false, "Garde les cartes en inline-block et la zone en block (pas de flexbox pour ce défi)."];
      const r = cs.map(c => c.getBoundingClientRect());
      const okTop = r.every(x => near(x.top, r[0].top, 1));
      const groupC = (r[0].left + r[2].right) / 2;
      const okC = near(groupC, z.cx, 4);
      if (okTop && okC) return [true, "Bravo : text-align sur le parent + vertical-align sur les enfants."];
      return [false, (okTop ? "Alignées en haut ✔ " : "Pas alignées en haut ✘ ") + (okC ? "Centrées ✔" : "Pas centrées ✘")];
    }
  },
  {
    title: "7. Barre de navigation",
    text: "Logo à GAUCHE, les deux liens à DROITE, et tout centré VERTICALEMENT dans la barre (70px).",
    html: `<header class="barre">\n  <img class="logo" src="images/icone.svg" alt="logo">\n  <a href="#" class="l1">Accueil</a>\n  <a href="#" class="l2">Contact</a>\n</header>`,
    css: `.barre {\n  \n}\n`,
    hint: "display:flex + align-items sur la barre, puis une marge automatique sur le premier lien.",
    solution: `.barre {\n  display: flex;\n  align-items: center;\n}\n.l1 {\n  margin-left: auto;\n}`,
    check(d) {
      const b = inner(d, ".barre"), lg = R(d, ".logo"), l1 = R(d, ".l1"), l2 = R(d, ".l2");
      const msgs = [];
      if (lg.left - b.left > 20) msgs.push("le logo n'est pas à gauche");
      if (b.right - l2.right > 20 || l1.left < b.cx) msgs.push("les liens ne sont pas à droite");
      if (![lg, l1, l2].every(r => near(cy(r), b.cy, 3))) msgs.push("tout n'est pas centré verticalement");
      return msgs.length ? [false, "Encore : " + msgs.join(", ") + "."] : [true, "Barre parfaite !"];
    }
  }
];

const frame = document.getElementById("chFrame");
const cssArea = document.getElementById("chCss");
const resultEl = document.getElementById("chResult");
const tabsEl = document.getElementById("chTabs");
let current = 0;
let done = new Set();
try { done = new Set(JSON.parse(localStorage.getItem("alignement-defis") || "[]")); } catch (e) { /* stockage indisponible */ }

function saveDone() {
  try { localStorage.setItem("alignement-defis", JSON.stringify([...done])); } catch (e) { /* ignore */ }
}

function renderFrame() {
  const ch = CHALLENGES[current];
  frame.srcdoc = `<!DOCTYPE html><html><head><style>${BASE_CSS}</style><style>${cssArea.value}</style></head><body>${ch.html}</body></html>`;
}

function renderTabs() {
  tabsEl.innerHTML = "";
  CHALLENGES.forEach((ch, i) => {
    const b = document.createElement("button");
    b.textContent = ch.title;
    b.className = (i === current ? "active " : "") + (done.has(i) ? "done" : "");
    b.addEventListener("click", () => loadChallenge(i));
    tabsEl.appendChild(b);
  });
}

function loadChallenge(i) {
  current = i;
  const ch = CHALLENGES[i];
  document.getElementById("chTitle").textContent = ch.title;
  document.getElementById("chText").textContent = ch.text;
  document.getElementById("chHtml").textContent = ch.html;
  cssArea.value = ch.css;
  resultEl.textContent = "";
  resultEl.className = "ch-result";
  renderTabs();
  renderFrame();
}

let timer;
cssArea.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(renderFrame, 300);
});
// Tabulation = 2 espaces dans l'éditeur
cssArea.addEventListener("keydown", e => {
  if (e.key === "Tab") {
    e.preventDefault();
    const s = cssArea.selectionStart;
    cssArea.setRangeText("  ", s, cssArea.selectionEnd, "end");
    cssArea.dispatchEvent(new Event("input"));
  }
});

document.getElementById("chCheck").addEventListener("click", () => {
  clearTimeout(timer);
  renderFrame();
  frame.onload = () => {
    frame.onload = null;
    let ok, msg;
    try { [ok, msg] = CHALLENGES[current].check(frame.contentDocument); }
    catch (e) { ok = false; msg = "Impossible de vérifier : " + e.message; }
    resultEl.textContent = (ok ? "✅ " : "❌ ") + msg;
    resultEl.className = "ch-result " + (ok ? "ok" : "ko");
    if (ok) { done.add(current); saveDone(); renderTabs(); }
  };
});
document.getElementById("chReset").addEventListener("click", () => loadChallenge(current));
document.getElementById("chHint").addEventListener("click", () => {
  resultEl.textContent = "💡 " + CHALLENGES[current].hint;
  resultEl.className = "ch-result";
});
document.getElementById("chSol").addEventListener("click", () => {
  cssArea.value = CHALLENGES[current].solution;
  renderFrame();
  resultEl.textContent = "Solution affichée : clique sur Vérifier.";
  resultEl.className = "ch-result";
});

/* ---------------------------------------------------------
   6. DÉMARRAGE
   --------------------------------------------------------- */
initDemos();
loadChallenge(0);

// accès depuis la console (pour les curieux)
window.CHALLENGES = CHALLENGES;
