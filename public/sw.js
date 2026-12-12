/* Service worker — l'app entiere disponible hors ligne.
   Tous les chemins sont relatifs : l'app marche a la racine d'un domaine
   comme dans un sous-dossier (GitHub Pages, par exemple). */

const VERSION = "capsule-v72";
const CACHE = `${VERSION}-shell`;

const SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./sprites.json",
  "./sprites-treasure.json",
  "./sprites-override.json",
  "./sprites-legacy.json",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/favicon-180.png",

  // Icones des esprits : indispensables pour que la liste reste lisible hors ligne.
  // Fortnite Infinite : les dix nouveaux esprits et leurs variantes. Ceux qui
  // reviennent de Runners reprennent leur illustration, deja precachee plus bas.
  "./icons/sprites/i-fin.png",
  "./icons/variants/i-fin-infinite.png",
  "./icons/sprites/i-nox.png",
  "./icons/variants/i-nox-infinite.png",
  "./icons/sprites/i-stitchup.png",
  "./icons/variants/i-stitchup-infinite.png",
  "./icons/sprites/i-fixem.png",
  "./icons/variants/i-fixem-infinite.png",
  "./icons/sprites/i-dirk.png",
  "./icons/variants/i-dirk-infinite.png",
  "./icons/sprites/i-maddival.png",
  "./icons/variants/i-maddival-infinite.png",
  "./icons/sprites/i-specks.png",
  "./icons/variants/i-specks-infinite.png",
  "./icons/sprites/i-burdie.png",
  "./icons/variants/i-burdie-infinite.png",
  "./icons/sprites/i-durrry.png",
  "./icons/variants/i-durrry-infinite.png",
  "./icons/sprites/i-cammo.png",
  "./icons/variants/i-cammo-infinite.png",
  "./icons/variants/i-nox-outoftime.png",
  // Treasure Hunters, en archive depuis le 5 decembre.
  "./icons/sprites/t-halfpeeld.png",
  "./icons/variants/t-halfpeeld-fortune.png",
  "./icons/variants/t-halfpeeld-cursed.png",
  "./icons/sprites/t-repete.png",
  "./icons/variants/t-repete-fortune.png",
  "./icons/variants/t-repete-cursed.png",
  "./icons/sprites/t-barry.png",
  "./icons/variants/t-barry-fortune.png",
  "./icons/variants/t-barry-cursed.png",
  "./icons/sprites/t-exmarks.png",
  "./icons/variants/t-exmarks-fortune.png",
  "./icons/variants/t-exmarks-cursed.png",
  "./icons/sprites/t-plundarrgh.png",
  "./icons/variants/t-plundarrgh-fortune.png",
  "./icons/variants/t-plundarrgh-cursed.png",
  "./icons/sprites/t-chester.png",
  "./icons/variants/t-chester-fortune.png",
  "./icons/variants/t-chester-cursed.png",
  "./icons/sprites/t-wayfinder.png",
  "./icons/variants/t-wayfinder-fortune.png",
  "./icons/variants/t-wayfinder-cursed.png",
  "./icons/sprites/t-kelper.png",
  "./icons/variants/t-kelper-fortune.png",
  "./icons/variants/t-kelper-cursed.png",
  "./icons/sprites/t-squibbly.png",
  "./icons/variants/t-squibbly-fortune.png",
  "./icons/variants/t-squibbly-cursed.png",
  "./icons/sprites/t-flacko.png",
  "./icons/variants/t-flacko-fortune.png",
  "./icons/variants/t-flacko-cursed.png",
  "./icons/sprites/t-sweetdreams.png",
  "./icons/sprites/t-liluzi.png",
  "./icons/variants/t-liluzi-fortune.png",
  "./icons/variants/t-liluzi-cursed.png",
  "./icons/sprites/t-snail.png",
  "./icons/sprites/t-zee.png",
  "./icons/sprites/t-minimiku.png",
  "./icons/variants/t-minimiku-fortune.png",
  "./icons/variants/t-minimiku-cursed.png",
  "./icons/sprites/t-squiplash.png",
  "./icons/variants/t-squiplash-fortune.png",
  "./icons/variants/t-squiplash-cursed.png",
  "./icons/sprites/t-oscar.png",
  "./icons/variants/t-oscar-fortune.png",
  "./icons/variants/t-oscar-cursed.png",
  "./icons/variants/t-barry-gold.png",
  "./icons/variants/t-chester-gold.png",
  "./icons/variants/t-exmarks-gold.png",
  "./icons/variants/t-flacko-gold.png",
  "./icons/variants/t-halfpeeld-gold.png",
  "./icons/variants/t-kelper-gold.png",
  "./icons/variants/t-liluzi-gold.png",
  "./icons/variants/t-minimiku-gold.png",
  "./icons/variants/t-oscar-gold.png",
  "./icons/variants/t-plundarrgh-gold.png",
  "./icons/variants/t-repete-gold.png",
  "./icons/variants/t-squibbly-gold.png",
  "./icons/variants/t-squiplash-gold.png",
  "./icons/variants/t-wayfinder-gold.png",

  // Override, passee en archive le 1er novembre. Ses images restent precachees :
  // elles l'etaient deja, et les retirer obligerait chaque telephone installe a
  // les retelecharger pour consulter l'archive.
  "./icons/sprites/jonesy.png",
  "./icons/sprites/bush.png",
  "./icons/sprites/adventure.png",
  "./icons/sprites/8bit.png",
  "./icons/sprites/sonic.png",
  "./icons/sprites/tails.png",
  "./icons/sprites/shadow.png",
  "./icons/sprites/killswitch.png",
  "./icons/sprites/jackrabbit.png",
  "./icons/sprites/klombo.png",
  "./icons/sprites/crown.png",
  "./icons/sprites/stormscout.png",
  "./icons/sprites/xray.png",
  "./icons/sprites/onigiri.png",
  "./icons/sprites/overshield.png",
  "./icons/sprites/megaman.png",
  "./icons/sprites/crash.png",
  "./icons/sprites/blinky.png",
  "./icons/sprites/morgana.png",
  "./icons/sprites/birthday.png",
  "./icons/sprites/spookydash.png",
  "./icons/sprites/vampire.png",
  "./icons/sprites/deer.png",
  "./icons/sprites/dumpster.png",
  "./icons/sprites/pond.png",
  "./icons/sprites/l-earth.png",
  "./icons/sprites/l-fire.png",
  "./icons/sprites/l-water.png",
  "./icons/sprites/l-fishy.png",
  "./icons/sprites/l-air.png",
  "./icons/sprites/l-duck.png",
  "./icons/sprites/l-ghost.png",
  "./icons/sprites/l-demon.png",
  "./icons/sprites/l-king.png",
  "./icons/sprites/l-striker.png",
  "./icons/sprites/l-aura.png",
  "./icons/sprites/l-dream.png",
  "./icons/sprites/l-punk.png",
  "./icons/sprites/l-boss.png",
  "./icons/sprites/l-seven.png",
  "./icons/sprites/l-llama.png",
  "./icons/sprites/l-peely.png",
  "./icons/sprites/l-zeropoint.png",
  "./icons/sprites/l-grim.png",
  "./icons/sprites/l-vinijr.png",
  "./icons/sprites/l-batman.png",
  "./icons/sprites/l-pollo.png",
  "./icons/sprites/l-ironmouse.png",
  "./icons/sprites/l-johnwick.png",

  // Vignettes des variantes d'Override, precachees du temps ou elle etait la
  // saison en cours. Celles de Runners ne le sont pas : le gestionnaire fetch
  // les met en cache a la premiere consultation.
  "./icons/variants/jonesy-gold.png",
  "./icons/variants/jonesy-cheat.png",
  "./icons/variants/bush-gold.png",
  "./icons/variants/bush-cheat.png",
  "./icons/variants/adventure-gold.png",
  "./icons/variants/adventure-cheat.png",
  "./icons/variants/8bit-gold.png",
  "./icons/variants/8bit-cheat.png",
  "./icons/variants/sonic-gold.png",
  "./icons/variants/sonic-cheat.png",
  "./icons/variants/tails-gold.png",
  "./icons/variants/tails-cheat.png",
  "./icons/variants/shadow-gold.png",
  "./icons/variants/shadow-cheat.png",
  "./icons/variants/killswitch-gold.png",
  "./icons/variants/killswitch-cheat.png",
  "./icons/variants/jackrabbit-gold.png",
  "./icons/variants/jackrabbit-cheat.png",
  "./icons/variants/klombo-gold.png",
  "./icons/variants/klombo-cheat.png",
  "./icons/variants/crown-gold.png",
  "./icons/variants/crown-cheat.png",
  "./icons/variants/stormscout-gold.png",
  "./icons/variants/stormscout-cheat.png",
  "./icons/variants/crown-loot.png",
  "./icons/variants/xray-gold.png",
  "./icons/variants/xray-cheat.png",
  "./icons/variants/onigiri-gold.png",
  "./icons/variants/onigiri-cheat.png",
  "./icons/variants/overshield-gold.png",
  "./icons/variants/overshield-cheat.png",
  "./icons/variants/jonesy-loot.png",
  "./icons/variants/bush-loot.png",
  "./icons/variants/adventure-loot.png",
  "./icons/variants/8bit-loot.png",
  "./icons/variants/sonic-loot.png",
  "./icons/variants/tails-loot.png",
  "./icons/variants/shadow-loot.png",
  "./icons/variants/killswitch-loot.png",
  "./icons/variants/jackrabbit-loot.png",
  "./icons/variants/klombo-loot.png",
  "./icons/variants/stormscout-loot.png",
  "./icons/variants/xray-loot.png",
  "./icons/variants/crash-gold.png",
  "./icons/variants/crash-cheat.png",
  "./icons/variants/crash-loot.png",
  "./icons/variants/blinky-gold.png",
  "./icons/variants/blinky-cheat.png",
  "./icons/variants/blinky-loot.png",
  "./icons/variants/pond-gold.png",
  "./icons/variants/pond-cheat.png",
  "./icons/variants/pond-loot.png",
  "./icons/variants/jonesy-bounty.png",
  "./icons/variants/bush-bounty.png",
  "./icons/variants/adventure-bounty.png",
  "./icons/variants/8bit-bounty.png",
  "./icons/variants/sonic-bounty.png",
  "./icons/variants/tails-bounty.png",
  "./icons/variants/shadow-bounty.png",
  "./icons/variants/killswitch-bounty.png",
  "./icons/variants/jackrabbit-bounty.png",
  "./icons/variants/klombo-bounty.png",
  "./icons/variants/crown-bounty.png",
  "./icons/variants/stormscout-bounty.png",
  "./icons/variants/xray-bounty.png",
  "./icons/variants/onigiri-bounty.png",
  "./icons/variants/overshield-bounty.png",
  "./icons/variants/crash-bounty.png",
  "./icons/variants/blinky-bounty.png",
  "./icons/variants/pond-bounty.png",
  "./icons/variants/morgana-gold.png",
  "./icons/variants/morgana-cheat.png",
  "./icons/variants/morgana-loot.png",
  "./icons/variants/morgana-bounty.png",
  "./icons/variants/birthday-gold.png",
  "./icons/variants/birthday-cheat.png",
  "./icons/variants/birthday-loot.png",
  "./icons/variants/birthday-bounty.png",
  "./icons/variants/spookydash-gold.png",
  "./icons/variants/spookydash-cheat.png",
  "./icons/variants/spookydash-loot.png",
  "./icons/variants/spookydash-bounty.png",
  "./icons/variants/vampire-gold.png",
  "./icons/variants/vampire-cheat.png",
  "./icons/variants/vampire-loot.png",
  "./icons/variants/vampire-bounty.png",
  "./icons/variants/crown-trick.png",
  "./icons/variants/jonesy-trick.png",
  "./icons/variants/bush-trick.png",
  "./icons/variants/adventure-trick.png",
  "./icons/variants/8bit-trick.png",
  "./icons/variants/sonic-trick.png",
  "./icons/variants/tails-trick.png",
  "./icons/variants/shadow-trick.png",
  "./icons/variants/killswitch-trick.png",
  "./icons/variants/jackrabbit-trick.png",
  "./icons/variants/klombo-trick.png",
  "./icons/variants/stormscout-trick.png",
  "./icons/variants/xray-trick.png",
  "./icons/variants/onigiri-trick.png",
  "./icons/variants/overshield-trick.png",
  "./icons/variants/crash-trick.png",
  "./icons/variants/blinky-trick.png",
  "./icons/variants/pond-trick.png",
  "./icons/variants/morgana-trick.png",
  "./icons/variants/birthday-trick.png",
  "./icons/variants/spookydash-trick.png",
  "./icons/variants/vampire-trick.png",
  "./icons/variants/deer-trick.png",
  "./icons/variants/dumpster-trick.png",
  "./icons/variants/deer-gold.png",
  "./icons/variants/deer-cheat.png",
  "./icons/variants/deer-loot.png",
  "./icons/variants/deer-bounty.png",
  "./icons/variants/dumpster-gold.png",
  "./icons/variants/dumpster-cheat.png",
  "./icons/variants/dumpster-loot.png",
  "./icons/variants/dumpster-bounty.png",
  "./icons/variants/onigiri-loot.png",
  "./icons/variants/overshield-loot.png",

  // 15 octobre : Miel, Obsession et la ligne Coin-coin.
  "./icons/variants/jonesy-quack.png",
  "./icons/variants/bush-quack.png",
  "./icons/variants/adventure-quack.png",
  "./icons/variants/klombo-quack.png",
  "./icons/variants/spookydash-quack.png",
  "./icons/sprites/honey.png",
  "./icons/variants/honey-gold.png",
  "./icons/variants/honey-cheat.png",
  "./icons/variants/honey-loot.png",
  "./icons/variants/honey-bounty.png",
  "./icons/variants/honey-trick.png",
  "./icons/sprites/obsession.png",
  "./icons/variants/obsession-gold.png",
  "./icons/variants/obsession-cheat.png",
  "./icons/variants/obsession-loot.png",
  "./icons/variants/obsession-bounty.png",
  "./icons/variants/obsession-trick.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      // addAll echoue en bloc des qu'un fichier manque : on tolere les absents.
      // « reload » contourne le cache HTTP : sans lui, une nouvelle version
      // pouvait precacher l'ancien app.js encore frais chez le navigateur.
      .then((cache) => Promise.all(SHELL.map((url) =>
        cache.add(new Request(url, { cache: "reload" })).catch(() => null))))
  );
  // Pas de skipWaiting ici : le nouveau worker attend que l'utilisateur touche
  // « Recharger ». Le prendre d'office rechargeait la page en pleine partie,
  // et le bandeau de mise a jour ne s'affichait jamais.
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "skip-waiting") self.skipWaiting();
});

const putInCache = (request, response, event) => {
  if (response.ok) {
    const copy = response.clone();
    const saved = caches.open(CACHE).then((cache) => cache.put(request, copy));
    // Sans waitUntil, le navigateur peut arreter le worker avant l'ecriture.
    event?.waitUntil(saved);
  }
  return response;
};

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;   // polices Google : laisser passer

  // Navigation : reseau d'abord pour attraper les mises a jour, coquille en secours.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => putInCache(request, res, event))
        // caches.match rend une promesse, toujours vraie : le « || » d'avant
        // ne tentait jamais la seconde clef.
        .catch(async () => (await caches.match("./index.html")) || caches.match("./"))
    );
    return;
  }

  // Le catalogue de la saison change au fil des patchs : reseau d'abord.
  if (/\/sprites(-override|-legacy)?\.json$/.test(url.pathname)) {
    event.respondWith(
      fetch(request)
        .then((res) => putInCache(request, res, event))
        .catch(() => caches.match(request))
    );
    return;
  }

  // Le reste : cache d'abord, rafraichi en arriere-plan.
  event.respondWith(
    caches.match(request).then((hit) => {
      const network = fetch(request)
        .then((res) => putInCache(request, res, event))
        .catch(() => hit);
      if (hit) event.waitUntil(network);
      return hit || network;
    })
  );
});
