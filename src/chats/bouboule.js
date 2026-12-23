/* Bouboule, maine coon. Tout ce qui lui est propre est ici : caractéristiques, images, attaques. */
(() => {
  const { encre, toile, cible, pixeliser } = NM.dessin;
  const { P, E, L, T, oeil } = encre;
  const PALETTE = ['#1a0c14', '#b87a3e', '#8a5630', '#4a2a1c', '#fff2d8', '#f08898', '#ffffff', '#f0b820', '#7a1830'];
  const F = '#b87a3e', D = '#4a2a1c', W = '#fff2d8';
  const patte = (x, y, r, coussinet) => { E(x, y, r, r * .85, W); if (coussinet) E(x, y, r * .36, r * .3, '#f08898', 0); };

  /* d : 0 bas, 1 haut, 2 droite ; s : pas (-1 à 1) ; k : étape d'attaque (0 à 3) ou -1 ; q : queue ; b : hauteur du corps */
  function dessiner(d, s, k, q, b) {
    const visage = (x, y) => {
      oeil(x - 6, y, 3.6, '#f0b820', 1); oeil(x + 6, y, 3.6, '#f0b820', -1);
      P(`M${x - 12} ${y - 6} L${x - 1} ${y - 2} L${x - 2} ${y + .5} L${x - 12} ${y - 3} Z`, D, 0);
      P(`M${x + 12} ${y - 6} L${x + 1} ${y - 2} L${x + 2} ${y + .5} L${x + 12} ${y - 3} Z`, D, 0);
      E(x, y + 7, 8, 4.6, W, 1); E(x, y + 5, 2.6, 1.7, '#f08898', 0); L(`M${x - 4} ${y + 9} q4 3 8 0`, '#7a1830', 1.2);
    };
    const oreilles = (x, y) => {
      P(`M${x - 13} ${y - 7} L${x - 17} ${y - 21} L${x - 3} ${y - 13} Z`, F); P(`M${x + 13} ${y - 7} L${x + 17} ${y - 21} L${x + 3} ${y - 13} Z`, F);
      P(`M${x - 12} ${y - 10} L${x - 14} ${y - 17} L${x - 7} ${y - 13} Z`, d === 1 ? D : '#f08898', 0); P(`M${x + 12} ${y - 10} L${x + 14} ${y - 17} L${x + 7} ${y - 13} Z`, d === 1 ? D : '#f08898', 0);
    };
    const tete = (x, y) => P(`M${x} ${y - 15} C${x - 12} ${y - 15} ${x - 17} ${y - 7} ${x - 16} ${y} L${x - 21} ${y + 4} L${x - 14} ${y + 6} L${x - 16} ${y + 11} L${x - 8} ${y + 11} C${x - 4} ${y + 15} ${x + 4} ${y + 15} ${x + 8} ${y + 11} L${x + 16} ${y + 11} L${x + 14} ${y + 6} L${x + 21} ${y + 4} L${x + 16} ${y} C${x + 17} ${y - 7} ${x + 12} ${y - 15} ${x} ${y - 15} Z`, F);

    if (d === 0) {
      T(`M32 18 Q${32 + q * 14} 4 ${40 + q * 12} 6`, '#8a5630', 7); E(32, 30 + b, 18, 17, F);
      L(`M24 ${17 + b} l5 4 M40 ${17 + b} l-5 4 M18 ${26 + b} l7 2 M46 ${26 + b} l-7 2`, D, 2.6);
      if (k < 0) { patte(20, 53 - Math.max(0, s) * 4, 6); patte(44, 53 - Math.max(0, -s) * 4, 6); }
      oreilles(32, 38 + b); tete(32, 38 + b); L(`M32 ${25 + b} v5 M27 ${26 + b} l1 4 M37 ${26 + b} l-1 4`, D, 2); visage(32, 39 + b);
    } else if (d === 1) {
      if (k < 0) { patte(20, 17 - Math.max(0, s) * 4, 6); patte(44, 17 - Math.max(0, -s) * 4, 6); }
      oreilles(32, 25 + b); tete(32, 25 + b); L(`M32 ${12 + b} v10 M25 ${14 + b} l3 8 M39 ${14 + b} l-3 8`, D, 2.6); E(32, 43 + b, 18, 16, F);
      L(`M32 ${32 + b} v20 M20 ${38 + b} l8 3 M44 ${38 + b} l-8 3 M21 ${47 + b} l8 2 M43 ${47 + b} l-8 2`, D, 2.6); T(`M32 57 Q${32 + q * 14} 68 ${42 + q * 10} 64`, '#8a5630', 7);
    } else {
      T(`M13 36 Q0 ${30 + q * 8} 5 ${18 + q * 6}`, '#8a5630', 7);
      if (k < 0) { patte(17 + s * 5, 52, 5); patte(43 - s * 5, 52, 5); }
      E(27, 37 + b, 19, 14, F); L(`M17 ${27 + b} l3 8 M26 ${24 + b} l1 9 M14 ${37 + b} l7 3`, D, 2.6);
      if (k < 0) patte(30 - s * 5, 54, 5.5);
      oreilles(42, 31 + b); tete(42, 31 + b); L(`M42 ${18 + b} v5 M37 ${19 + b} l1 4 M47 ${19 + b} l-1 4`, D, 2); visage(44, 32 + b);
      if (k < 0) patte(50 + s * 5, 53, 5.5);
    }
    if (k >= 0) {
      const r = [10, 12, 11, 8][k];
      if (d === 0) { patte(19, 53, 6, 1); patte([52, 42, 30, 42][k], [50, 66, 64, 56][k], r, 1); }
      if (d === 1) { patte(19, 19, 6); patte([52, 42, 30, 42][k], [20, 2, 4, 14][k], r); }
      if (d === 2) { patte(30, 54, 5.5); patte([46, 62, 60, 52][k], [20, 34, 50, 52][k], r, 1); }
    }
  }

  function image(...p) {
    const [c, g] = toile(400, 384);
    g.scale(4, 4); g.translate(18, 14); cible(g); dessiner(...p);
    return pixeliser(c, PALETTE);
  }

  NM.chats.bouboule = {
    nom: 'Bouboule',
    vie: 8, vitesse: 370, rayon: 34,

    /* Images : toile de 100 x 96, pieds à la ligne 73. Le côté gauche est le miroir du droit. */
    echelle: 2.4, origine: [.5, 73 / 96],
    dessinerImages() {
      const images = {};
      ['bas', 'haut', 'cote'].forEach((nom, d) => {
        images[nom] = {
          repos: [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * 6.283; return image(d, 0, -1, Math.sin(a) * .5, (1 - Math.cos(a)) * .8); }),
          marche: [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const s = Math.sin(i / 8 * 6.283); return image(d, s, -1, s, -Math.abs(s) * 2.5); }),
          attaque: [0, 1, 2, 3].map(k => image(d, 0, k, [-.6, .8, .5, 0][k], [2, -1, 0, 0][k])),
        };
      });
      return images;
    },

    /* Dash : intouchable pendant toute sa durée. Vitesse en pixels par seconde. */
    esquive: { duree: .22, vitesse: 1150, recharge: .75 },

    /* Attaque simple : trois baffes, la troisième plus large. Durées en secondes, distances en pixels. */
    simple: {
      suite: .4,
      coups: [
        { elan: .07, duree: .26, portee: 130, ouverture: 1.1, degats: 10, recul: 420, force: 1 },
        { elan: .07, duree: .26, portee: 130, ouverture: 1.1, degats: 10, recul: 420, force: 1 },
        { elan: .11, duree: .40, portee: 175, ouverture: 1.75, degats: 18, recul: 760, force: 1.5, mot: 'PAF !' },
      ],
    },

    /* Attaque spéciale À VALIDER : saut écrasant. Il se ramasse, disparaît vers le plafond, puis tombe de tout son poids.
       Le sol se fend, les meubles sautent, l'encre est balayée et les spectres restent sonnés. */
    special: {
      nom: 'Saut écrasant', recharge: 6,
      lancer(combat, chat) {
        const ELAN = .14, MONTEE = .3, SUSPENS = .12, CHUTE = .11, REPRISE = .32, HAUT = 620, PORTEE = 400;
        const T1 = ELAN + MONTEE, T2 = T1 + SUSPENS, T3 = T2 + CHUTE;
        let t = 0, parti = false, pose = false;
        return {
          intouchable: true,
          maj(dt, e) {
            t += dt; chat.image = ['attaque', 0];
            const portee = PORTEE * chat.force('portee');
            if (t < ELAN) { chat.tasser(1.3, .65); return false; }
            if (!parti) { parti = true; combat.effets.poudre(chat.x, chat.y, 16); combat.effets.onde(chat.x, chat.y, .8); }
            if (t < T3) {
              /* On choisit où retomber pendant toute la durée du saut */
              chat.avancer(e.x * 620 * dt, e.y * 620 * dt);
              if (t < T1) { chat.hauteur = HAUT * Math.sin((t - ELAN) / MONTEE * Math.PI / 2); chat.tasser(.8, 1.3); }
              else if (t < T2) chat.hauteur = HAUT;
              else { chat.hauteur = HAUT * (1 - ((t - T2) / CHUTE) ** 2); chat.tasser(.7, 1.5); combat.effets.trainee(chat.sprite); }
              return false;
            }
            chat.hauteur = 0; chat.image = ['attaque', 3];
            if (!pose) {
              pose = true; chat.tasser(1.75, .45);
              combat.frapper({ x: chat.x, y: chat.y, angle: 0, portee: PORTEE, ouverture: Math.PI, degats: 60, degatsLoin: 35, recul: 1700, force: 2.2, etourdi: 1.3, arret: .16, mot: 'BOUM !!', onde: true });
              combat.effets.cataclysme(chat.x, chat.y, portee); combat.sauterMeubles(chat.x, chat.y);
            }
            return t >= T3 + REPRISE;
          },
        };
      },
    },

    /* Coup ultime : pas encore réalisé, nom à valider. */
    ultime: null,
  };
})();
