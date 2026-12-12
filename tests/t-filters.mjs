/* Les filtres. Deux regimes : sur grand ecran le panneau est toujours la,
   sur telephone il se replie derriere un bouton. Le piege est de confondre
   les deux — un attribut `hidden` pose pour la galerie avait fait disparaitre
   le panneau sur toutes les tailles, bouton compris. */
import { boot, lire, compteur, CLEF } from "./dom.mjs";

const { ok, eq, fin } = compteur();
const season = lire("sprites.json");

/* Le panneau est servi visible : c'est le CSS, et lui seul, qui le replie
   sur telephone. Rien dans le script ne doit le masquer hors galerie. */
{
  const { document, click } = await boot();
  const panneau = document.getElementById("filter-panel");
  eq(panneau.hidden, false, "le panneau de filtres est la des l'ouverture");

  const bouton = document.getElementById("btn-filters");
  eq(bouton.getAttribute("aria-expanded"), "false", "le bouton part replie");
  click(bouton);
  eq(panneau.classList.contains("is-open"), true, "le bouton deplie");
  eq(bouton.getAttribute("aria-expanded"), "true", "et l'annonce");
  eq(panneau.hidden, false, "deplie, le panneau n'est pas masque");
  click(bouton);
  eq(panneau.classList.contains("is-open"), false, "un second clic replie");
  eq(panneau.hidden, false, "replie, c'est le CSS qui decide, pas l'attribut");
}

/* Les quatre collections se filtrent de la meme facon : une archive a ses
   lignes et ses raretes comme la saison en cours. Le panneau reste servi
   visible partout — c'est la regression qui avait fait disparaitre les
   filtres, et elle revenait par une collection, pas par une taille d'ecran. */
{
  const { document, click, peek } = await boot();
  const panneau = document.getElementById("filter-panel");
  for (const attendue of ["treasure", "override", "legacy", "current"]) {
    click(document.getElementById("btn-legacy"));
    await new Promise((r) => setTimeout(r, 40));
    eq(peek.state.which, attendue, `le bouton mene a ${attendue}`);
    eq(panneau.hidden, false, `${attendue} se filtre comme la saison en cours`);
    eq(document.getElementById("btn-filters").hidden, false, `et garde son bouton (${attendue})`);
    ok(document.querySelectorAll("#rarity-chips [data-rarity]").length > 1,
       `les puces de rarete sont construites pour ${attendue}`);
  }
}

/* Chaque filtre de statut retient ce qu'il annonce, et rien d'autre. */
{
  const sprite = season.sprites.find((s) => s.released);
  const vars = sprite.variants || season.variants.map((v) => v.id);
  const store = { entries: { [sprite.id]: Object.fromEntries(vars.map((v) => [v, 2])) } };
  const { document, setFilter, visibleCards, visibleRows } = await boot({
    store: { [CLEF]: JSON.stringify(store) } });
  const carte = (id) => document.querySelector(`.card[data-sprite="${id}"]`);

  setFilter("mastered");
  eq(visibleCards().map((c) => c.dataset.sprite).join(","), sprite.id,
     "Maitrises ne garde que l'esprit entierement maitrise");

  setFilter("missing");
  ok(!visibleCards().some((c) => c.dataset.sprite === sprite.id),
     "Manquants ecarte l'esprit complet");
  for (const c of visibleCards()) {
    for (const row of visibleRows(c)) {
      eq(statusDansLeMagasin(c.dataset.sprite, row.dataset.variant, store), 0,
         `${c.dataset.sprite}/${row.dataset.variant} : seule une piece manquante reste`);
    }
  }

  setFilter("unlocked");
  eq(visibleCards().length, 0, "A maitriser : aucune piece n'est a ce stade");

  setFilter("all");
  eq(visibleCards().length, season.sprites.length, "Tout rend tout le monde");
  eq(visibleRows(carte(sprite.id)).length, vars.length, "et toutes les lignes avec");
}

/* Le plan d'action s'ouvre pour de vrai. Il n'etait plus couvert depuis que
   les tests de la galerie maison sont partis avec elle, et une fonction
   emportee par erreur dans un autre menage a suffi a le casser en silence :
   le bouton repondait, la modale restait fermee. */
{
  const sprite = season.sprites.find((s) => s.released);
  const vars = sprite.variants || season.variants.map((v) => v.id);
  const store = { entries: { [sprite.id]: { [vars[0]]: 1 } } };
  const { document, openTodo } = await boot({ store: { [CLEF]: JSON.stringify(store) } });
  const liste = openTodo();
  eq(document.getElementById("todo").open, true, "le panneau s'ouvre");
  const titres = [...liste.querySelectorAll("h3")].map((h) => h.textContent);
  ok(titres.length > 0, `le plan a des rubriques, obtenu ${JSON.stringify(titres)}`);
  ok(titres.some((t) => /a trouver/.test(t)), "dont ce qu'il reste a trouver en partie");
  ok(titres.some((t) => /maitriser|extraire/i.test(t)),
     `dont ce qui attend une extraction, obtenu ${JSON.stringify(titres)}`);
  ok(/piece/.test(document.getElementById("todo-progress").textContent), "l'en-tete compte les pieces");
  // La pastille du bouton compte ce qui attend une extraction.
  eq(document.getElementById("todo-count").textContent, "1", "la pastille compte la piece a extraire");
  eq(document.getElementById("todo-count").hidden, false, "et elle se montre");
}

function statusDansLeMagasin(spriteId, variantId, store) {
  return store.entries[spriteId]?.[variantId] || 0;
}

fin();
