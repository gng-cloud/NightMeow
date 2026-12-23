/* Docteur Quenotte, boss du cauchemar du dentiste : miroir frontal, moustache en guidon, sourire immense et fraise géante.

   La stratégie pour le battre : son attaque spéciale, la ROULETTE. Un trait rouge suit le chat, devient blanc et ne bouge
   plus, puis il fonce tout droit. Un pas de côté ou un dash, et il se plante dans le bord de la salle : sonné, il encaisse
   double. Le reste du temps sa blouse le protège bien. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const BLOUSE = ['#4a5878', '#8090b0', '#c0d0e8', '#eef6ff', '#ffffff'], PEAU = ['#5a2430', '#a05048', '#d88a70', '#f8bc98', '#ffe0c8'];
  const POIL = ['#1c0c10', '#4a2414', '#7a4420', '#b06c30'], METAL = ['#2c2848', '#6c6894', '#b4b0d0', '#ffffff'];
  const PART_ULTIME = .25, BONUS_ULTIME = 2.6;
  const ARMURE = .4, SONNE = 2, PELOTE = .6;
  const AIMER = 1.3, VERROU = .95 / 1.3 * .7;

  /* Projectiles et objets qui tombent */
  Object.assign(NM.objets, {
    dentifrice: [14, 14, () => { disc(7, 7, 7, 7, '#0c3040'); disc(7, 7, 5.5, 5.5, '#40d0c0'); R(3, 5, 8, 2, '#ffffff'); R(4, 9, 6, 1, '#ff6080'); }],
    aiguille: [26, 7, () => { R(0, 2, 18, 3, '#14102c'); R(1, 3, 24, 1, '#eef6ff'); R(0, 0, 3, 7, '#9c98c0'); R(14, 2, 5, 3, '#80e060'); }],
    'dent-tombe': [20, 22, () => { disc(10, 8, 9, 7, '#2a1410'); R(3, 9, 14, 8, '#2a1410'); disc(10, 8, 8, 6, '#fff8e0'); R(4, 9, 5, 12, '#ece0bc'); R(11, 9, 5, 12, '#ece0bc'); R(12, 5, 4, 3, '#4a220c'); }],
  });

  /* Jusqu'où va sa charge : presque au bord, pour qu'on ne puisse pas se cacher contre le mur */
  const bords = combat => { const l = combat.decor.limites; return { x0: l.x0 + 60, x1: l.x1 - 60, y0: l.y0 + 30, y1: l.y1 }; };

  const ATTAQUES = {
    roulette: {
      duree: AIMER,
      debut(s, combat) {
        combat.effets.bulle(s, 'LA ROULETTE !'); NM.sons.jouer('roulette');
        s.trait = combat.add.rectangle(s.x, s.y, 100, 150, 0xff3050, .3).setOrigin(0, .5).setDepth(NM.PROF.effetsSol);
      },
      pendant(s, u, combat) {
        const c = combat.chat;
        /* La visée suit le chat, puis se fige : c'est le moment de s'écarter */
        if (u < .62) { s.cap = Math.atan2(c.y - s.y, c.x - s.x); s.verrou = false; }
        else if (!s.verrou) { s.verrou = true; s.trait.setFillStyle(0xffffff, .5); NM.sons.jouer('special_pret'); }
        /* Jusqu'au bord de la salle, dans cette direction */
        const l = bords(combat), dx = Math.cos(s.cap), dy = Math.sin(s.cap);
        const portee = Math.min(dx > 0 ? (l.x1 - s.x) / dx : dx < 0 ? (l.x0 - s.x) / dx : 9999, dy > 0 ? (l.y1 - s.y) / dy : dy < 0 ? (l.y0 - s.y) / dy : 9999);
        s.portee = Math.max(0, portee);
        s.trait.setPosition(s.x, s.y).setRotation(s.cap).setSize(s.portee, 150);
      },
      fin(s, combat) {
        s.trait.destroy(); s.trait = null;
        s.fonce = { reste: s.portee, longueur: s.portee, touche: false }; NM.sons.jouer('special');
      },
    },
    /* Une couronne de dentifrice, avec un passage libre face au chat */
    gargarisme: {
      duree: .9,
      debut(s, combat) { combat.effets.bulle(s, 'RINCEZ BIEN !'); NM.sons.jouer('boss'); },
      fin(s, combat) {
        const n = s.enrage ? 18 : 14, a0 = Math.atan2(combat.chat.y - s.y, combat.chat.x - s.x);
        for (let i = 0; i < n; i++) { const a = i / n * 6.283; if (i > 1 && i < n - 1) combat.tirer(s.x, s.y - 30, a0 + a, { image: 'dentifrice', vitesse: 440 }); }
      },
    },
    caries: {
      duree: .8,
      debut(s, combat) { combat.effets.bulle(s, 'UNE CARIE ! DEUX CARIES !'); NM.sons.jouer('boss'); },
      fin(s, combat) {
        const c = combat.chat, l = combat.decor.limites, n = s.enrage ? 8 : 5;
        for (let i = 0; i < n; i++) {
          const x = i ? Phaser.Math.Between(l.x0 + 80, l.x1 - 80) : c.x, y = i ? Phaser.Math.Between(l.y0 + 40, l.y1 - 20) : c.y;
          combat.time.delayedCall(i * 110, () => {
            if (combat.fin || s.vie <= 0) return;
            combat.effets.menace(x, y, 120, 1000);
            const z = combat.add.image(x, y - 900, 'dent-tombe').setScale(5).setDepth(NM.PROF.textes);
            combat.tweens.add({ targets: z, y: y - 40, angle: 360, duration: 1000, ease: 'Quad.easeIn' });
            combat.time.delayedCall(1000, () => {
              z.destroy(); combat.effets.onde(x, y, 1.2); combat.effets.impact(x, y - 30, 1.2);
              const k = combat.chat;
              if (!combat.fin && s.vie > 0 && k.hauteur < 40 && Math.hypot(k.x - x, (k.y - y) / .75) < 120) combat.blesserChat(x, y);
            });
          });
        }
      },
    },
    appel: {
      duree: .9,
      debut(s, combat) { combat.effets.bulle(s, 'ASSISTANTS !'); NM.sons.jouer('boss'); },
      fin(s, combat) {
        const n = Math.min(s.enrage ? 4 : 3, 7 - combat.spectres.length);
        for (let i = 0; i < n; i++) combat.apparaitre(i === 2 ? 'seringue' : 'carie');
      },
    },
  };
  const ORDRE = ['roulette', 'gargarisme', 'roulette', 'caries', 'roulette', 'appel'];

  NM.spectres.dentiste = {
    nom: 'DOCTEUR QUENOTTE', devise: 'Ouvrez grand !', boss: true, vie: 1200, vitesse: 62, rayon: 140, poids: 60, tenace: true, echelle: 3.2, lueur: 0x40d0c0,
    toile: [190, 176],
    /* `voix` : sa réplique enregistrée. `parole` : secondes que l'arrivée lui laisse, un peu plus que l'enregistrement (4,97 s). */
    entree: { mots: 'Ouvrez grand !\nPersonne ne sortira\nd\'ici avec\ntoutes ses dents !', voix: 'voix_dentiste', parole: 5.2, tampon: 'AÏE !' },
    triomphe: { avant: '32 caries', apres: '0 carie !', texte: "Docteur Quenotte s'est évaporé. Même plus peur du dentiste !" },
    annonce: 'Esquive sa roulette, puis frappe !',
    dessiner(q) {
      const x = 95, y = 88;
      lueur(x, y, 92, '#207878', .9);
      /* Blouse, grosse tête, oreilles décollées, deux touffes de cheveux */
      q.drawImage(sculpter(150, 150, [E(75, 112, 40, 36, BLOUSE), E(36, 104, 10, 27, BLOUSE, { a: .9 }), E(114, 104, 10, 27, BLOUSE, { a: -.9 }), E(33, 56, 10, 14, PEAU), E(117, 56, 10, 14, PEAU), E(44, 36, 15, 18, POIL, { a: .5 }), E(106, 36, 15, 18, POIL, { a: -.5 }), E(75, 56, 38, 42, PEAU), P([[68, 96], [82, 96], [88, 132], [75, 142], [62, 132]], ['#105058', '#20a098', '#70e0d0'], .6)], '#14060c'), x - 75, y - 75);
      /* Le miroir frontal */
      R(x - 36, y - 55, 72, 5, '#3a3458'); disc(x + 6, y - 56, 15, 15, '#14102c'); disc(x + 6, y - 56, 13, 13, '#c4c0d8'); disc(x + 6, y - 56, 9, 9, '#eef6ff'); disc(x + 6, y - 56, 3, 3, '#3a3458'); R(x - 2, y - 65, 5, 3, '#ffffff');
      /* Des yeux de fou, l'un plus gros que l'autre, derrière des lunettes rondes */
      for (const [d, r] of [[-1, 10], [1, 13]]) { disc(x + d * 16, y - 29, r + 2, r + 2, '#1a0c14'); disc(x + d * 16, y - 29, r, r, '#ffffff'); disc(x + d * 14, y - 28, 3.5, 3.5, '#1a0c14'); }
      R(x - 5, y - 31, 6, 2, '#1a0c14');
      /* Le nez en patate */
      disc(x, y - 15, 9, 8, '#8a3438'); disc(x, y - 16, 7.5, 6.5, '#f09078'); R(x - 4, y - 20, 3, 3, '#ffd0c0');
      /* Le sourire immense, une dent en or */
      q.fillStyle = '#1a0410'; q.beginPath(); q.moveTo(x - 30, y - 6); q.quadraticCurveTo(x, y + 40, x + 30, y - 6); q.fill();
      for (let i = 0; i < 7; i++) R(x - 24 + i * 7, y - 5 + (i > 0 && i < 6 ? 1 : 0), 6, 9, i === 4 ? '#ffd040' : '#ffffff');
      disc(x, y + 13, 10, 5, '#e85870');
      /* La moustache en guidon, par-dessus */
      q.strokeStyle = '#2a1208'; q.lineWidth = 8; q.lineCap = 'round';
      for (const d of [-1, 1]) { q.beginPath(); q.moveTo(x, y - 7); q.quadraticCurveTo(x + d * 30, y + 1, x + d * 40, y - 12); q.quadraticCurveTo(x + d * 44, y - 22, x + d * 35, y - 19); q.stroke(); }
      /* Boutons de blouse, poche à brosse à dents */
      for (let i = 0; i < 2; i++) disc(x - 18, y + 34 + i * 12, 2.5, 2.5, '#4a5878');
      R(x + 14, y + 36, 18, 14, '#8090b0'); R(x + 18, y + 24, 3, 14, '#ff6080'); R(x + 16, y + 22, 7, 5, '#ffffff'); R(x + 26, y + 28, 2, 10, '#d8d4f0');
      /* La fraise géante, dans sa main */
      q.save(); q.translate(x - 62, y + 20); q.rotate(-.6);
      q.drawImage(sculpter(24, 80, [E(12, 52, 8, 26, METAL), E(12, 24, 10, 9, METAL), P([[9, 2], [15, 2], [14, 18], [10, 18]], METAL, .8), E(12, 5, 6, 6, METAL)], '#0a0c1c'), -12, -48);
      q.restore();
    },

    encaisser(s, degats, coup) {
      degats *= s.sonne > 0 ? SONNE : ARMURE;
      /* Les pelotes de Sidonie, lancées de loin sans risque, l'usent moins vite */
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
      s.haut ??= 0; s.rang ??= 0; s.repos ??= 1.5;
      const c = combat.chat;
      if (s.sonne > 0) {
        s.sonne -= dt; s.tremble = 3;
        s.etoiles ??= [0, 1, 2].map(() => combat.add.image(s.x, s.y, 'etoile').setScale(1.1).setDepth(NM.PROF.effets + 2));
        s.etoiles.forEach((e, i) => { const a = s.temps * 5 + i * 2.094; e.setPosition(s.x + Math.cos(a) * 130, s.y - 330 + Math.sin(a) * 36).setVisible(true); });
        if (s.sonne <= 0) { s.etoiles.forEach(e => e.setVisible(false)); s.repos = .4; }
        return;
      }
      if (s.fonce) {
        const pas = Math.min(s.fonce.reste, (s.enrage ? 1900 : 1500) * dt);
        s.x += Math.cos(s.cap) * pas; s.y += Math.sin(s.cap) * pas;
        s.fonce.reste -= pas; combat.effets.poudre(s.x, s.y, 2);
        if (!s.fonce.touche && c.hauteur < 40 && Math.hypot(c.x - s.x, (c.y - s.y) / .75) < 150) s.fonce.touche = combat.blesserChat(s.x - Math.cos(s.cap) * 50, s.y - Math.sin(s.cap) * 50);
        if (s.fonce.reste <= .5) {
          /* Déjà contre le bord, il n'a pas pris d'élan : pas de quoi se coincer */
          const rate = !s.fonce.touche && s.fonce.longueur > 250; s.fonce = null;
          combat.effets.secouer(1.8); combat.effets.onde(s.x, s.y, 2); NM.sons.jouer('special_choc');
          if (rate) { s.sonne = 2.8; combat.effets.cataclysme(s.x, s.y, 250); combat.effets.bulle(s, 'MA FRAISE EST COINCÉE !'); }
          else s.repos = 1.2;
        }
        return;
      }
      if (s.attaque) {
        const a = ATTAQUES[s.attaque];
        s.temps2 += dt; const u = Math.min(1, s.temps2 / a.duree);
        s.tremble = 5;
        a.pendant?.(s, u, combat);
        if (u >= 1) { s.attaque = null; s.repos = s.enrage ? .9 : 1.6; a.fin(s, combat); }
        return;
      }
      if ((s.repos -= dt) <= 0) {
        s.attaque = ORDRE[s.rang++ % ORDRE.length]; s.temps2 = 0; ATTAQUES[s.attaque].debut(s, combat);
        return;
      }
      const dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy);
      if (d > 280) s.vers(dx / d, dy / d, dt, this.vitesse * (s.enrage ? 1.8 : 1.3));
    },
    /* La visée disparaît s'il est battu pendant qu'il prépare sa charge */
    ranger(s) { s.trait?.destroy(); s.trait = null; },
  };
})();
