/* Maître Zéro Pointé (le Prof), boss du cauchemar de l'examen : toque, lunettes et règle. On l'affronte dans le monde des rêves :
   grand saut à éviter, zéros qui volent ou qui tombent, coup de règle et interrogation surprise. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const NUIT = ['#0c0820', '#1c1440', '#30245c', '#4c3c80', '#7460a8'];
  const PEAU = ['#10303c', '#1c5868', '#2c8c88', '#58c4a8', '#a8f0cc', '#eafff0'];
  /* Ce qu'un même coup ultime peut lui enlever au plus, en part de sa vie */
  const PART_ULTIME = .25, BONUS_ULTIME = 2.6;
  /* Sa toge le protège, sauf quand il est sonné après un saut */
  const ARMURE = .65, SONNE = 2, RAYON_SAUT = 270;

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
    /* Il bondit hors de l'écran. Un rond montre où il va retomber : qui reste dessous est écrasé.
       Puis il reste sonné : c'est le moment de le frapper. */
    saut: {
      duree: 2.2,
      debut(s, combat) { s.but = null; s.depuis = [s.x, s.y]; combat.effets.bulle(s, 'AU PIQUET !'); combat.effets.poudre(s.x, s.y, 20); },
      pendant(s, u, combat) {
        s.absent = u > .18 && u < .96;
        if (u < .25) { s.haut = 1600 * (u / .25) ** 2; return; }
        if (!s.but) {
          pousser(s, combat.chat.x, combat.chat.y); s.but = [s.x, s.y];
          combat.effets.menace(s.x, s.y, RAYON_SAUT, 2.2 * .75 * 1000); NM.sons.jouer('sifflet');
        }
        [s.x, s.y] = s.but; s.haut = u < .8 ? 1600 : 1600 * (1 - ((u - .8) / .2) ** 2);
      },
      fin(s, combat) {
        const c = combat.chat; s.haut = 0; s.absent = false; s.sonne = 2.4;
        combat.effets.cataclysme(s.x, s.y, 330); NM.sons.jouer('special_choc');
        if (c.hauteur < 40 && Math.hypot(c.x - s.x, (c.y - s.y) / .75) < RAYON_SAUT) combat.blesserChat(s.x, s.y);
        combat.effets.bulle(s, 'OUH LÀ LÀ...');
      },
    },
    /* Des zéros tombent du ciel, chacun annoncé par son rond */
    pluie: {
      duree: .8,
      debut(s, combat) { combat.effets.bulle(s, 'INTERRO ÉCRITE !'); NM.sons.jouer('boss'); },
      fin(s, combat) {
        const c = combat.chat, l = combat.decor.limites, n = s.enrage ? 8 : 5;
        for (let i = 0; i < n; i++) {
          const x = i ? Phaser.Math.Between(l.x0 + 80, l.x1 - 80) : c.x, y = i ? Phaser.Math.Between(l.y0 + 40, l.y1 - 20) : c.y, delai = 1000 + i * 110;
          combat.time.delayedCall(i * 110, () => {
            if (combat.fin) return;
            combat.effets.menace(x, y, 120, 1000);
            const z = NM.texte(combat, x, y - 900, '0', '#ff3050', 16, 9).setDepth(NM.PROF.textes);
            combat.tweens.add({ targets: z, y: y - 40, duration: 1000, ease: 'Quad.easeIn' });
            combat.time.delayedCall(delai - i * 110, () => {
              z.destroy(); combat.effets.onde(x, y, 1.2); combat.effets.impact(x, y - 30, 1.2);
              const k = combat.chat;
              if (!combat.fin && k.hauteur < 40 && Math.hypot(k.x - x, (k.y - y) / .75) < 120) combat.blesserChat(x, y);
            });
          });
        }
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
  const ORDRE = ['saut', 'zeros', 'pluie', 'saut', 'appel', 'regle', 'saut', 'pluie', 'zeros'];

  NM.spectres.prof = {
    nom: 'MAÎTRE ZÉRO POINTÉ', devise: 'Sortez une feuille !', boss: true, vie: 1300, vitesse: 62, rayon: 140, poids: 60, tenace: true, echelle: 3.2, lueur: 0x9060ff,
    toile: [190, 176],
    entree: { mots: 'Je vais mettre\nun zéro\nà tout le monde !', voix: 'voix_boss', tampon: '0/20' },
    triomphe: { avant: '0/20', apres: '20/20', texte: "Maître Zéro Pointé s'est évaporé. Le dormeur dort sur ses deux oreilles." },
    annonce: 'Évite son saut, puis frappe !',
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
      degats = Math.round(degats * (s.sonne > 0 ? SONNE : ARMURE));
      if (coup?.ultime) {
        if (s.sort !== coup.ultime) { s.sort = coup.ultime; s.reste = Math.round(s.vieMax * PART_ULTIME); }
        degats = Math.min(Math.round(degats * BONUS_ULTIME), s.reste); s.reste -= degats;
      }
      s.vie -= degats;
      return degats;
    },

    maj(s, dt, combat) {
      s.enrage = s.vie < s.vieMax / 2;
      s.haut ??= 0; s.rang ??= 0; s.repos ??= 1.5;
      /* Sonné : il ne fait rien, des étoiles tournent autour de sa tête */
      if (s.sonne > 0) {
        s.sonne -= dt; s.tremble = 3;
        s.etoiles ??= [0, 1, 2].map(() => combat.add.image(s.x, s.y, 'etoile').setScale(1.1).setDepth(NM.PROF.effets + 2));
        s.etoiles.forEach((e, i) => { const a = s.temps * 5 + i * 2.094; e.setPosition(s.x + Math.cos(a) * 130, s.y - 330 + Math.sin(a) * 36).setVisible(true); });
        if (s.sonne <= 0) { s.etoiles.forEach(e => e.setVisible(false)); s.repos = .5; }
        return;
      }
      if (s.attaque) {
        const a = ATTAQUES[s.attaque];
        s.temps2 += dt; const u = Math.min(1, s.temps2 / a.duree);
        if (u < .5 || s.attaque !== 'saut') s.tremble = 5;
        a.pendant?.(s, u, combat);
        if (u >= 1) { a.fin(s, combat); s.attaque = null; s.repos = s.enrage ? 1 : 1.7; }
        return;
      }
      if ((s.repos -= dt) <= 0) {
        const c = combat.chat, pres = Math.hypot(c.x - s.x, c.y - s.y) < 380;
        s.attaque = pres && s.rang % 2 === 1 ? 'regle' : ORDRE[s.rang % ORDRE.length];
        s.rang++; s.temps2 = 0; ATTAQUES[s.attaque].debut(s, combat);
        return;
      }
      /* Entre deux attaques, il marche sur le chat */
      const c = combat.chat, dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy);
      if (d > 250) s.vers(dx / d, dy / d, dt, this.vitesse * (s.enrage ? 1.8 : 1.3));
    },
  };
})();
