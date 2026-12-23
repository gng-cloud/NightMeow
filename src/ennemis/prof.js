/* Maître Zéro Pointé (le Prof), boss du cauchemar de l'examen : toque, lunettes et règle. Il marche sur le dormeur pour lui crier dessus,
   et se défend contre le chat : coup de règle, pluie de zéros, grand saut et interrogation surprise. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const NUIT = ['#0c0820', '#1c1440', '#30245c', '#4c3c80', '#7460a8'];
  const PEAU = ['#10303c', '#1c5868', '#2c8c88', '#58c4a8', '#a8f0cc', '#eafff0'];
  /* Ce qu'un même coup ultime peut lui enlever au plus, en part de sa vie */
  const PART_ULTIME = .25, BONUS_ULTIME = 2.6;

  const pousser = (s, x, y) => { const l = s.combat.decor.limites; s.x = Phaser.Math.Clamp(x, l.x0 + 120, l.x1 - 120); s.y = Phaser.Math.Clamp(y, l.y0 + 90, l.y1 - 20); };

  const ATTAQUES = {
    /* Coup de règle autour de lui */
    regle: {
      duree: .85,
      debut(s, combat) { combat.effets.menace(s.x, s.y, 340, 750); combat.effets.bulle(s, 'SILENCE !'); },
      fin(s, combat) {
        const c = combat.chat;
        combat.effets.onde(s.x, s.y, 2.6); combat.effets.poudre(s.x, s.y, 26); combat.effets.secouer(1.8); NM.sons.jouer('special_choc');
        if (c.hauteur < 40 && Math.hypot(c.x - s.x, (c.y - s.y) / .75) < 340) combat.blesserChat(s.x, s.y);
      },
    },
    /* Des zéros dans toutes les directions */
    zeros: {
      duree: .7,
      debut(s, combat) { combat.effets.bulle(s, 'ZÉRO !'); NM.sons.jouer('boss'); },
      fin(s, combat) {
        const n = s.enrage ? 14 : 10, a0 = Math.atan2(combat.chat.y - s.y, combat.chat.x - s.x);
        for (let i = 0; i < n; i++) combat.tirer(s.x, s.y - 30, a0 + i / n * 6.283);
      },
    },
    /* Il bondit là où se trouve le chat */
    saut: {
      duree: 1.05,
      debut(s, combat) {
        const c = combat.chat; s.but = [c.x, c.y]; s.depuis = [s.x, s.y];
        pousser(s, c.x, c.y); s.but = [s.x, s.y]; pousser(s, ...s.depuis);
        combat.effets.menace(s.but[0], s.but[1], 260, 1000); combat.effets.bulle(s, 'AU PIQUET !');
      },
      pendant(s, u) {
        const v = Math.max(0, (u - .35) / .65);
        s.x = s.depuis[0] + (s.but[0] - s.depuis[0]) * v; s.y = s.depuis[1] + (s.but[1] - s.depuis[1]) * v; s.haut = Math.sin(v * Math.PI) * 420;
      },
      fin(s, combat) {
        const c = combat.chat; s.haut = 0;
        combat.effets.cataclysme(s.x, s.y, 300); NM.sons.jouer('special_choc');
        if (c.hauteur < 40 && Math.hypot(c.x - s.x, (c.y - s.y) / .75) < 260) combat.blesserChat(s.x, s.y);
      },
    },
    /* Interrogation surprise : il appelle des copies */
    appel: {
      duree: .9,
      debut(s, combat) { combat.effets.bulle(s, 'INTERRO SURPRISE !'); NM.sons.jouer('boss'); },
      fin(s, combat) {
        const n = Math.min(s.enrage ? 4 : 3, 7 - combat.spectres.length);
        for (let i = 0; i < n; i++) combat.apparaitre(i === 2 ? 'stylo' : 'copie');
      },
    },
  };
  const ORDRE = ['regle', 'zeros', 'appel', 'saut', 'zeros', 'regle', 'saut'];

  NM.spectres.prof = {
    nom: 'MAÎTRE ZÉRO POINTÉ', devise: 'Sortez une feuille !', boss: true, vie: 1500, vitesse: 62, rayon: 140, poids: 60, tenace: true, echelle: 3.2, lueur: 0x9060ff,
    toile: [190, 176],
    dessiner(q) {
      const x = 98, y = 88;
      lueur(x, y, 92, '#5030a0', .9);
      const c = sculpter(150, 150, [E(75, 88, 46, 44, NUIT), ...[0, 1, 2, 3, 4, 5].map(i => E(36 + i * 16, 126 + (i % 2) * 6, 9, 18 - Math.abs(i - 2.5) * 2, NUIT)), E(30, 88, 11, 30, NUIT, { a: .8 }), E(120, 88, 11, 30, NUIT, { a: -.8 }), E(75, 48, 30, 30, PEAU), P([[30, 24], [75, 6], [120, 24], [75, 40]], NUIT, .55), E(75, 27, 22, 10, NUIT)], '#06030f');
      q.drawImage(c, x - 75, y - 75); R(x + 34, y - 51, 2, 26, '#e0b040'); disc(x + 35, y - 23, 4, 5, '#e0b040');
      for (const d of [-1, 1]) { NM.oeilSpectre(x + d * 13, y - 28, '#ff3050', 5); q.strokeStyle = '#e8c060'; q.lineWidth = 2; q.beginPath(); q.arc(x + d * 13, y - 28, 11, 0, 7); q.stroke(); }
      R(x - 2, y - 29, 4, 2, '#e8c060');
      disc(x, y - 11, 11, 6, '#06030f'); for (let i = 0; i < 4; i++) R(x - 9 + i * 5, y - 16, 3, 3, '#fff');
      q.fillStyle = '#e0303c'; q.beginPath(); q.moveTo(x - 6, y + 1); q.lineTo(x + 6, y + 1); q.lineTo(x + 9, y + 34); q.lineTo(x, y + 46); q.lineTo(x - 9, y + 34); q.fill();
      q.save(); q.translate(x - 60, y + 22); q.rotate(-.55); R(-4, -52, 8, 76, '#d8b070'); R(-4, -52, 2, 76, '#ffe0a0'); for (let i = -46; i < 20; i += 6) R(1, i, 3, 1, '#6a4a28'); q.restore();
    },

    /* Appelée à chaque coup : limite ce qu'un même ultime peut lui enlever */
    encaisser(s, degats, coup) {
      if (coup?.ultime) {
        if (s.sort !== coup.ultime) { s.sort = coup.ultime; s.reste = Math.round(s.vieMax * PART_ULTIME); }
        degats = Math.min(Math.round(degats * BONUS_ULTIME), s.reste); s.reste -= degats;
      }
      s.vie -= degats;
      return degats;
    },

    maj(s, dt, combat) {
      s.enrage = s.vie < s.vieMax / 2;
      s.haut ??= 0; s.rang ??= 0; s.repos ??= 2.2; s.cri ??= 2;
      if (s.attaque) {
        const a = ATTAQUES[s.attaque];
        s.temps2 += dt; const u = Math.min(1, s.temps2 / a.duree);
        if (u < .5 || s.attaque !== 'saut') s.tremble = 5;
        a.pendant?.(s, u);
        if (u >= 1) { a.fin(s, combat); s.attaque = null; s.repos = s.enrage ? 1 : 1.7; }
        return;
      }
      if ((s.repos -= dt) <= 0) {
        const c = combat.chat, pres = Math.hypot(c.x - s.x, c.y - s.y) < 380;
        s.attaque = pres && s.rang % 2 === 0 ? 'regle' : ORDRE[s.rang % ORDRE.length];
        s.rang++; s.temps2 = 0; ATTAQUES[s.attaque].debut(s, combat);
        return;
      }
      /* Entre deux attaques, il avance vers le lit, puis crie sur le dormeur */
      const but = [combat.decor.lit.x - 330, combat.decor.lit.y + 340], dx = but[0] - s.x, dy = but[1] - s.y, d = Math.hypot(dx, dy);
      if (d > 40) s.vers(dx / d, dy / d, dt, this.vitesse * (s.enrage ? 1.6 : 1));
      else if ((s.cri -= dt) <= 0) { s.cri = s.enrage ? 1.6 : 2.4; s.pousse = 1; combat.effets.bulle(s, 'DEBOUT !'); combat.troubler(5); }
    },
  };
})();
