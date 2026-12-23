/* La vieille chaudière, boss du cauchemar de la cave. PROPOSITION : ses attaques et sa faiblesse restent à valider.

   Elle crache des jets de vapeur (des traits rouges les annoncent) et lance des braises (des ronds rouges disent où elles
   tombent). Après une salve de quatre attaques elle surchauffe : une vanne rouge s'ouvre sur un de ses côtés, et les coups
   portés de ce côté-là font très mal. Le reste du temps sa fonte la protège bien. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const FONTE = ['#1c1426', '#38283c', '#5c4450', '#8a6460', '#b89078'], CUIVRE = ['#4a1c14', '#8a3c20', '#c06830', '#e8a050', '#ffd890'];
  const PART_ULTIME = .25, BONUS_ULTIME = 2.6;
  const ARMURE = .4, VANNE = 2.4, A_COTE = .8, PELOTE = .6;
  const PORTEE_JET = 900, LARGE_JET = 56;

  Object.assign(NM.objets, {
    braise: [18, 18, () => { disc(9, 9, 8, 8, '#4a0c08'); disc(9, 9, 6.5, 6.5, '#ff5020'); disc(8, 8, 4, 4, '#ffa030'); disc(7, 7, 1.8, 1.8, '#fff0a0'); }],
    vanne: [34, 34, () => {
      disc(17, 17, 16, 16, '#3a0610'); disc(17, 17, 14, 14, '#ff2840'); disc(17, 17, 9, 9, '#3a0610');
      R(3, 15, 28, 4, '#ff2840'); R(15, 3, 4, 28, '#ff2840'); disc(17, 17, 5, 5, '#ff8090'); R(10, 5, 6, 2, '#ffd0d8');
    }],
  });

  /* Distance du chat au jet d'angle `a` qui part de la chaudière ; infinie s'il est derrière ou trop loin */
  const ecartJet = (s, c, a) => {
    const dx = c.x - s.x, dy = c.y - s.y, long = dx * Math.cos(a) + dy * Math.sin(a);
    return long < 0 || long > PORTEE_JET ? Infinity : Math.abs(dy * Math.cos(a) - dx * Math.sin(a));
  };

  const ATTAQUES = {
    vapeur: {
      duree: 1.15,
      debut(s, combat) {
        combat.effets.bulle(s, 'PSCHHH !'); NM.sons.jouer('boss');
        const n = s.enrage ? 5 : 3;
        s.traits = Array.from({ length: n }, (_, i) => ({ decale: (i - (n - 1) / 2) * .46, image: combat.add.rectangle(s.x, s.y, PORTEE_JET, LARGE_JET * 2, 0xff3050, .24).setOrigin(0, .5).setDepth(NM.PROF.effetsSol) }));
      },
      pendant(s, u, combat) {
        const c = combat.chat;
        /* La visée suit le chat, puis se fige */
        if (u < .55) { s.cap = Math.atan2(c.y - s.y, c.x - s.x); s.verrou = false; }
        else if (!s.verrou) { s.verrou = true; s.traits.forEach(t => t.image.setFillStyle(0xffffff, .4)); NM.sons.jouer('special_pret'); }
        for (const t of s.traits) t.image.setPosition(s.x, s.y).setRotation(s.cap + t.decale);
      },
      fin(s, combat) {
        s.jet = { reste: .55, angles: s.traits.map(t => s.cap + t.decale) };
        s.traits.forEach(t => t.image.destroy()); s.traits = null;
        NM.sons.jouer('vapeur'); combat.effets.secouer(1.2);
      },
    },
    braises: {
      duree: .8,
      debut(s, combat) { combat.effets.bulle(s, 'DU CHARBON !'); NM.sons.jouer('boss'); },
      fin(s, combat) {
        const c = combat.chat, l = combat.decor.limites, n = s.enrage ? 8 : 5, VOL = 1050;
        for (let i = 0; i < n; i++) {
          const x = i ? Phaser.Math.Between(l.x0 + 80, l.x1 - 80) : c.x, y = i ? Phaser.Math.Between(l.y0 + 40, l.y1 - 20) : c.y;
          combat.time.delayedCall(i * 120, () => {
            if (combat.fin || s.vie <= 0) return;
            combat.effets.menace(x, y, 115, VOL); NM.sons.jouer('lancer');
            const z = combat.add.image(s.x, s.y - 260, 'braise').setScale(4).setDepth(NM.PROF.textes), vol = { u: 0 }, x0 = s.x, y0 = s.y - 260;
            combat.tweens.add({ targets: vol, u: 1, duration: VOL, onUpdate: () => z.setPosition(x0 + (x - x0) * vol.u, y0 + (y - 30 - y0) * vol.u - Math.sin(vol.u * Math.PI) * 340).setAngle(vol.u * 500), onComplete: () => {
              z.destroy(); combat.effets.onde(x, y, 1.1); combat.effets.impact(x, y - 30, 1.1); combat.effets.halo(x, y - 20, 0xff6020, 3, 500, 1);
              const k = combat.chat;
              if (!combat.fin && s.vie > 0 && k.hauteur < 40 && Math.hypot(k.x - x, (k.y - y) / .75) < 115) combat.blesserChat(x, y);
            } });
          });
        }
      },
    },
  };
  const SALVE = ['vapeur', 'braises', 'vapeur', 'braises'];

  const fermerVanne = s => { s.vanne?.destroy(); s.vanne = null; };

  NM.spectres.chaudiere = {
    nom: 'LA VIEILLE CHAUDIÈRE', devise: 'Ça va chauffer !', boss: true, vie: 1650, vitesse: 56, rayon: 140, poids: 60, tenace: true, echelle: 3.2, lueur: 0xff7020,
    toile: [190, 176],
    entree: { mots: 'Cent ans qu\'on\nm\'oublie au fond\nde la cave !\nJe vais tout\nfaire sauter !', voix: 'parole', parole: 4.8, tampon: 'PSCHH !' },
    triomphe: { avant: 'PRESSION : DANGER', apres: 'ÉTEINTE !', texte: 'La vieille chaudière refroidit. La cave est calme !' },
    annonce: 'Quand la vanne rouge s\'ouvre, frappe de ce côté !',
    dessiner(q) {
      const x = 95, y = 92;
      lueur(x, y, 94, '#a04010', .9);
      /* Tuyaux de cuivre, corps en fonte bombé, pieds */
      for (const d of [-1, 1]) q.drawImage(sculpter(34, 90, [P([[4, 16], [18, 16], [18, 90], [4, 90]], CUIVRE, .6), P([[4, 10], [34, 10], [34, 24], [4, 24]], CUIVRE, .75), E(11, 17, 10, 10, CUIVRE)], '#14060c'), d < 0 ? x - 80 : x + 46, y - 76);
      q.drawImage(sculpter(130, 150, [P([[20, 34], [110, 34], [112, 128], [18, 128]], FONTE, .55), E(65, 38, 46, 30, FONTE), E(30, 80, 16, 50, FONTE), E(100, 80, 16, 50, FONTE), E(65, 128, 48, 13, FONTE), E(30, 142, 12, 8, FONTE), E(100, 142, 12, 8, FONTE)], '#0c0610'), x - 65, y - 75);
      for (const yy of [-30, 52]) { R(x - 46, y + yy, 92, 7, '#8a3c20'); R(x - 46, y + yy, 92, 2, '#e8a050'); for (let i = -40; i <= 40; i += 16) disc(x + i, y + yy + 3.5, 2.5, 2.5, '#ffd890'); }
      /* Le manomètre, dans le rouge */
      R(x - 4, y - 70, 8, 14, '#8a3c20'); disc(x, y - 76, 15, 15, '#14060c'); disc(x, y - 76, 13, 13, '#f4ecd8');
      q.strokeStyle = '#e0303c'; q.lineWidth = 4; q.beginPath(); q.arc(x, y - 76, 9, -1.3, .5); q.stroke();
      q.strokeStyle = '#2a1430'; q.lineWidth = 2.5; q.beginPath(); q.moveTo(x, y - 76); q.lineTo(x + 9, y - 80); q.stroke(); disc(x, y - 76, 2.5, 2.5, '#2a1430');
      /* Deux cadrans pour yeux, sourcils froncés */
      for (const d of [-1, 1]) {
        disc(x + d * 19, y - 10, 14, 14, '#14060c'); disc(x + d * 19, y - 10, 12, 12, '#ffd890'); disc(x + d * 17, y - 8, 6, 7, '#e0303c'); disc(x + d * 17, y - 8, 2.5, 3.5, '#14060c'); R(x + d * 19 - 3, y - 17, 3, 3, '#ffffff');
        q.strokeStyle = '#14060c'; q.lineWidth = 6; q.lineCap = 'round'; q.beginPath(); q.moveTo(x + d * 36, y - 30); q.lineTo(x + d * 7, y - 19); q.stroke();
      }
      /* La porte du foyer : une gueule pleine de flammes et de barreaux */
      disc(x, y + 28, 34, 21, '#14060c'); disc(x, y + 28, 30, 18, '#8a1c08'); disc(x, y + 33, 25, 12, '#ff6020'); disc(x, y + 37, 16, 8, '#ffb030'); disc(x, y + 40, 8, 4, '#fff0a0');
      for (let i = -2; i <= 2; i++) { R(x + i * 11 - 2, y + 9, 4, 14 - Math.abs(i) * 2, '#c4c0d8'); R(x + i * 11 - 2, y + 40 - Math.abs(i) * 3, 4, 7, '#9a96b8'); }
    },

    encaisser(s, degats, coup) {
      /* Vanne ouverte : tout dépend du côté d'où le chat frappe */
      degats *= s.surchauffe > 0 ? ((s.combat.chat.x - s.x) * s.cote > 40 ? VANNE : A_COTE) : ARMURE;
      if (coup?.adapte && !coup.ultime && s.combat.chat.cle === 'sidonie') degats *= PELOTE;
      degats = Math.max(1, Math.round(degats));
      if (coup?.ultime) {
        if (s.sort !== coup.ultime) { s.sort = coup.ultime; s.reste = Math.round(s.vieMax * PART_ULTIME); }
        degats = Math.min(Math.round(degats * BONUS_ULTIME), s.reste); s.reste -= degats;
      }
      s.vie -= degats;
      return degats;
    },

    maj(s, dt, combat) {
      s.enrage = s.vie < s.vieMax / 2;
      s.haut ??= 0; s.rang ??= 0; s.repos ??= 1.5; s.cote ??= -1;
      const c = combat.chat;
      if (s.jet) {
        s.jet.reste -= dt;
        for (const a of s.jet.angles) {
          for (let i = 0; i < 3; i++) { const d = Phaser.Math.Between(90, PORTEE_JET); combat.effets.poudre(s.x + Math.cos(a) * d, s.y - 20 + Math.sin(a) * d, 1); }
          if (c.hauteur < 40 && ecartJet(s, c, a) < LARGE_JET + c.fiche.rayon * .5) combat.blesserChat(s.x, s.y);
        }
        if (s.jet.reste <= 0) s.jet = null;
      }
      if (s.surchauffe > 0) {
        s.surchauffe -= dt; s.tremble = 7;
        if (Math.random() < dt * 14) combat.effets.poudre(s.x + Phaser.Math.Between(-90, 90), s.y - Phaser.Math.Between(200, 360), 1);
        const x = s.x + s.cote * 175, y = s.y - 110;
        s.vanne ??= combat.add.image(x, y, 'vanne').setDepth(NM.PROF.effets + 2);
        s.vanne.setPosition(x, y).setAngle(s.temps * 220).setScale(3.4 + Math.sin(s.temps * 12) * .5);
        if (s.surchauffe <= 0) { fermerVanne(s); s.repos = .6; combat.effets.bulle(s, 'ÇA REPART !'); }
        return;
      }
      if (s.attaque) {
        const a = ATTAQUES[s.attaque];
        s.temps2 += dt; const u = Math.min(1, s.temps2 / a.duree);
        s.tremble = 5;
        a.pendant?.(s, u, combat);
        if (u >= 1) { s.attaque = null; s.repos = s.enrage ? 1 : 1.6; a.fin(s, combat); }
        return;
      }
      if ((s.repos -= dt) <= 0 && !s.jet) {
        if (s.rang >= SALVE.length) {
          s.rang = 0; s.cote = -s.cote; s.surchauffe = s.enrage ? 3.4 : 4.2;
          combat.effets.bulle(s, 'TROP DE PRESSION !'); NM.sons.jouer('vapeur'); combat.effets.secouer(1.5);
          return;
        }
        s.attaque = SALVE[s.rang++]; s.temps2 = 0; ATTAQUES[s.attaque].debut(s, combat);
        return;
      }
      const dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy);
      if (d > 330) s.vers(dx / d, dy / d, dt, this.vitesse * (s.enrage ? 1.7 : 1.2));
    },
    ranger(s) { s.traits?.forEach(t => t.image.destroy()); s.traits = null; s.jet = null; fermerVanne(s); },
  };
})();
