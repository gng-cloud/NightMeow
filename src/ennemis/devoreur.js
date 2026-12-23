/* Le Dévoreur de rêves, dernier boss. Il n'est blessé qu'au bon moment, sinon « Aucun effet ! ». Trois temps, un par tiers de sa vie :
   1. les bras : sa griffe frappe le sol et y reste coincée, c'est elle qu'on attaque ;
   2. le noir : seuls ses yeux se voient, on frappe quand ils s'ouvrent ;
   3. la cage où il tient le dormeur : elle ne casse que pendant qu'il reprend son souffle, après son rugissement. */
(() => {
  const { E, R, disc, lueur, sculpter } = NM.dessin;
  const NOIR = ['#030208', '#0a0616', '#140c28', '#22143c', '#362056'];
  const PART_ULTIME = .14, BONUS_ULTIME = 1.8, OUVERT = 1.5;
  const COINCEE = 2.6, YEUX_OUVERTS = 2.3, SOUFFLE = 3.4, ROND = 115;

  const oeil = (q, x, y, r) => { disc(x, y, r + 2, r * .75 + 2, '#000'); disc(x, y, r, r * .72, '#ff1830'); disc(x, y, r * .5, r * .5, '#ffb020'); R(x - 1, y - r * .6, 2, r * 1.2, '#1a0006'); lueur(x, y, r * 4, '#ff1020', .75); };
  const trait = (q, pts, c, w) => { q.strokeStyle = c; q.lineWidth = w; q.lineCap = q.lineJoin = 'round'; q.beginPath(); pts.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.stroke(); };
  const poly = (q, pts, c) => { q.fillStyle = c; q.beginPath(); pts.forEach(([x, y]) => q.lineTo(x, y)); q.closePath(); q.fill(); };

  /* Le corps, immense : cornes, bras trop longs, une gueule, des yeux partout, et les trophées des boss vaincus */
  function dessiner(q) {
    const x = 120, y = 115;
    lueur(x, y, 118, '#400860', 1); lueur(x, y + 30, 90, '#700818', .6);
    /* La fumée déchiquetée du bas */
    const bas = [[x - 66, y + 30]]; for (let i = 0; i <= 12; i++) bas.push([x - 72 + i * 12, y + (i % 2 ? 108 - (i % 3) * 8 : 76)]);
    bas.push([x + 66, y + 30]); poly(q, bas, '#06030e');
    /* Les bras, coudés, et leurs griffes */
    for (const d of [-1, 1]) {
      trait(q, [[x + d * 48, y - 14], [x + d * 104, y + 2], [x + d * 96, y + 72]], '#000', 24);
      trait(q, [[x + d * 48, y - 14], [x + d * 104, y + 2], [x + d * 96, y + 72]], '#1c1032', 17);
      trait(q, [[x + d * 50, y - 20], [x + d * 102, y - 4]], '#3a2460', 4);
      disc(x + d * 96, y + 76, 15, 11, '#1c1032');
      for (const k of [-13, -4, 5, 14]) { poly(q, [[x + d * 96 + k - 4, y + 78], [x + d * 96 + k + 4, y + 78], [x + d * 96 + k * 1.7, y + 112]], '#000'); poly(q, [[x + d * 96 + k - 2, y + 82], [x + d * 96 + k + 2, y + 82], [x + d * 96 + k * 1.65, y + 108]], '#e8e0d0'); }
    }
    q.drawImage(sculpter(160, 170, [E(80, 98, 62, 60, NOIR), E(80, 54, 46, 42, NOIR), E(34, 84, 26, 30, NOIR), E(126, 84, 26, 30, NOIR)], '#000'), x - 80, y - 85);
    /* Les cornes */
    for (const d of [-1, 1]) {
      const corne = [[x + d * 20, y - 62], [x + d * 40, y - 88], [x + d * 70, y - 98], [x + d * 80, y - 112], [x + d * 82, y - 90], [x + d * 62, y - 76], [x + d * 44, y - 54]];
      poly(q, corne, '#000'); trait(q, [[x + d * 34, y - 66], [x + d * 50, y - 84], [x + d * 74, y - 96]], '#5a3c78', 4);
    }
    /* Trophées : le chapeau carré du Prof et le chapeau de paille de l'épouvantail, pendus aux cornes */
    q.save(); q.translate(x - 58, y - 92); q.rotate(-.45); poly(q, [[-20, 0], [0, -9], [20, 0], [0, 9]], '#241850'); R(-10, 2, 20, 8, '#3c2c78'); trait(q, [[0, 0], [17, 6], [18, 20]], '#ffd040', 2); disc(18, 22, 3, 5, '#ffd040'); q.restore();
    q.save(); q.translate(x + 58, y - 92); q.rotate(.5); disc(0, 3, 24, 6, '#b08818'); disc(0, -4, 12, 10, '#e8c038'); R(-12, -3, 24, 4, '#c04050'); q.restore();
    /* Les yeux, nombreux */
    oeil(q, x - 19, y - 42, 11); oeil(q, x + 19, y - 42, 11); oeil(q, x, y - 62, 6); oeil(q, x - 42, y - 26, 5); oeil(q, x + 42, y - 26, 5);
    oeil(q, x - 52, y + 6, 4); oeil(q, x + 54, y + 12, 4); oeil(q, x - 34, y - 56, 3); oeil(q, x + 34, y - 56, 3);
    /* La gueule */
    disc(x, y + 4, 38, 23, '#000'); disc(x, y + 8, 32, 17, '#5a0414'); disc(x, y + 16, 18, 8, '#a01828');
    for (let i = -32; i <= 26; i += 9) { const h = 9 + Math.abs((i * 7) % 8); poly(q, [[x + i, y - 14 + Math.abs(i) * .18], [x + i + 7, y - 14 + Math.abs(i) * .18], [x + i + 3, y - 14 + h + Math.abs(i) * .18]], '#f4ecd0'); }
    for (let i = -28; i <= 22; i += 10) poly(q, [[x + i, y + 25 - Math.abs(i) * .2], [x + i + 7, y + 25 - Math.abs(i) * .2], [x + i + 3, y + 15 - Math.abs(i) * .2]], '#e0d4b0');
    /* Collier : la dent du dentiste, la vanne de la chaudière, le cadenas du coffre */
    trait(q, [[x - 56, y + 24], [x - 30, y + 46], [x, y + 54], [x + 30, y + 46], [x + 56, y + 24]], '#6a5a3a', 3);
    disc(x - 33, y + 50, 9, 8, '#f8f4e0'); R(x - 40, y + 50, 6, 13, '#f8f4e0'); R(x - 32, y + 50, 6, 13, '#e4dcc0');
    disc(x, y + 64, 12, 12, '#c02028'); disc(x, y + 64, 7, 7, '#14081c'); R(x - 12, y + 62, 24, 4, '#c02028'); R(x - 2, y + 52, 4, 24, '#c02028'); disc(x, y + 64, 3, 3, '#ff6050');
    R(x + 24, y + 50, 18, 15, '#e8c038'); trait(q, [[x + 28, y + 50], [x + 29, y + 43], [x + 37, y + 43], [x + 38, y + 50]], '#b08818', 3); R(x + 32, y + 55, 3, 6, '#140408');
  }

  /* La main plantée dans le sol */
  function griffe(q, x, y) {
    lueur(x, y + 10, 45, '#601020', .9);
    disc(x, y + 34, 40, 9, '#000'); for (const [dx, dy] of [[-34, 8], [-16, 12], [18, 11], [34, 6]]) trait(q, [[x, y + 34], [x + dx, y + 34 + dy * .6]], '#000', 2);
    trait(q, [[x + 4, y - 45], [x, y - 8]], '#000', 22); trait(q, [[x + 4, y - 45], [x, y - 8]], '#2a1848', 15);
    disc(x, y - 6, 24, 17, '#000'); disc(x, y - 8, 21, 14, '#2a1848');
    for (const k of [-19, -7, 7, 19]) { poly(q, [[x + k - 6, y - 2], [x + k + 6, y - 2], [x + k * 1.4, y + 36]], '#000'); poly(q, [[x + k - 3, y + 2], [x + k + 3, y + 2], [x + k * 1.38, y + 32]], '#f0e8d8'); }
    oeil(q, x, y - 9, 6);
  }

  /* La cage, le dormeur en pyjama dedans */
  function cage(q, x, y) {
    lueur(x, y, 52, '#806020', .9);
    R(x - 36, y + 34, 72, 10, '#2a2038'); R(x - 36, y + 34, 72, 3, '#8a80a8');
    /* le dormeur, recroquevillé */
    disc(x, y + 22, 20, 14, '#3f7a9a'); disc(x - 6, y + 17, 8, 8, '#5a9ab8'); disc(x + 3, y + 1, 13, 13, '#f2b286'); disc(x + 3, y - 8, 14, 7, '#321a28'); disc(x + 13, y - 2, 5, 8, '#321a28');
    R(x - 3, y + 1, 5, 1, '#2a1020'); R(x + 6, y + 1, 5, 1, '#2a1020'); disc(x + 4, y + 9, 2.5, 3, '#5a1830');
    for (let i = -32; i <= 32; i += 13) { R(x + i - 2, y - 28, 5, 62, '#1a1028'); R(x + i - 1, y - 28, 2, 62, '#a8a0c8'); }
    disc(x, y - 29, 37, 10, '#2a2038'); disc(x, y - 33, 26, 8, '#8a80a8'); R(x - 3, y - 48, 6, 12, '#8a80a8');
    R(x - 36, y - 3, 72, 4, '#8a80a8'); R(x - 7, y + 6, 14, 12, '#e8c038'); R(x - 1.5, y + 10, 3, 5, '#140408');
  }

  NM.objets['orbe-devoreur'] = [18, 18, () => { disc(9, 9, 8, 8, '#000'); disc(9, 9, 6, 6, '#70102c'); disc(9, 9, 3, 3, '#ff3050'); R(7, 6, 2, 2, '#ffd0d8'); }];

  /* Frappable ou non : le Dévoreur lui-même dans le noir, sa griffe coincée, sa cage quand il souffle */
  const ouvert = s => !s.transition && s.phase === 2 && s.etat === 'yeux';

  function rien(s, o) {
    if (s.combat.temps - (s.rebond ?? -9) < .8) return 0;
    s.rebond = s.combat.temps; NM.sons.jouer('paille');
    s.combat.effets.mot(o.x, Math.max(230, o.y - (o === s ? 300 : 170)), 'AUCUN EFFET !', 1.2);
    return 0;
  }

  /* Les dégâts qui comptent. Chaque temps du combat s'arrête à son tiers de vie. */
  function blesser(s, degats, coup) {
    const plancher = Math.round(s.vieMax * (3 - s.phase) / 3);
    degats = Math.max(1, Math.round(degats * OUVERT));
    if (coup?.ultime) {
      if (s.sort !== coup.ultime) { s.sort = coup.ultime; s.reste = Math.round(s.vieMax * PART_ULTIME); }
      degats = Math.min(Math.round(degats * BONUS_ULTIME), s.reste); s.reste -= degats;
    }
    degats = Math.min(degats, s.vie - plancher);
    s.vie -= degats;
    if (s.vie <= plancher && s.phase < 3) s.transition = true;
    return degats;
  }

  /* La griffe et la cage sont des cibles à part : ce qu'on leur enlève est retiré au Dévoreur */
  function relais(cle, etat, toile, dessin, echelle, rayon) {
    const toucher = (o, degats, coup) => {
      const s = o.maitre;
      if (!s || s.parti || s.transition || s.etat !== etat) return s ? rien(s, o) : 0;
      const n = blesser(s, degats, coup);
      if (s.vie <= 0) s.combat.vaincre(s);
      return n;
    };
    NM.spectres[cle] = {
      nom: cle, vie: 1, vitesse: 0, rayon, poids: 1e6, tenace: true, echelle, lueur: 0xff3050, toile,
      dessiner: q => dessin(q, toile[0] / 2, toile[1] / 2),
      invulnerable: o => !o.maitre || o.maitre.etat !== etat,
      sansEclat: o => !o.maitre || o.maitre.etat !== etat,
      encaisser: toucher,
      /* Ce que les flammes lui ont pris depuis la dernière image */
      maj(o) { if (o.retiree) { o.vie = 0; return; } const perdu = 1e6 - o.vie; if (perdu > 0) { o.vie = 1e6; toucher(o, perdu); } },
    };
  }
  relais('griffedevoreur', 'coincee', [100, 110], griffe, 2.4, 75);
  relais('cagedevoreur', 'souffle', [100, 110], cage, 2.8, 100);

  function cible(s, combat, cle, x, y) {
    const o = new NM.Spectre(combat, cle, x, y);
    Object.assign(o, { maitre: s, naissance: 0, vie: 1e6, vieMax: 1e6 });
    combat.spectres.push(o); o.afficher();
    return o;
  }
  const retirer = o => { if (o) { o.vie = 0; o.retiree = true; } };

  const borner = (combat, x, y) => { const l = combat.decor.limites; return [Phaser.Math.Clamp(x, l.x0 + 60, l.x1 - 60), Phaser.Math.Clamp(y, l.y0 + 40, l.y1 - 30)]; };
  const rond = (combat, x, y) => combat.add.ellipse(x, y, ROND * 2, ROND * 1.3, 0xff3050, .3).setStrokeStyle(8, 0xff5a78, .95).setDepth(NM.PROF.effetsSol + 3);
  const atteint = (c, x, y, r = ROND) => c.hauteur < 40 && Math.hypot(c.x - x, (c.y - y) / .65) < r;
  const annoncer = (s, combat, mot, couleur = '#ffe066') => {
    s.consigne?.destroy();
    const t = s.consigne = NM.texte(combat, NM.ecran.l / 2, 290, mot, couleur, 16, 1).setDepth(NM.PROF.ecran).setScrollFactor(0);
    t.setScale(Math.min(4, NM.ecran.l * .8 / t.width));
    combat.tweens.add({ targets: t, alpha: 0, delay: 1300, duration: 300 });
  };

  /* --- temps 1 : les griffes --- */
  /* `coince` : après ce coup, la main reste plantée */
  function viserGriffe(s, combat, coince) {
    const c = combat.chat, [x, y] = borner(combat, c.x + c.vx * .2, c.y + c.vy * .2);
    s.etat = 'vise'; s.minuteur2 = 1; s.coince = coince; s.but = [x, y];
    s.marque = rond(combat, x, y);
  }

  function bras(s, combat, o) {
    const g = s.bras ??= combat.add.graphics();
    g.clear();
    if (!o) return;
    const cote = o.x < s.x ? -1 : 1, x0 = s.x + cote * 130, y0 = s.y - 300, x1 = o.x, y1 = o.y - 130, xc = (x0 + x1) / 2 + cote * 120, yc = Math.min(y0, y1) - 130;
    g.setDepth(Math.max(s.y, o.y) - 1);
    for (const [w, c] of [[62, 0x000000], [44, 0x1c1032], [8, 0x3a2460]]) g.lineStyle(w, c).beginPath().moveTo(x0, y0).lineTo(xc, yc).lineTo(x1, y1).strokePath();
    g.fillStyle(0x1c1032).fillCircle(xc, yc, 30);
  }

  function griffes(s, dt, combat) {
    const c = combat.chat;
    /* Il flotte vers le haut de l'île, face au chat */
    const bx = Phaser.Math.Clamp(c.x, 560, 1360), by = 590, dx = bx - s.x, dy = by - s.y, d = Math.hypot(dx, dy) || 1;
    if (d > 20 && s.etat !== 'coincee') s.vers(dx / d, dy / d, dt);
    bras(s, combat, s.main);
    if (s.etat === 'vise') {
      s.minuteur2 -= dt; s.marque.setAlpha(.7 + .3 * Math.sin(s.temps * 30));
      if (s.minuteur2 > 0) return;
      const [x, y] = s.but;
      s.marque.destroy(); s.marque = null;
      NM.sons.jouer('special_choc'); combat.effets.onde(x, y, 1.6); combat.effets.poudre(x, y, 18); combat.effets.secouer(1.4);
      s.main = cible(s, combat, 'griffedevoreur', x, y);
      if (atteint(c, x, y)) combat.blesserChat(x, y);
      if (s.coince) { s.etat = 'coincee'; s.minuteur2 = COINCEE; annoncer(s, combat, 'GRIFFE COINCÉE ! FRAPPE !', '#8fe4ff'); NM.sons.jouer('ultime_pret'); combat.effets.halo(x, y - 60, 0x70d8ff, 4, 400, .9); }
      else { s.etat = 'leve'; s.minuteur2 = .3; }
      return;
    }
    if (s.etat === 'coincee') {
      s.main.tremble = s.minuteur2 < .7 ? 8 : 2;
      s.main.teinte = Math.floor(s.temps * 8) % 2 ? 0x90e0ff : 0xffffff;
      if ((s.minuteur2 -= dt) > 0) return;
      s.etat = 'leve'; s.minuteur2 = .3;
      return;
    }
    if (s.etat === 'leve') {
      if ((s.minuteur2 -= dt) > 0) return;
      retirer(s.main); s.main = null; bras(s, combat, null);
      s.etat = 'attend'; s.minuteur2 = s.coince ? 1 : .15;
      return;
    }
    if ((s.minuteur2 -= dt) > 0) return;
    /* Deux coups secs, puis celui qui se coince */
    s.rang = (s.rang + 1) % 3;
    if (s.rang === 1) annoncer(s, combat, 'ÉCARTE-TOI !', '#ff90a0');
    viserGriffe(s, combat, s.rang === 0);
  }

  /* --- temps 2 : le noir --- */
  function tracerYeux(s, combat, ouverts) {
    const g = s.yeux ??= combat.add.graphics().setDepth(NM.PROF.effets + 3);
    g.clear();
    if (s.etat === 'cache' || s.absent) return;
    const y = s.y - 90;
    for (const d of [-1, 1]) {
      const x = s.x + d * 62;
      if (ouverts) {
        g.fillStyle(0xff1830, .22).fillEllipse(x, y, 190, 130).fillStyle(0xff1830).fillEllipse(x, y, 96, 72).fillStyle(0xffb020).fillEllipse(x, y, 50, 50).fillStyle(0x1a0006).fillEllipse(x, y, 14, 56).fillStyle(0xffffff).fillCircle(x - 12, y - 12, 8);
      } else g.lineStyle(9, 0xff1830, .9).lineBetween(x - 36, y - d * 12, x + 36, y + d * 12);
    }
    /* Les petits yeux, autour */
    for (const [dx, dy] of [[-150, -80], [150, -60], [-110, 40], [125, 50], [0, -110]]) g.fillStyle(0xff1830, .5 + .4 * Math.sin(s.temps * 3 + dx)).fillEllipse(s.x + dx, y + dy, 16, 8).fillEllipse(s.x + dx + 26, y + dy, 16, 8);
  }

  function noir(s, dt, combat) {
    const c = combat.chat;
    if (s.etat === 'cache') {
      s.absent = true; tracerYeux(s, combat);
      if ((s.minuteur2 -= dt) > 0) return;
      const l = combat.decor.limites, a = Math.random() * 6.283;
      let x = Phaser.Math.Clamp(c.x + Math.cos(a) * 430, l.x0 + 150, l.x1 - 150), y = Phaser.Math.Clamp(c.y + Math.sin(a) * 260, l.y0 + 90, l.y1 - 30);
      if (Math.hypot(x - c.x, y - c.y) < 260) x = c.x < 960 ? c.x + 430 : c.x - 430;
      s.x = x; s.y = y; s.absent = false; s.etat = 'guet'; s.minuteur2 = 1.7; s.suivante = .35; NM.sons.jouer('spectre_apparait');
      return;
    }
    if (s.etat === 'guet') {
      tracerYeux(s, combat, false);
      if ((s.suivante -= dt) <= 0) {
        s.suivante = .55;
        const a = Math.atan2(c.y - s.y, c.x - s.x);
        for (const e of [-.3, 0, .3]) combat.tirer(s.x, s.y - 30, a + e, { image: 'orbe-devoreur', vitesse: 400, son: 'lancer', duree: 3 });
      }
      if ((s.minuteur2 -= dt) > 0) return;
      s.etat = 'yeux'; s.minuteur2 = YEUX_OUVERTS; annoncer(s, combat, 'SES YEUX ! FRAPPE !', '#8fe4ff'); NM.sons.jouer('ultime_pret');
      return;
    }
    if (s.etat === 'yeux') {
      tracerYeux(s, combat, true);
      if ((s.minuteur2 -= dt) > 0) return;
      /* Refermés, une griffe jaillit sous le chat */
      s.etat = 'sournois'; s.minuteur2 = .85; s.but = borner(combat, c.x, c.y); s.marque = rond(combat, ...s.but);
      NM.sons.jouer('boss');
      return;
    }
    tracerYeux(s, combat, false);
    if ((s.minuteur2 -= dt) > 0) return;
    const [x, y] = s.but;
    s.marque.destroy(); s.marque = null;
    combat.effets.onde(x, y, 1.6); combat.effets.secouer(1.4); NM.sons.jouer('special_choc');
    const main = combat.add.image(x, y, 'spectre-griffedevoreur').setOrigin(.5, .9).setScale(2.4).setDepth(y);
    combat.effets.ephemere(main, { alpha: 0 }, 450, 'Quad.easeIn');
    if (atteint(c, x, y)) combat.blesserChat(x, y);
    s.etat = 'cache'; s.minuteur2 = .7;
  }

  /* --- temps 3 : la cage --- */
  function prison(s, dt, combat) {
    const c = combat.chat;
    const dx = 960 - s.x, dy = 560 - s.y, d = Math.hypot(dx, dy) || 1;
    if (d > 16) { s.vers(dx / d, dy / d, dt, 260); }
    else if (!s.cage) { s.cage = cible(s, combat, 'cagedevoreur', s.x, s.y + 190); combat.effets.halo(s.cage.x, s.cage.y - 100, 0xffd060, 6, 600, .9); s.etat = 'attend'; s.minuteur2 = 1; s.coups2 = 0; }
    if (!s.cage) return;
    s.cage.teinte = s.etat === 'souffle' ? (Math.floor(s.temps * 8) % 2 ? 0x90ff90 : 0xffffff) : 0x8878a8;
    s.cage.tremble = s.etat === 'souffle' ? 3 : 0;
    if (s.etat === 'vise') {
      s.marques.forEach(m => m.o.setAlpha(.7 + .3 * Math.sin(s.temps * 30)));
      if ((s.minuteur2 -= dt) > 0) return;
      NM.sons.jouer('special_choc'); combat.effets.secouer(1.4);
      for (const { o, x, y } of s.marques) {
        o.destroy(); combat.effets.onde(x, y, 1.4); combat.effets.poudre(x, y, 10);
        const main = combat.add.image(x, y, 'spectre-griffedevoreur').setOrigin(.5, .9).setScale(2.4).setDepth(y);
        combat.effets.ephemere(main, { alpha: 0 }, 400, 'Quad.easeIn');
        if (atteint(c, x, y)) combat.blesserChat(x, y);
      }
      s.marques = []; s.etat = 'attend'; s.minuteur2 = .5;
      return;
    }
    if (s.etat === 'rugit') {
      s.tremble = 9;
      if ((s.minuteur2 -= dt) > 0) return;
      /* Le cri part en anneau : il faut le traverser d'un dash */
      s.etat = 'cri'; s.cri = 80; s.touche = false; s.anneau = combat.add.graphics().setDepth(NM.PROF.effetsSol + 4);
      NM.sons.jouer('ultime_choc'); combat.cameras.main.shake(700, .018, true);
      return;
    }
    if (s.etat === 'cri') {
      const avant = s.cri; s.cri += 900 * dt;
      s.anneau.clear().lineStyle(46, 0xff3050, .55).strokeEllipse(s.x, s.y, s.cri * 2, s.cri * 1.3).lineStyle(10, 0xffffff, .9).strokeEllipse(s.x, s.y, s.cri * 2, s.cri * 1.3);
      const r = Math.hypot(c.x - s.x, (c.y - s.y) / .65);
      if (!s.touche && r >= avant - 30 && r <= s.cri + 30) { s.touche = true; if (c.hauteur < 40) combat.blesserChat(s.x, s.y); }
      if (s.cri < 1300) return;
      s.anneau.destroy(); s.anneau = null;
      s.etat = 'souffle'; s.minuteur2 = SOUFFLE; s.coups2 = 0; annoncer(s, combat, 'IL REPREND SON SOUFFLE : CASSE LA CAGE !', '#8cff9c'); NM.sons.jouer('ultime_pret');
      return;
    }
    if (s.etat === 'souffle') {
      s.haut = -20 + Math.sin(s.temps * 7) * 16;
      if ((s.minuteur2 -= dt) > 0) return;
      s.haut = 0; s.etat = 'attend'; s.minuteur2 = 1;
      return;
    }
    if ((s.minuteur2 -= dt) > 0) return;
    if (s.coups2 >= 2) { s.etat = 'rugit'; s.minuteur2 = 1.1; annoncer(s, combat, 'IL VA RUGIR : PRÉPARE TON DASH !', '#ff90a0'); NM.sons.jouer('boss'); return; }
    s.coups2++;
    s.marques = [borner(combat, c.x, c.y), borner(combat, c.x - 300, c.y + 80), borner(combat, c.x + 300, c.y - 80)].map(([x, y]) => ({ x, y, o: rond(combat, x, y) }));
    s.etat = 'vise'; s.minuteur2 = 1;
    if (s.coups2 === 1 && combat.spectres.filter(o => o.cle === 'chauvesouris').length < 2) for (let i = 0; i < 2; i++) combat.apparaitre('chauvesouris');
  }

  /* Ce que le temps en cours a posé dans la pièce */
  function effacer(s) {
    s.marque?.destroy(); s.marque = null; s.marques?.forEach(m => m.o.destroy()); s.marques = [];
    s.anneau?.destroy(); s.anneau = null; s.bras?.destroy(); s.bras = null; s.yeux?.destroy(); s.yeux = null;
    s.consigne?.destroy(); s.consigne = null;
    retirer(s.main); s.main = null; retirer(s.cage); s.cage = null;
  }

  function changer(s, combat) {
    effacer(s); s.transition = false; s.phase++; s.haut = 0; s.absent = false; s.voile = 1;
    NM.sons.jouer('ultime_choc'); NM.sons.jouer('boss'); combat.cameras.main.shake(900, .02, true); combat.effets.megaImpact(s.x, s.y - 200);
    if (s.phase === 2) {
      s.nuit = combat.add.rectangle(0, 0, NM.L, NM.H, 0x000000).setAlpha(0).setOrigin(0).setDepth(NM.PROF.sol + 3);
      combat.tweens.add({ targets: s.nuit, alpha: .97, duration: 700 });
      combat.tweens.add({ targets: s, voile: 0, duration: 700 });
      s.absent = true; s.etat = 'cache'; s.minuteur2 = 1.4; s.rayon = 130;
      annoncer(s, combat, 'NOIR TOTAL... GUETTE SES YEUX !');
    } else {
      combat.tweens.add({ targets: s.nuit, alpha: 0, duration: 600, onComplete: () => { s.nuit?.destroy(); s.nuit = null; } });
      s.etat = 'recul'; s.minuteur2 = 0; s.rayon = 130;
      annoncer(s, combat, 'IL TIENT TON HUMAIN !');
    }
  }

  NM.spectres.devoreur = {
    nom: 'LE DÉVOREUR DE RÊVES', devise: 'La nuit ne finira jamais !', boss: true, vie: 1650, vitesse: 110, rayon: 130, poids: 1e6, tenace: true, echelle: 2.8, lueur: 0xff2040,
    toile: [240, 240],
    entree: { mots: 'Tes rêves\nsont à moi.', voix: 'voix_devoreur', parole: 4.8, tampon: 'GRRR !' },
    /* `mots` : sa dernière réplique ; `grand` : l'explosion finale ; `aube` : la partie se termine sur l'image au lever du soleil */
    triomphe: { avant: 'NUIT SANS FIN', apres: 'LE JOUR SE LÈVE !', texte: 'Le Dévoreur de rêves a disparu.', mots: 'La lumière…\nnon…', voix: 'voix_devoreur_fin', grand: true, aube: true },
    annonce: 'Frappe au bon moment !',
    dessiner,

    invulnerable: s => !ouvert(s),
    sansEclat: s => !ouvert(s),
    encaisser(s, degats, coup) { return ouvert(s) ? blesser(s, degats, coup) : rien(s, s); },

    maj(s, dt, combat) {
      s.phase ??= 1; s.etat = s.etat === 'plane' || !s.etat ? 'attend' : s.etat; s.minuteur2 ??= 1.2; s.rang ??= 0; s.marques ??= []; s.tremble = 0;
      if (s.transition) return changer(s, combat);
      /* Le chat reste visible quand il passe derrière lui */
      const c = combat.chat;
      if (s.phase !== 2) s.voile = c.y < s.y && Math.abs(c.x - s.x) < 320 ? .55 : 1;
      if (s.phase === 1) griffes(s, dt, combat);
      else if (s.phase === 2) noir(s, dt, combat);
      else prison(s, dt, combat);
    },
    ranger(s) { effacer(s); s.nuit?.destroy(); s.nuit = null; s.voile = 1; },
  };
})();
