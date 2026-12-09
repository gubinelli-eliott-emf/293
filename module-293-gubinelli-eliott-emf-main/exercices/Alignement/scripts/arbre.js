/* =========================================================
   Arbre de décision de l'alignement (section 5.1)
   Un nœud est soit une QUESTION { q, choix: [{ label, next }] },
   soit une RÉPONSE { titre, code, ou, note, demo, demoLabel }.
   ========================================================= */

const ARBRE = {
  q: "Dans quelle direction veux-tu aligner ?",
  choix: [
    { label: "↔ Horizontalement", next: {
      q: "Qu'est-ce que tu veux aligner horizontalement ?",
      choix: [
        { label: "Du texte ou du contenu inline (lien, icône, image, bouton, inline-block)", next: {
          titre: "text-align sur le PARENT",
          code: ".parent {\n  text-align: center; /* left | right | justify */\n}",
          ou: "sur le parent (le conteneur), jamais sur l'élément lui-même",
          note: "Piège : une image est inline → text-align se met sur son parent, pas sur l'image.",
          demo: "#d-textalign", demoLabel: "2.2 – text-align (et 2.3 – centrer une image)"
        }},
        { label: "Un bloc (div, section, image en display:block…)", next: {
          q: "Ce bloc a-t-il une largeur définie (width / max-width) ?",
          choix: [
            { label: "Oui", next: {
              titre: "margin: auto sur le BLOC",
              code: ".bloc {\n  width: 300px;\n  margin: 0 auto;       /* centré */\n  /* margin-left: auto;  → à droite */\n}",
              ou: "sur l'élément lui-même",
              note: "Sans largeur, un bloc prend 100 % : margin:auto n'a alors aucun effet visible.",
              demo: "#d-margin", demoLabel: "2.1 – width + margin: auto"
            }},
            { label: "Non, il doit garder la largeur de son contenu", next: {
              titre: "fit-content + margin: auto (ou flex sur le parent)",
              code: ".bloc {\n  width: fit-content;\n  margin: 0 auto;\n}",
              ou: "sur l'élément (ou display:flex; justify-content:center sur le parent)",
              demo: "#d-margin", demoLabel: "2.1 – width + margin: auto"
            }}
          ]
        }},
        { label: "Plusieurs éléments côte à côte (menu, cartes…)", next: {
          titre: "Flexbox : justify-content sur le PARENT",
          code: ".parent {\n  display: flex;\n  justify-content: center; /* space-between, flex-end… */\n}",
          ou: "sur le parent",
          note: "Pour pousser UN seul enfant à droite : margin-left: auto sur cet enfant.",
          demo: "#d-justify", demoLabel: "4.1 – justify-content"
        }},
        { label: "Un élément qui passe par-dessus le reste (badge, pop-up)", next: {
          titre: "Position absolue + translateX",
          code: ".parent { position: relative; }\n.enfant {\n  position: absolute;\n  left: 50%;\n  transform: translateX(-50%);\n}",
          ou: "absolute sur l'enfant, relative sur le parent",
          demo: "#d-absh", demoLabel: "2.4 – left: 50% + transform"
        }}
      ]
    }},
    { label: "↕ Verticalement", next: {
      q: "Qu'est-ce que tu veux aligner verticalement ?",
      choix: [
        { label: "Un élément inline par rapport au texte de sa ligne (icône à côté d'un texte)", next: {
          titre: "vertical-align sur l'ÉLÉMENT",
          code: ".icone {\n  vertical-align: middle; /* top | bottom | baseline… */\n}",
          ou: "sur l'élément inline lui-même (pas sur le parent !)",
          note: "Il s'aligne par rapport à la LIGNE de texte, pas par rapport au parent.",
          demo: "#d-valign", demoLabel: "3.1 – vertical-align"
        }},
        { label: "Supprimer l'espace vide sous une image", next: {
          titre: "display: block (ou vertical-align: bottom)",
          code: "img {\n  display: block;\n  /* ou : vertical-align: bottom; */\n}",
          ou: "sur l'image",
          note: "L'espace vient de la place réservée sous la baseline pour les jambages (g, p, y).",
          demo: "#d-gap", demoLabel: "3.3 – l'espace sous une image"
        }},
        { label: "Du texte dans une boîte de hauteur fixe (bouton, badge…)", next: {
          q: "Le texte tient-il TOUJOURS sur une seule ligne ?",
          choix: [
            { label: "Oui, une seule ligne garantie", next: {
              titre: "line-height = height",
              code: ".bouton {\n  height: 60px;\n  line-height: 60px;\n}",
              ou: "sur la boîte",
              note: "Dès que le texte passe sur 2 lignes, ça déborde.",
              demo: "#d-lh", demoLabel: "3.4 – line-height = height"
            }},
            { label: "Non, il peut passer sur plusieurs lignes", next: {
              titre: "padding sans hauteur fixe",
              code: ".bouton {\n  height: auto;\n  padding: 12px 8px;\n}",
              ou: "sur la boîte",
              note: "Si la hauteur doit rester fixe : flexbox, voir le chapitre 4.",
              demo: "#d-multiline", demoLabel: "3.5 – plusieurs lignes"
            }}
          ]
        }},
        { label: "Un ou plusieurs blocs dans leur parent", next: {
          titre: "Flexbox : align-items sur le PARENT",
          code: ".parent {\n  display: flex;\n  align-items: center; /* flex-start | flex-end | stretch */\n}",
          ou: "sur le parent (align-self sur un enfant pour l'aligner différemment)",
          note: "vertical-align sur un bloc ne fait RIEN. Et en flex-direction: column, c'est justify-content qui agit verticalement !",
          demo: "#d-alignitems", demoLabel: "4.2 – align-items (et 3.2 – le piège)"
        }},
        { label: "Un élément qui passe par-dessus le reste (badge, pop-up)", next: {
          titre: "Position absolue + translateY",
          code: ".parent { position: relative; }\n.enfant {\n  position: absolute;\n  top: 50%;\n  transform: translateY(-50%);\n}",
          ou: "absolute sur l'enfant, relative sur le parent",
          demo: "#d-absv", demoLabel: "3.6 – position absolue"
        }},
        { label: "Le contenu d'une cellule de tableau", next: {
          titre: "vertical-align sur la cellule",
          code: "td {\n  vertical-align: middle;\n}",
          ou: "sur le <td> (ou un élément en display: table-cell)",
          demo: "#d-vpiege", demoLabel: "3.2 – table-cell"
        }}
      ]
    }},
    { label: "✛ Les deux (centrage parfait)", next: {
      q: "L'élément doit-il passer par-dessus le reste du contenu ?",
      choix: [
        { label: "Non, cas normal", next: {
          titre: "Flexbox sur le PARENT",
          code: ".parent {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}",
          ou: "sur le parent",
          demo: "#d-centre", demoLabel: "4.3 – centrage parfait"
        }},
        { label: "Oui (modale, badge, pop-up)", next: {
          titre: "Position absolue + translate",
          code: ".parent { position: relative; }\n.enfant {\n  position: absolute;\n  top: 50%; left: 50%;\n  transform: translate(-50%, -50%);\n}",
          ou: "absolute sur l'enfant, relative sur le parent",
          demo: "#d-centre", demoLabel: "4.3 – centrage parfait"
        }}
      ]
    }}
  ]
};

(function initArbre() {
  const card = document.getElementById("treeCard");
  const pathNav = document.getElementById("treePath");
  const full = document.getElementById("treeFull");
  if (!card) return;

  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  let chemin = []; // liste de { node, label } déjà parcourus

  function nodeCourant() {
    return chemin.length ? chemin[chemin.length - 1].next : ARBRE;
  }

  function render() {
    // fil d'Ariane
    pathNav.innerHTML = chemin.length
      ? `<button type="button" data-step="0">↺ Recommencer</button>` +
        chemin.map((c, i) => `<span class="sep">›</span><button type="button" data-step="${i + 1}">${esc(c.label)}</button>`).join("")
      : "";

    const n = nodeCourant();
    if (n.q) {
      card.innerHTML = `<p class="tree-q">${esc(n.q)}</p>
        <div class="tree-choices">${n.choix.map((c, i) =>
          `<button type="button" data-choice="${i}">${esc(c.label)}</button>`).join("")}</div>`;
    } else {
      card.innerHTML = `<p class="tree-answer">✔ ${esc(n.titre)}</p>
        <pre class="code">${esc(n.code)}</pre>
        <p><strong>Où ?</strong> ${esc(n.ou)}</p>
        ${n.note ? `<p class="tree-note">⚠ ${esc(n.note)}</p>` : ""}
        <p><a href="${n.demo}">→ Voir la démo ${esc(n.demoLabel)}</a></p>
        <button type="button" data-step="0">↺ Nouveau cas</button>`;
    }
  }

  card.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.choice !== undefined) {
      chemin.push(nodeCourant().choix[+b.dataset.choice]);
    } else if (b.dataset.step !== undefined) {
      chemin = chemin.slice(0, +b.dataset.step);
    }
    render();
  });
  pathNav.addEventListener("click", e => {
    const b = e.target.closest("button[data-step]");
    if (!b) return;
    chemin = chemin.slice(0, +b.dataset.step);
    render();
  });

  // Vue complète : listes imbriquées
  function liste(n) {
    if (!n.q) {
      return `<span class="leaf">✔ ${esc(n.titre)}</span> <a href="${n.demo}">(${esc(n.demoLabel.split(" ")[0])})</a>`;
    }
    return `<span class="qn">${esc(n.q)}</span><ul>${n.choix.map(c =>
      `<li><span class="lbl">${esc(c.label)}</span> → ${liste(c.next)}</li>`).join("")}</ul>`;
  }
  full.innerHTML = liste(ARBRE);

  render();
})();
