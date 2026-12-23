/* Le vieux coffre, boss du grenier. Une seule attaque à la fois, toujours dans le même ordre :
   1. une pluie de jouets : des ronds rouges au sol, on s'en écarte ;
   2. des toupies : des traits rouges, puis elles filent le long des traits ;
   3. un cercle de cubes avec un passage, marqué en vert.
   Fermé, rien ne l'atteint. Quand il a craché ses jouets, il reste ouvert, à bout de souffle : c'est là qu'on frappe. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const BOIS = ['#1c0a04', '#4a2010', '#7a3c1c', '#b06830', '#e0a060'], OR = ['#6a4808', '#b08818', '#e8c038', '#fff088'];
  const PART_ULTIME = .2, BONUS_ULTIME = 1.8, OUVERT = 1.3;
  const SOUFFLE = 3.6, SOUFFLE_ENRAGE = 3;
  const CHUTE = 1.1, ROND = 100, ALLURE_TOUPIE = 700, ALLURE_CUBE = 300, PASSAGE = .5;

  NM.objets.balle = [20, 20, () => { disc(10, 10, 9, 9, '#4a0c14'); disc(10, 10, 7.5, 7.5, '#e84050'); R(3, 9, 14, 3, '#f4e9c8'); disc(7, 6, 2, 2, '#ffb0b0'); }];
  NM.objets.toupie = [22, 24, () => { disc(11, 10, 10, 6, '#102040'); disc(11, 10, 8.5, 4.5, '#4080e0'); R(3, 9, 16, 2, '#ffe066'); for (let i = 0; i < 9; i++) R(4 + i, 13 + i, 15 - i * 2, 1, '#2050a0'); R(10, 1, 2, 5, '#c89858'); }];
  NM.objets.cube = [20, 20, () => { R(1, 1, 18, 18, '#1a3018'); R(3, 3, 14, 14, '#60c070'); R(6, 6, 8, 8, '#f4e9c8'); R(8, 8, 4, 4, '#e84050'); }];

  /* Le corps du coffre ; `ouvert` : le couvercle basculé, le fond noir et la langue pendante */
  function dessiner(q, ouvert) {
    const x = 85, y = 95;
    lueur(x, y, 90, ouvert ? '#805010' : '#501880', .9);
    q.drawImage(sculpter(160, 76, [P([[10, 8], [150, 8], [144, 70], [16, 70]], BOIS, .55)], '#0c0402'), x - 80, y + 8);
    for (const dx of [-52, 46]) { R(x + dx, y + 16, 8, 62, OR[1]); R(x + dx + 1, y + 16, 3, 62, OR[2]); }
    for (const dy of [34, 56]) R(x - 68, y + dy, 136, 2, '#2a1008');
    if (ouvert) {
      q.drawImage(sculpter(160, 60, [P([[18, 6], [142, 6], [150, 50], [10, 50]], BOIS, .3)], '#0c0402'), x - 80, y - 78);
      R(x - 62, y - 68, 124, 34, '#7a2048'); for (let i = -56; i < 60; i += 20) R(x + i, y - 68, 4, 34, '#5a1434');
      disc(x, y + 14, 70, 22, '#0c0206'); disc(x + 8, y + 26, 30, 11, '#e85878'); R(x + 14, y + 26, 30, 26, '#e85878'); disc(x + 29, y + 52, 15, 8, '#e85878'); R(x + 8, y + 26, 2, 14, '#a83050');
      for (let i = -56; i <= 52; i += 18) { q.fillStyle = '#f4ecd0'; q.beginPath(); q.moveTo(x + i, y - 6); q.lineTo(x + i + 12, y - 6); q.lineTo(x + i + 6, y + 8); q.fill(); }
      /* Les yeux en spirale : il n'en peut plus */
      for (const d of [-1, 1]) { disc(x + d * 26, y - 17, 10, 10, '#f4ecd0'); q.strokeStyle = '#140408'; q.lineWidth = 2; q.beginPath(); for (let a = 0; a < 14; a += .4) q.lineTo(x + d * 26 + Math.cos(a) * a * .6, y - 17 + Math.sin(a) * a * .6); q.stroke(); }
    } else {
      q.drawImage(sculpter(160, 72, [E(80, 52, 74, 44, BOIS), P([[6, 48], [154, 48], [152, 68], [8, 68]], BOIS, .5)], '#0c0402'), x - 80, y - 46);
      for (const dx of [-52, 46]) { R(x + dx, y - 30, 8, 46, OR[1]); R(x + dx + 1, y - 30, 3, 46, OR[2]); }
      R(x - 72, y + 14, 144, 8, '#140402'); for (let i = -68; i <= 60; i += 13) { q.fillStyle = '#f4ecd0'; q.beginPath(); q.moveTo(x + i, y + 14); q.lineTo(x + i + 9, y + 14); q.lineTo(x + i + 4, y + 23); q.fill(); }
      for (const d of [-1, 1]) { q.fillStyle = '#140408'; q.beginPath(); q.moveTo(x + d * 38, y - 22); q.lineTo(x + d * 8, y - 4); q.lineTo(x + d * 34, y); q.fill(); disc(x + d * 25, y - 7, 6, 5, '#ffb020'); disc(x + d * 25, y - 7, 2, 3, '#fff8c0'); lueur(x + d * 25, y - 7, 20, '#ff8020', .9); }
    }
    R(x - 12, y + 26, 24, 24, OR[1]); R(x - 10, y + 28, 20, 8, OR[3]); disc(x, y + 39, 4, 4, '#140408'); R(x - 1.5, y + 40, 3, 8, '#140408');
  }

  /* Une image de plus pour le coffre ouvert : elle ne sert qu'à fabriquer la texture, ce spectre n'apparaît jamais */
  NM.spectres.coffreouvert = { toile: [170, 190], dessiner: q => dessiner(q, true) };

  const rond = (combat, x, y) => combat.add.ellipse(x, y, ROND * 2, ROND * 1.2, 0xff3050, .28).setStrokeStyle(8, 0xff5a78, .95).setDepth(NM.PROF.effetsSol);
  const auSol = (combat, x, y) => { const l = combat.decor.limites; return [Phaser.Math.Clamp(x, l.x0 + 40, l.x1 - 40), Phaser.Math.Clamp(y, l.y0 + 20, l.y1 - 20)]; };

  const ATTAQUES = {
    pluie: {
      annonce: 'PLUIE DE JOUETS !',
      debut(s) { s.salves = s.enrage ? 4 : 3; s.suivante = .5; },
      pendant(s, dt, combat) {
        const c = combat.chat;
        if (s.salves > 0 && (s.suivante -= dt) <= 0) {
          s.salves--; s.suivante = s.enrage ? .8 : 1; NM.sons.jouer('lancer');
          const cibles = [auSol(combat, c.x, c.y)];
          for (let i = 0; i < 4; i++) cibles.push(auSol(combat, c.x + Phaser.Math.Between(-460, 460), c.y + Phaser.Math.Between(-280, 280)));
          cibles.forEach(([x, y], i) => s.jouets.push({ genre: 'chute', x, y, t: 0, marque: rond(combat, x, y), image: combat.add.image(x, y - 900, ['balle', 'cube', 'toupie'][i % 3]).setScale(4).setDepth(NM.PROF.effets) }));
        }
        return s.salves === 0 && !s.jouets.length;
      },
    },
    toupies: {
      annonce: 'LES TOUPIES !',
      debut(s, combat) { s.vagues = s.enrage ? 3 : 2; ATTAQUES.toupies.viser(s, combat); },
      viser(s, combat) {
        const c = combat.chat, a = Math.atan2(c.y - s.y, c.x - s.x);
        s.tirs = [-.55, 0, .55].map(e => a + e); s.attente = 1;
        s.traits = combat.add.graphics().setDepth(NM.PROF.effetsSol).lineStyle(44, 0xff3050, .3);
        for (const u of s.tirs) s.traits.lineBetween(s.x, s.y, s.x + Math.cos(u) * 1900, s.y + Math.sin(u) * 1900);
      },
      pendant(s, dt, combat) {
        if (s.attente === null) return !s.jouets.length;
        if ((s.attente -= dt) > 0) return false;
        s.traits?.destroy(); s.traits = null; NM.sons.jouer('ruee');
        for (const u of s.tirs) s.jouets.push({ genre: 'file', x: s.x, y: s.y, vx: Math.cos(u) * ALLURE_TOUPIE, vy: Math.sin(u) * ALLURE_TOUPIE, t: 0, tourne: true, image: combat.add.image(s.x, s.y, 'toupie').setScale(3.6) });
        if (--s.vagues > 0) ATTAQUES.toupies.viser(s, combat); else s.attente = null;
        return false;
      },
    },
    cubes: {
      annonce: 'LA RONDE DES CUBES !',
      debut(s, combat) { s.cercles = s.enrage ? 2 : 1; ATTAQUES.cubes.viser(s, combat); },
      viser(s, combat) {
        const c = combat.chat;
        /* Le passage n'est jamais pile devant le chat : il faut s'y rendre */
        s.passage = Math.atan2(c.y - s.y, c.x - s.x) + Phaser.Math.FloatBetween(.55, .9) * (Math.random() < .5 ? -1 : 1); s.attente = 1.1;
        s.traits = combat.add.graphics().setDepth(NM.PROF.effetsSol).fillStyle(0x60ff90, .28).slice(s.x, s.y, 1500, s.passage - PASSAGE * .7, s.passage + PASSAGE * .7).fillPath();
      },
      pendant(s, dt, combat) {
        if (s.attente === null) return !s.jouets.length;
        if ((s.attente -= dt) > 0) return false;
        s.traits?.destroy(); s.traits = null; NM.sons.jouer('boum');
        for (let i = 0; i < 40; i++) {
          const u = i / 40 * Math.PI * 2;
          if (Math.abs(Phaser.Math.Angle.Wrap(u - s.passage)) < PASSAGE) continue;
          s.jouets.push({ genre: 'file', x: s.x, y: s.y, vx: Math.cos(u) * ALLURE_CUBE, vy: Math.sin(u) * ALLURE_CUBE, t: 0, image: combat.add.image(s.x, s.y, 'cube').setScale(3) });
        }
        if (--s.cercles > 0) { ATTAQUES.cubes.viser(s, combat); s.attente = 2; } else s.attente = null;
        return false;
      },
    },
  };
  const SALVE = ['pluie', 'toupies', 'cubes'];

  /* Fait tomber et filer les jouets en cours */
  function jouer(s, dt, combat) {
    const c = combat.chat, l = combat.decor.limites;
    s.jouets = s.jouets.filter(j => {
      j.t += dt;
      if (j.genre === 'chute') {
        const u = Math.min(1, j.t / CHUTE);
        j.image.setPosition(j.x, j.y - 900 * (1 - u * u)).setAngle(j.t * 300);
        if (u < 1) return true;
        j.image.destroy(); j.marque.destroy(); combat.effets.poudre(j.x, j.y, 10); NM.sons.jouer('impact');
        if (c.hauteur < 40 && Math.hypot(c.x - j.x, (c.y - j.y) / .6) < ROND) combat.blesserChat(j.x, j.y);
        return false;
      }
      j.x += j.vx * dt; j.y += j.vy * dt;
      j.image.setPosition(j.x, j.y - 40).setDepth(j.y).setAngle(j.tourne ? Math.sin(j.t * 30) * 14 : j.t * 360);
      if (c.hauteur < 40 && Math.hypot(c.x - j.x, c.y - j.y) < 24 + c.fiche.rayon * .6) combat.blesserChat(j.x, j.y);
      if (j.x > l.x0 - 80 && j.x < l.x1 + 80 && j.y > l.y0 - 80 && j.y < l.y1 + 80) return true;
      j.image.destroy(); return false;
    });
  }

  const effacer = s => { s.traits?.destroy(); s.traits = null; s.etoiles?.forEach(e => e.destroy()); s.etoiles = null; };
  const fermer = s => { effacer(s); s.ouvert = 0; s.sprite.setTexture('spectre-coffre'); };

  NM.spectres.coffre = {
    nom: 'LE VIEUX COFFRE', devise: 'Rien ne sort du grenier !', boss: true, vie: 1000, vitesse: 75, rayon: 130, poids: 60, tenace: true, echelle: 3, lueur: 0xffa040,
    toile: [170, 190],
    entree: { mots: 'Ouvre-moi donc,\nsi tu l\'oses.', voix: 'voix_coffre', parole: 4.2, tampon: 'CRAC !' },
    triomphe: { avant: 'GRENIER HANTÉ', apres: 'BIEN RANGÉ !', texte: 'Le vieux coffre est refermé. Le grenier est à vous !' },
    annonce: "Attends qu'il s'ouvre !",
    dessiner: q => dessiner(q, false),

    /* Fermé, il ne brûle pas non plus : voir Combat.consumer */
    invulnerable: s => !(s.ouvert > 0),

    encaisser(s, degats, coup) {
      if (!(s.ouvert > 0)) {
        if (s.temps - (s.dit ?? -9) > .8) { s.dit = s.temps; s.combat.effets.mot(s.x, s.y - 380, 'AUCUN EFFET !', 1.2); NM.sons.jouer('paille'); }
        return 0;
      }
      degats = Math.max(1, Math.round(degats * OUVERT));
      if (coup?.ultime) {
        if (s.sort !== coup.ultime) { s.sort = coup.ultime; s.reste = Math.round(s.vieMax * PART_ULTIME); }
        degats = Math.min(Math.round(degats * BONUS_ULTIME), s.reste); s.reste -= degats;
      }
      s.vie -= degats;
      return degats;
    },

    maj(s, dt, combat) {
      s.enrage = s.vie < s.vieMax / 2;
      s.rang ??= 0; s.repos ??= 1.6; s.jouets ??= []; s.ouvert ??= 0;
      const c = combat.chat;
      jouer(s, dt, combat);
      if (s.ouvert > 0) {
        s.ouvert -= dt; s.tremble = 2; s.haut = 0;
        s.etoiles ??= [0, 1, 2].map(() => combat.add.image(s.x, s.y, 'etoile').setScale(1.1).setDepth(NM.PROF.effets + 2));
        s.etoiles.forEach((e, i) => { const a = s.temps * 5 + i * 2.09; e.setPosition(s.x + Math.cos(a) * 150, s.y - 440 + Math.sin(a) * 40).setAngle(s.temps * 200); });
        if (s.ouvert <= 0) { fermer(s); s.repos = 1.4; combat.effets.bulle(s, 'CLAC !'); NM.sons.jouer('boum'); }
        return;
      }
      if (s.attaque) {
        s.tremble = s.jouets.length ? 0 : 5;
        if (!ATTAQUES[s.attaque].pendant(s, dt, combat)) return;
        s.attaque = null; s.ouvert = s.enrage ? SOUFFLE_ENRAGE : SOUFFLE;
        s.sprite.setTexture('spectre-coffreouvert'); combat.effets.mot(s.x, s.y - 500, 'OUVERT ! FRAPPE !', 1.4); NM.sons.jouer('ultime_pret');
        return;
      }
      if ((s.repos -= dt) <= 0) {
        s.attaque = SALVE[s.rang++ % SALVE.length]; combat.annoncer(ATTAQUES[s.attaque].annonce, 400); NM.sons.jouer('boss'); ATTAQUES[s.attaque].debut(s, combat);
        /* Énervé, il lâche aussi quelques mites */
        if (s.enrage && s.attaque === 'pluie' && !combat.spectres.some(o => o.cle === 'mite')) for (let i = 0; i < 3; i++) combat.apparaitre('mite');
        return;
      }
      /* Il avance par petits bonds */
      const dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy);
      s.haut = d > 360 ? Math.abs(Math.sin(s.temps * 8)) * 30 : 0;
      if (d > 360) s.vers(dx / d, dy / d, dt);
    },
    ranger(s) { effacer(s); s.jouets?.forEach(j => { j.image.destroy(); j.marque?.destroy(); }); s.jouets = []; },
  };
})();
