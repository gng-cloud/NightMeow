/* L'endroit unique qui joue les sons.
   Le jeu appelle NM.sons.jouer('nom') aux bons moments et NM.sons.musique('nom') au début d'une pièce.

   Remplacer un bruitage : dans BRUITAGES, mettre le chemin d'un fichier à la place de la recette,
   par exemple  baffe: 'sons/baffe.m4a'  (m4a ou mp3, lus par tous les navigateurs).

   Une recette est une liste de couches jouées ensemble :
     o  forme d'onde (square, triangle, sawtooth, sine) ou 'souffle' pour du bruit
     de, a  hauteur au début et à la fin, en hertz (pour un souffle : coupure du filtre)
     t  durée en secondes, d  départ différé, v  volume de 0 à 1 */
(() => {
  const notes = (o, hauteurs, pas, t, v) => hauteurs.map((h, i) => ({ o, de: h, a: h, t, d: i * pas, v }));
  /* Des crépitements de feu : n petits claquements répartis sur la durée, à partir de `d` */
  const crepite = (n, duree, v, d = 0) => Array.from({ length: n }, (_, i) => ({ o: 'souffle', de: 3500 + i * 977 % 3000, a: 1200, t: .045, d: d + (i + (i * 7 % 5) / 5) * duree / n, v }));
  const BRUITAGES = {
    /* Le déclenchement des pouvoirs offerts, et la course en feu de Plume */
    pouvoir_geant: [{ o: 'sawtooth', de: 45, a: 320, t: .65, v: .5 }, { o: 'souffle', de: 150, a: 2500, t: .65, v: .5 }, { o: 'sine', de: 140, a: 28, t: .9, d: .55, v: 1 }, { o: 'souffle', de: 1800, a: 70, t: .8, d: .55, v: .9 }],
    /* L'ours qui grogne : une voix très grave qui roule, et le souffle de la gorge */
    grognement: [{ o: 'grogne', de: 75, haut: 120, a: 48, t: 1.5, d: .25, v: .65 }],
    /* Des missiles : six départs à la suite, chacun avec sa mise à feu, son souffle de réacteur et son sifflement */
    pouvoir_chercheuses: Array.from({ length: 6 }, (_, i) => i * .11).flatMap(d => [{ o: 'sine', de: 150, a: 45, t: .16, d, v: .9 }, { o: 'souffle', de: 500, a: 4200, t: .75, d, v: .85 }, { o: 'sawtooth', de: 110, a: 520, t: .6, d, v: .22 }, { o: 'sine', de: 1100, a: 2600, t: .55, d: d + .04, v: .18 }]),
    pouvoir_cafe: [{ o: 'souffle', de: 250, a: 3200, t: .6, v: 1 }, ...notes('sine', [260, 390, 310, 520, 420, 680], .07, .09, 0.8), ...crepite(14, 1.1, 0.8, .2)],
    pouvoir_onde: [{ o: 'sine', de: 150, a: 35, t: .5, v: .8 }, { o: 'souffle', de: 200, a: 3500, t: .45, v: .9 }, { o: 'brasier', t: 1.7, v: 1 }, ...crepite(55, 1.6, .7, .05)],
    pouvoir_double: [{ o: 'square', de: 260, a: 1500, t: .28, v: 0.48 }, ...notes('square', [988, 1319, 988, 1319, 1976], .06, .08, 0.4), { o: 'souffle', de: 500, a: 4500, t: .5, d: .1, v: 1 }, ...crepite(8, .5, 0.72, .3)],
    pouvoir_dash: [{ o: 'souffle', de: 200, a: 4000, t: .5, v: .9 }, { o: 'brasier', t: 3.2, v: 1 }, ...crepite(130, 3.1, .75)],
    course_feu: [{ o: 'souffle', de: 3200, a: 250, t: .3, v: .65 }, ...crepite(5, .25, .7)],
    valider: notes('square', [660, 990], .07, .1, .3),
    lancer: [{ o: 'triangle', de: 340, a: 980, t: .12, v: .4 }, { o: 'souffle', de: 900, a: 3000, t: .1, v: .3 }],
    baffe: [{ o: 'souffle', de: 2600, a: 500, t: .12, v: .9 }],
    esquive: [{ o: 'souffle', de: 700, a: 4200, t: .2, v: .4 }, { o: 'triangle', de: 260, a: 720, t: .15, v: .3 }],
    impact: [{ o: 'souffle', de: 1900, a: 250, t: .13, v: .7 }, { o: 'square', de: 210, a: 55, t: .13, v: .45 }],
    special: [{ o: 'square', de: 160, a: 760, t: .36, v: .28 }, { o: 'souffle', de: 300, a: 2400, t: .36, v: .22 }],
    special_choc: [{ o: 'sine', de: 130, a: 32, t: .6, v: 1 }, { o: 'souffle', de: 1500, a: 90, t: .55, v: .8 }],
    special_pret: notes('triangle', [740, 1110], .06, .12, .35),
    ultime: [{ o: 'sawtooth', de: 70, a: 420, t: .8, v: .32 }, { o: 'square', de: 140, a: 850, t: .8, v: .16 }, { o: 'souffle', de: 200, a: 3000, t: .85, v: .3 }],
    /* Miaou : la voix monte puis retombe, à travers un filtre qui s'ouvre et se referme */
    miaou: [{ o: 'miaou', de: 520, haut: 880, a: 430, t: .75, d: .95, v: .9 }],
    /* Pour le film d'ouverture : un ronflement, et le babil qui accompagne les répliques */
    ronfle: [{ o: 'sawtooth', de: 70, a: 110, t: .55, v: .3 }, { o: 'souffle', de: 500, a: 250, t: .8, d: .6, v: .25 }],
    parole: notes('square', [520, 660, 580, 700, 540, 640, 600, 500], .09, .05, .16),
    /* Le cri de chat qui termine chaque coup ultime : voir CRI_FINAL, il part quand la voix a fini */
    miaou_bouboule: [{ o: 'miaou', de: 420, haut: 720, a: 340, t: .9, v: 1, vib: 30 }],
    miaou_sidonie: [{ o: 'miaou', de: 700, haut: 1150, a: 560, t: 1.1, v: 1, vib: 40 }],
    miaou_plume: [{ o: 'miaou', de: 950, haut: 1500, a: 850, t: .7, v: 1, vib: 60 }],
    voix_mega: 'sons/mega-baffe.m4a',
    voix_tempete: 'sons/tempete-de-pelotes.m4a',
    voix_cafe: 'sons/surdose-de-cafe.m4a',
    /* La même à chaque boss battu */
    fanfare_boss: 'sons/fanfare-boss.mp3',
    voix_titre: 'sons/night-meow.mp3',
    voix_boss: 'sons/boss-zero.mp3',
    voix_dentiste: 'sons/boss-dentiste.mp3',
    voix_chaudiere: 'sons/boss-chaudiere.mp3',
    voix_epouvantail: 'sons/boss-epouvantail.mp3',
    voix_coffre: 'sons/boss-coffre.mp3',
    voix_devoreur: 'sons/boss-devoreur-arrivee.mp3',
    voix_devoreur_fin: 'sons/boss-devoreur-defaite.mp3',
    /* Sidonie, la diva : miaulements longs qui tremblent, harpe, sifflement des pelotes qui tombent et explosions */
    pelote: [{ o: 'triangle', de: 620, a: 180, t: .09, v: .5 }, { o: 'sine', de: 500, a: 1250, t: .12, d: .03, v: .35 }],
    diva_pelote: [{ o: 'miaou', de: 700, haut: 1050, a: 640, t: .45, v: .8, vib: 30 }, { o: 'triangle', de: 220, a: 1100, t: .35, v: .4 }],
    diva_ultime: [...notes('triangle', [523, 659, 784, 988, 1175, 1319, 1568, 1976], .045, .3, .35)],
    sifflet: [{ o: 'sine', de: 1900, a: 480, t: .27, v: .35 }],
    boum: [{ o: 'souffle', de: 6500, a: 180, t: .5, v: 1 }, { o: 'square', de: 240, a: 42, t: .4, v: .6 }, { o: 'triangle', de: 520, a: 60, t: .25, v: .7 }],
    /* Plume, survoltée : petits coups secs, cris aigus et rapides */
    griffe: [{ o: 'souffle', de: 6000, a: 1600, t: .07, v: .8 }, { o: 'triangle', de: 880, a: 1750, t: .06, v: .3 }],
    ruee: [{ o: 'miaou', de: 1000, haut: 1500, a: 900, t: .22, v: .8 }, { o: 'sawtooth', de: 1700, a: 180, t: .28, v: .25 }, { o: 'souffle', de: 500, a: 6000, t: .25, v: .5 }],
    cafe_ultime: [...notes('square', [880, 1320, 932, 1397, 988, 1480, 1047, 1568, 1109, 1661], .045, .07, .25),
      { o: 'sawtooth', de: 180, a: 1900, t: .55, v: .25 }],
    eclair: [{ o: 'souffle', de: 7000, a: 1200, t: .09, v: .9 }, { o: 'square', de: 1600, a: 220, t: .1, v: .35 }],
    cafe_final: [{ o: 'souffle', de: 5000, a: 90, t: .9, v: 1 }, { o: 'sine', de: 150, a: 30, t: .8, v: 1 }, { o: 'square', de: 330, a: 50, t: .45, v: .5 }, { o: 'miaou', de: 800, haut: 1300, a: 500, t: .8, d: .25, v: .9, vib: 60 }],
    ultime_choc: [{ o: 'sine', de: 110, a: 24, t: 1.2, v: 1 }, { o: 'souffle', de: 2600, a: 60, t: 1.1, v: 1 }, { o: 'square', de: 90, a: 28, t: .5, v: .45 }],
    ultime_pret: notes('square', [523, 659, 784, 1047], .08, .16, .3),
    coup_recu: [{ o: 'sawtooth', de: 520, a: 130, t: .22, v: .42 }, { o: 'souffle', de: 1200, a: 300, t: .12, v: .4 }],
    chat_ko: notes('square', [440, 349, 262, 175], .16, .22, .32),
    spectre_apparait: [{ o: 'sine', de: 240, a: 520, t: .3, v: .22 }],
    spectre_vaincu: [{ o: 'square', de: 420, a: 1300, t: .13, v: .22 }, { o: 'souffle', de: 3000, a: 700, t: .22, v: .3 }],
    encre: [{ o: 'triangle', de: 900, a: 280, t: .13, v: .35 }],
    bonus: notes('square', [659, 880, 1319], .06, .13, .3),
    reveil_sonne: notes('square', [1400, 1180, 1400, 1180], .055, .055, .2),
    dormeur_touche: [{ o: 'triangle', de: 300, a: 150, t: .3, v: .6 }, { o: 'square', de: 152, a: 76, t: .3, v: .16 }],
    vague: notes('square', [392, 392, 587], .11, .14, .28),
    victoire: notes('square', [523, 659, 784, 1047, 784, 1047], .12, .2, .3),
    defaite: notes('triangle', [392, 330, 262, 196], .22, .32, .5),
    boss: [{ o: 'sawtooth', de: 90, a: 45, t: .9, v: .6 }],
    /* Le cauchemar du dentiste */
    roulette: [{ o: 'sawtooth', de: 1500, a: 2300, t: .45, v: .16 }, { o: 'square', de: 2100, a: 1700, t: .45, v: .08 }],
    aiguille: [{ o: 'triangle', de: 2400, a: 600, t: .12, v: .35 }],
    reflet: notes('sine', [1568, 2093, 2637], .04, .14, .25),
    /* Le cauchemar du jardin */
    tonnerre: [{ o: 'souffle', de: 5000, a: 60, t: 1.3, v: 1 }, { o: 'sine', de: 90, a: 28, t: 1.1, v: .8 }],
    croa: [{ o: 'sawtooth', de: 420, a: 260, t: .16, v: .3 }, { o: 'sawtooth', de: 390, a: 230, t: .18, d: .2, v: .3 }],
    terre: [{ o: 'souffle', de: 900, a: 90, t: .4, v: .8 }, { o: 'sine', de: 140, a: 50, t: .3, v: .5 }],
    graines: [{ o: 'square', de: 900, a: 300, t: .09, v: .2 }, { o: 'souffle', de: 4000, a: 900, t: .1, v: .3 }],
    paille: [{ o: 'souffle', de: 3000, a: 1200, t: .25, v: .35 }],
    /* Le cauchemar du grenier */
    melodie: notes('sine', [1319, 1047, 880, 1175, 988, 1319], .2, .35, .22),
    /* Le cauchemar de la cave */
    toile: [{ o: 'souffle', de: 3200, a: 900, t: .16, v: .35 }, { o: 'sine', de: 900, a: 300, t: .16, v: .25 }],
    englue: [{ o: 'triangle', de: 200, a: 90, t: .25, v: .5 }, { o: 'souffle', de: 900, a: 200, t: .2, v: .4 }],
    plouf: [{ o: 'sine', de: 420, a: 130, t: .12, v: .35 }, { o: 'souffle', de: 1400, a: 500, t: .1, v: .25 }],
    vapeur: [{ o: 'souffle', de: 7000, a: 2000, t: .7, v: .7 }, { o: 'sine', de: 300, a: 180, t: .5, v: .2 }],
  };
  const CRI_FINAL = { voix_mega: 'miaou_bouboule', voix_tempete: 'miaou_sidonie', voix_cafe: 'miaou_plume' };
  /* duree : longueur exacte de la boucle, en secondes */
  const MUSIQUES = {
    examen: { fichier: 'sons/nightmeow-boucle-8bits.m4a', duree: 76.8 },
    boss: { fichier: 'sons/nightmeow-boss2-8bits.m4a', duree: 40.8511 },
    /* Niveau 2 : « La fraise » pour les salles, « La salle d'attente » pour le dentiste. `marge` : le silence que le MP3 ajoute au début. */
    dentiste: { fichier: 'sons/stage2-la-fraise.mp3', duree: 45.7143, marge: 1105 / 44100 },
    'boss-dentiste': { fichier: 'sons/stage2-salle-d-attente.mp3', duree: 43.6332, marge: 1105 / 44100 },
    /* Niveau 3 : « Sur la pointe des marches » pour les salles, « Le vieux foyer » pour la chaudière. `marge` : le silence que l'AAC ajoute au début. */
    cave: { fichier: 'sons/stage3-sur-la-pointe-des-marches.m4a', duree: 2194286 / 32000, marge: 2112 / 32000 },
    'boss-cave': { fichier: 'sons/stage3-le-vieux-foyer.m4a', duree: 64, marge: 2112 / 32000 },
    /* Niveau 4 : « La ronde des taupes » pour les salles, « Ne te retourne pas » pour l'épouvantail. */
    jardin: { fichier: 'sons/stage4-la-ronde-des-taupes.m4a', duree: 1861818 / 32000, marge: 2112 / 32000 },
    'boss-jardin': { fichier: 'sons/stage4-ne-te-retourne-pas.m4a', duree: 80, marge: 2112 / 32000 },
    /* Niveau 6 : la poursuite « Aux trousses », un palier par zone ; « Le requiem du Dévoreur » ; « La valse des souvenirs » pour l'album. */
    nuit1: { fichier: 'sons/stage6-poursuite-1.m4a', duree: 877714 / 32000, marge: 2112 / 32000 },
    nuit2: { fichier: 'sons/stage6-poursuite-2.m4a', duree: 819200 / 32000, marge: 2112 / 32000 },
    nuit3: { fichier: 'sons/stage6-poursuite-3.m4a', duree: 768000 / 32000, marge: 2112 / 32000 },
    nuit4: { fichier: 'sons/stage6-poursuite-4.m4a', duree: 722824 / 32000, marge: 2112 / 32000 },
    'boss-nuit': { fichier: 'sons/stage6-le-requiem.m4a', duree: 4937143 / 32000, marge: 2112 / 32000 },
    fin: { fichier: 'sons/stage6-la-valse-des-souvenirs.m4a', duree: 2363077 / 32000, marge: 2112 / 32000 },
    /* Niveau 5 : « Sur la pointe des pattes » pour les salles, « Le vieux coffre » pour le coffre. */
    grenier: { fichier: 'sons/stage5-sur-la-pointe-des-pattes.m4a', duree: 76.8, marge: 2112 / 32000 },
    'boss-grenier': { fichier: 'sons/stage5-le-vieux-coffre.m4a', duree: 76.8, marge: 2112 / 32000 },
    cinematique: { fichier: 'sons/cinematique-coeur.mp3', duree: 18.051 },
  };
  const VOLUME = { musique: .34, bruitages: .5 };

  let ctx = null, sortie, voieMusique, voieBruits, souffle, voulue = null, enCours = null, secours = null, muet = false;
  try { muet = localStorage.getItem('nightmeow-muet') === '1'; } catch {}
  const fichiers = {}, dernier = {};

  function ouvrir() {
    if (ctx) return ctx;
    const C = window.AudioContext ?? window.webkitAudioContext;
    if (!C) return null;
    ctx = new C();
    const voie = (v, vers) => { const g = ctx.createGain(); g.gain.value = v; g.connect(vers); return g; };
    /* Le limiteur évite la saturation quand beaucoup de coups tombent ensemble */
    const limite = ctx.createDynamicsCompressor(); limite.threshold.value = -10; limite.ratio.value = 8; limite.attack.value = .003; limite.connect(ctx.destination);
    sortie = voie(muet ? 0 : 1, limite); voieMusique = voie(VOLUME.musique, sortie); voieBruits = voie(VOLUME.bruitages, sortie);
    souffle = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate);
    const d = souffle.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ctx;
  }

  function miaou(de, haut, a, t, d, v, vib, vers = voieBruits) {
    const t0 = ctx.currentTime + d, s = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.type = 'sawtooth'; s.frequency.setValueAtTime(de, t0); s.frequency.linearRampToValueAtTime(haut, t0 + t * .35); s.frequency.exponentialRampToValueAtTime(a, t0 + t);
    f.type = 'bandpass'; f.Q.value = 4; f.frequency.setValueAtTime(900, t0); f.frequency.linearRampToValueAtTime(2300, t0 + t * .4); f.frequency.exponentialRampToValueAtTime(800, t0 + t);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + .08); g.gain.setValueAtTime(v, t0 + t * .6); g.gain.exponentialRampToValueAtTime(.001, t0 + t);
    s.connect(f).connect(g).connect(vers); s.start(t0); s.stop(t0 + t + .02);
    /* vib : la voix qui tremble, en hertz d'écart */
    if (vib) { const l = ctx.createOscillator(), p = ctx.createGain(); l.frequency.value = 8; p.gain.value = vib; l.connect(p).connect(s.frequency); l.start(t0); l.stop(t0 + t + .02); }
  }

  /* La voix passe devant : la musique et les bruitages s'effacent le temps qu'elle parle */
  function effacer(voie, v, duree) {
    const t = ctx.currentTime, fin = t + duree;
    voie.gain.cancelScheduledValues(t); voie.gain.setValueAtTime(v * .3, t); voie.gain.setValueAtTime(v * .3, fin); voie.gain.linearRampToValueAtTime(v, fin + .4);
  }
  /* `cri` : le son de chat qui suit la voix */
  function parler(b, cri) {
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = b; g.gain.value = 1.2; s.connect(g).connect(sortie);
    effacer(voieMusique, VOLUME.musique, b.duration); effacer(voieBruits, VOLUME.bruitages, b.duration);
    s.start();
    /* Il passe à côté des bruitages, encore baissés, pour ne pas être couvert par eux */
    for (const c of BRUITAGES[cri] ?? []) {
      miaou(c.de, c.haut, c.a, c.t, b.duration + .05, c.v * .75, c.vib, sortie);
      effacer(voieBruits, VOLUME.bruitages, b.duration + c.t);
    }
  }

  /* Grognement : deux dents de scie très graves, hachées par un roulement, et un souffle de gorge */
  function grogne(de, haut, a, t, d, v) {
    const t0 = ctx.currentTime + d, f = ctx.createBiquadFilter(), g = ctx.createGain(), rouler = ctx.createGain(), l = ctx.createOscillator(), p = ctx.createGain();
    f.type = 'lowpass'; f.Q.value = 6; f.frequency.setValueAtTime(350, t0); f.frequency.linearRampToValueAtTime(950, t0 + t * .35); f.frequency.exponentialRampToValueAtTime(250, t0 + t);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + .12); g.gain.setValueAtTime(v, t0 + t * .65); g.gain.exponentialRampToValueAtTime(.001, t0 + t);
    rouler.gain.value = .65; l.type = 'square'; l.frequency.setValueAtTime(24, t0); l.frequency.linearRampToValueAtTime(34, t0 + t * .4); l.frequency.linearRampToValueAtTime(18, t0 + t); p.gain.value = .35; l.connect(p).connect(rouler.gain);
    rouler.connect(f).connect(g).connect(voieBruits);
    const sources = [1, 1.51].map(k => { const s = ctx.createOscillator(); s.type = 'sawtooth'; s.frequency.setValueAtTime(de * k, t0); s.frequency.linearRampToValueAtTime(haut * k, t0 + t * .35); s.frequency.exponentialRampToValueAtTime(a * k, t0 + t); s.connect(rouler); return s; });
    const n = ctx.createBufferSource(), nv = ctx.createGain(); n.buffer = souffle; n.loop = true; nv.gain.value = .5; n.connect(nv).connect(rouler);
    for (const s of [...sources, n, l]) { s.start(t0); s.stop(t0 + t + .02); }
  }

  /* Un feu qui ronfle : du souffle en boucle, dont le volume et la clarté vacillent au hasard */
  function brasier(t, d, v) {
    const t0 = ctx.currentTime + d, n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), vacille = ctx.createGain(), g = ctx.createGain(), pas = Math.ceil(t * 18);
    n.buffer = souffle; n.loop = true; f.type = 'lowpass';
    f.frequency.setValueCurveAtTime(Float32Array.from({ length: pas }, () => 350 + Math.random() * 1400), t0, t);
    vacille.gain.setValueCurveAtTime(Float32Array.from({ length: pas }, () => .35 + Math.random() * .65), t0, t);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + .15); g.gain.setValueAtTime(v, t0 + t * .7); g.gain.exponentialRampToValueAtTime(.001, t0 + t);
    n.connect(f).connect(vacille).connect(g).connect(voieBruits); n.start(t0, Math.random()); n.stop(t0 + t + .02);
  }

  function couche({ o, de, haut, a, t, d = 0, v, vib }, hauteur) {
    if (o === 'brasier') return brasier(t, d, v);
    if (o === 'grogne') return grogne(de * hauteur, haut * hauteur, a * hauteur, t, d, v);
    if (o === 'miaou') return miaou(de * hauteur, haut * hauteur, a * hauteur, t, d, v, vib);
    const t0 = ctx.currentTime + d, g = ctx.createGain();
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + .005); g.gain.exponentialRampToValueAtTime(.001, t0 + t);
    g.connect(voieBruits);
    let s, reglage;
    if (o === 'souffle') {
      s = ctx.createBufferSource(); s.buffer = souffle; const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 2; reglage = f.frequency; s.connect(f).connect(g);
      s.start(t0, Math.random() * .3);
    } else { s = ctx.createOscillator(); s.type = o; reglage = s.frequency; s.connect(g); s.start(t0); }
    reglage.setValueAtTime(de * hauteur, t0); reglage.exponentialRampToValueAtTime(a * hauteur, t0 + t);
    s.stop(t0 + t + .02);
  }

  const charger = chemin => fichiers[chemin] ??= fetch(chemin).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(b => new Promise((ok, non) => ctx.decodeAudioData(b, ok, non)));

  async function lancerMusique() {
    const nom = voulue, m = MUSIQUES[nom];
    if (!m || enCours?.nom === nom || !ctx) return;
    enCours?.source?.stop(); secours?.pause(); enCours = { nom };
    try {
      const son = await charger(m.fichier);
      if (voulue !== nom) return;
      const s = ctx.createBufferSource(); s.buffer = son; s.loop = true; 
      /* Certains navigateurs gardent le petit silence que l'AAC ajoute au début : on le saute pour que la boucle soit nette */
      s.loopStart = son.duration > m.duree + .015 ? m.marge ?? 1024 / 44100 : 0; s.loopEnd = Math.min(s.loopStart + m.duree, son.duration);
      s.connect(voieMusique); s.start(0, s.loopStart); enCours = { nom, source: s };
    } catch {
      /* Page ouverte par double-clic : le navigateur refuse de lire le fichier en mémoire, un lecteur ordinaire prend le relais. */
      secours = new Audio(m.fichier); secours.loop = true; secours.volume = VOLUME.musique; secours.muted = muet; secours.play().catch(() => { enCours = null; });
    }
  }

  /* Les navigateurs n'autorisent le son qu'après un geste : chaque appui réveille le son s'il dort. */
  const reveiller = () => { if (!ouvrir()) return; if (ctx.state !== 'running') ctx.resume().catch(() => {}); lancerMusique(); for (const r of Object.values(BRUITAGES)) if (typeof r === 'string') charger(r).catch(() => {}); };
  for (const e of ['pointerdown', 'pointerup', 'touchend', 'keydown']) addEventListener(e, reveiller, { capture: true, passive: true });
  /* Silence quand on quitte la page ou qu'on verrouille le téléphone */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { ctx?.suspend(); secours?.pause(); } else { ctx?.resume().catch(() => {}); secours?.play().catch(() => {}); }
  });

  NM.sons = {
    noms: Object.keys(BRUITAGES),
    get muet() { return muet; },
    /* Vrai tant que le navigateur attend un clic, une touche ou un contact pour laisser sortir le son */
    get bloque() { return ctx?.state !== 'running'; },
    reveiller,
    couper(oui = !muet) {
      muet = oui; if (sortie) sortie.gain.value = muet ? 0 : 1; if (secours) secours.muted = muet;
      try { localStorage.setItem('nightmeow-muet', muet ? '1' : '0'); } catch {}
    },
    jouer(nom) {
      const r = BRUITAGES[nom];
      if (!r) return console.warn('Son inconnu :', nom);
      if (!ctx || ctx.state !== 'running' || muet) return;
      /* Le même son deux fois au même instant ne ferait que saturer */
      if (ctx.currentTime - (dernier[nom] ?? -1) < .04) return;
      dernier[nom] = ctx.currentTime;
      const hauteur = .94 + Math.random() * .12;
      if (Array.isArray(r)) r.forEach(c => couche(c, c.o === 'souffle' || r.length < 3 ? hauteur : 1));
      else charger(r).then(b => parler(b, CRI_FINAL[nom]))
        /* Page ouverte par double-clic : comme pour la musique, un lecteur ordinaire prend le relais */
        .catch(() => new Audio(r).play().catch(() => {}));
    },
    musique(nom) { voulue = nom; if (nom) lancerMusique(); else { enCours?.source?.stop(); secours?.pause(); enCours = null; } },
    /* Pour les tests */
    etat: () => ({ contexte: ctx?.state, musique: enCours?.nom, boucle: !!enCours?.source, secours: !!secours && !secours.paused, muet }),
    analyseur() { const a = ctx.createAnalyser(); a.fftSize = 2048; sortie.connect(a); return a; },
  };
})();
