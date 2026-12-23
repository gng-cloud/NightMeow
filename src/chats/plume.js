/* Plume, chat sans poils : rapide mais fragile, survolté par le café, il bondit toutes griffes dehors.
   Tout ce qui lui est propre est ici : caractéristiques, images, attaques. */
(() => {
  const { encre, toile, cible, pixeliser } = NM.dessin;
  const { P, E, L, T, oeil } = encre;
  const S = '#f8bca4', PULL = '#e8e04a', ROSE = '#e8708c', VERT = '#70d030';
  const PALETTE = ['#1a0c14', S, PULL, '#e0486c', ROSE, VERT, '#7a1830', '#ffffff', '#c87c78', '#6a3a20', '#e8f8ff', '#90e0ff', '#e8607c'];
  const tasse = (x, y) => { P(`M${x - 4} ${y - 4} h8 l-1 8 h-6 Z`, '#ffffff', 1); E(x, y - 4, 3.6, 1.2, '#6a3a20', 0); L(`M${x - 1} ${y - 7} q-2 -2 0 -5`, '#ffffff', 1.2); };

  /* d : 0 bas, 1 haut, 2 droite ; s : pas (-1 à 1) ; k : étape d'attaque (0 à 3) ou -1 ; q : queue ; b : hauteur du corps */
  function dessiner(d, s, k, q, b) {
    const jambes = (ecart, f1, f2) => { for (const [x, f] of [[28, f1], [36, f2]]) { const g = x < 32 ? -1 : 1; T(`M${x} 50 l${g * ecart + (d === 2 ? s * 5 * g : 0)} ${8 - f}`, S, 2.2); E(x + g * (ecart + 1) + (d === 2 ? s * 5 * g : 0), 59 - f, 3.6, 2.2, S); } };
    const pull = () => { P(`M25 ${37 + b} h14 l4 15 q-11 4 -22 0 Z`, PULL); L(`M24 ${46 + b} l3 -3 l3 3 l3 -3 l3 3 l3 -3 l2 2`, '#e0486c', 1.6); };
    const oreilles = h => {
      P(`M${21 + h} ${24 + b} L${4 + h} ${3 + b} L${13 + h} ${39 + b} Z`, S); P(`M${43 + h} ${24 + b} L${60 + h} ${3 + b} L${51 + h} ${39 + b} Z`, S);
      if (d !== 1) { P(`M${19 + h} ${24 + b} L${9 + h} ${11 + b} L${14 + h} ${31 + b} Z`, ROSE, 0); P(`M${45 + h} ${24 + b} L${55 + h} ${11 + b} L${50 + h} ${31 + b} Z`, ROSE, 0); }
    };
    const tete = h => { E(32 + h, 25 + b, 15, 16, S); L(`M${32 + h} ${9 + b} q-2 -6 2 -7 q3 0 1 3`, encre.K, 1.2); };
    const visage = x => {
      oeil(x - 6.5, 22 + b, 6.3, VERT, 1, .3); oeil(x + 7, 21 + b, 7.6, VERT, -1.2, .27); E(x, 31 + b, 1.8, 1.3, '#e8607c', 0);
      P(`M${x - 7} ${33 + b} Q${x} ${43 + b} ${x + 8} ${32 + b} Q${x} ${36 + b} ${x - 7} ${33 + b} Z`, '#7a1830', .7); P(`M${x - 2} ${35 + b} h4.4 v3.4 h-4.4 Z`, '#ffffff', .4);
    };
    const patte = (x, y, r = 3.6) => { E(x, y, r, r, S); L(`M${x - 2} ${y + 2} l-1 3 M${x} ${y + 3} v3 M${x + 2} ${y + 2} l1 3`, '#ffffff', 1); };
    /* Coups de griffes très rapides : les deux pattes s'alternent devant lui */
    const griffes = (x, y, ux, uy) => {
      const a = [3, 13, 9, 5][k], c = [6, 4, 13, 7][k];
      T(`M${x - 6} ${y} Q${x + ux * a / 2 - 6} ${y + uy * a / 2 + 2} ${x + ux * a - 6} ${y + uy * a}`, S, 2.2);
      T(`M${x + 6} ${y} Q${x + ux * c / 2 + 6} ${y + uy * c / 2 + 2} ${x + ux * c + 6} ${y + uy * c}`, S, 2.2);
      patte(x + ux * a - 6, y + uy * a, k === 1 ? 4.4 : 3.6); patte(x + ux * c + 6, y + uy * c, k === 2 ? 4.4 : 3.6);
    };
    if (d === 0) {
      T(`M40 50 Q${56 + q * 6} 56 ${54 + q * 10} 40 q-1 -6 4 -7`, S, 2.4); jambes(2, Math.max(0, s) * 4, Math.max(0, -s) * 4); pull(); oreilles(0); tete(0); visage(32);
      if (k < 0) { T(`M25 ${41 + b} Q17 ${46 + b} 15 ${42 + b}`, S, 2.2); tasse(13, 40 + b); T(`M39 ${41 + b} Q46 ${45 + b} 47 ${50 + b}`, S, 2.2); E(47, 50 + b, 3.2, 3.2, S); }
      else griffes(32, 43 + b, 0, 1);
    } else if (d === 1) {
      if (k >= 0) griffes(32, 39 + b, 0, -1.6);
      jambes(2, Math.max(0, s) * 4, Math.max(0, -s) * 4); pull(); oreilles(0); tete(0); L(`M25 ${18 + b} q7 -3 14 0 M24 ${23 + b} q8 -3 16 0 M26 ${28 + b} q6 -2 12 0`, '#c87c78', 1.2);
      T(`M32 52 Q${40 + q * 10} 66 ${50 + q * 8} 50 q3 -4 7 -2`, S, 2.4);
      if (k < 0) { E(18, 46 + b, 3.2, 3.2, S); E(46, 46 + b, 3.2, 3.2, S); }
    } else {
      T(`M24 50 Q${8 + q * 6} 56 ${10 + q * 10} 40 q1 -6 -4 -7`, S, 2.4); jambes(k >= 0 ? 6 : 1, 0, 0); pull(); oreilles(3); tete(3); visage(37);
      if (k < 0) { T(`M36 ${42 + b} Q45 ${46 + b} 49 ${42 + b}`, S, 2.2); tasse(52, 39 + b); }
      else griffes(40, 41 + b, 1, 0);
    }
  }

  function image(...p) {
    const [c, g] = toile(400, 384);
    g.scale(4, 4); g.translate(18, 14); cible(g); dessiner(...p);
    return pixeliser(c, PALETTE);
  }

  NM.chats.plume = {
    nom: 'Plume', race: 'Sans poils', accroche: 'Trop de café',
    notes: [2, 2, 5], fond: ['#22a0a0', '#34b8b0'],
    vie: 6, vitesse: 480, rayon: 28,

    echelle: 2.4, origine: [.5, 73 / 96],
    dessinerImages() {
      const images = {};
      ['bas', 'haut', 'cote'].forEach((nom, d) => {
        images[nom] = {
          repos: [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * 6.283; return image(d, 0, -1, Math.sin(a) * .6, i % 2 * .8); }),
          marche: [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const s = Math.sin(i / 8 * 6.283); return image(d, s, -1, s, -Math.abs(s) * 3); }),
          attaque: [0, 1, 2, 3].map(k => image(d, 0, k, [-.6, .8, .5, 0][k], [2, -1, 0, 0][k])),
        };
      });
      return images;
    },
    dessinerPortrait() {
      return NM.portrait(530, [...PALETTE, '#f8bca4', '#f4b49c'], ({ P, E, L, eye, cel }) => {
        for (const [x, y] of [[446, 200], [452, 225], [614, 200], [608, 228]]) L(`M${x} ${y} q-8 6 0 12 q8 6 0 12`, '#ffffff', 3);
        L('M560 262 q40 8 36 -26 q-2 -16 12 -18', '#1a0c14', 13); L('M560 262 q40 8 36 -26 q-2 -16 12 -18', '#f4b49c', 7);
        for (const x of [512, 548]) { const d = x < 530 ? -1 : 1; L(`M${x} 255 l${d * 10} 26`, '#1a0c14', 13); L(`M${x} 255 l${d * 10} 26`, '#f4b49c', 7); E(x + d * 14, 284, 13, 7, '#f4b49c', 4); }
        cel(P('M506 204 L554 204 L568 262 Q530 274 492 262 Z', PULL, 4), 'rgba(120,70,0,.25)', 18, 6); L('M500 236 l10 -9 l10 9 l10 -9 l10 9 l10 -9 l10 9', '#e0486c', 5);
        P('M492 130 L436 66 L462 184 Z', '#f4b49c', 4); P('M568 130 L624 66 L598 184 Z', '#f4b49c', 4); P('M484 130 L450 90 L466 160 Z', ROSE, 0); P('M576 130 L610 90 L594 160 Z', ROSE, 0);
        cel(P('M530 82 C480 82 466 130 474 160 C482 200 506 212 530 212 C554 212 578 200 586 160 C594 130 580 82 530 82 Z', S, 4), 'rgba(130,40,60,.2)', 22, 8);
        L('M510 96 q20 -8 40 0 M506 106 q24 -8 48 0', '#c87c78', 3); L('M528 82 q-6 -18 6 -22 q10 0 4 10', '#1a0c14', 3);
        eye(506, 140, 27, 4, 0, VERT, .22); eye(558, 136, 32, -5, 2, VERT, .2); L('M486 150 l8 -4 M488 126 l8 4 M578 152 l-8 -5 M580 118 l-8 6', '#e0486c', 2);
        E(531, 170, 7, 5, '#e8607c', 2); P('M500 180 Q531 214 564 178 Q531 190 500 180 Z', '#7a1830', 3); P('M522 186 l0 11 l9 0 l0 -10 Z', '#ffffff', 2); P('M532 187 l0 10 l9 -1 l0 -10 Z', '#ffffff', 2);
        L('M506 215 Q480 225 476 208', '#1a0c14', 13); L('M506 215 Q480 225 476 208', '#f4b49c', 7); P('M462 184 L490 184 L486 208 L466 208 Z', '#ffffff', 3); L('M462 190 q-12 4 2 12', '#1a0c14', 4); E(476, 185, 13, 4, '#6a3a20', 2); L('M470 176 q-6 -8 2 -14 M484 176 q-6 -8 2 -14', '#ffffff', 3);
        P('M600 130 q10 14 0 18 q-10 -4 0 -18', '#90e0ff', 2);
      });
    },

    /* Trois dashs d'affilée */
    esquive: { duree: .16, vitesse: 1300, recharge: .8, charges: 3 },

    /* Attaque simple : coups de griffes très rapides */
    simple: {
      bouton: 'Griffe', son: 'griffe', suite: .35,
      coups: [
        { elan: .04, duree: .15, portee: 120, ouverture: 1.1, degats: 8, recul: 200, force: .8 },
        { elan: .04, duree: .15, portee: 120, ouverture: 1.1, degats: 8, recul: 200, force: .8 },
        { elan: .06, duree: .27, portee: 152, ouverture: 1.5, degats: 15, recul: 560, force: 1.3, mot: 'TCHAC !' },
      ],
    },

    /* Attaque spéciale À VALIDER : une ruée éclair à travers les spectres */
    special: {
      nom: 'Ruée éclair', bouton: 'Ruée', recharge: 4.5, son: 'ruee',
      lancer(combat, chat) {
        const ELAN = .09, COURSE = .24, FIN = .45, V = 2500;
        const proche = combat.spectreProche(chat, 700);
        if (proche) chat.orienter(Math.atan2(proche.y - chat.y, proche.x - chat.x));
        let t = 0, trace = 0; const touches = new Set();
        return {
          intouchable: true,
          maj(dt, e) {
            t += dt; trace -= dt; chat.image = ['attaque', t < ELAN ? 0 : 1];
            if (t < ELAN) { chat.tasser(1.3, .7); if (Math.hypot(e.x, e.y) > .15) chat.orienter(Math.atan2(e.y, e.x)); return false; }
            if (t < ELAN + COURSE) {
              const a = chat.angle, x0 = chat.x, y0 = chat.y;
              chat.tasser(1.5, .7); chat.avancer(Math.cos(a) * V * dt, Math.sin(a) * V * dt);
              if (trace <= 0) { trace = .02; combat.effets.trainee(chat.sprite, 0xfff070); }
              /* Tout ce qui se trouve le long du trajet est touché, une seule fois */
              for (const p of [.5, 1]) {
                const x = x0 + (chat.x - x0) * p, y = y0 + (chat.y - y0) * p;
                for (const s of combat.spectres) {
                  if (!s.actif || touches.has(s) || Math.hypot(s.x - x, s.y - y) > s.rayon + 75 * chat.force('portee')) continue;
                  touches.add(s); combat.coupDirect(s, { degats: 46, recul: 500, force: 1.6, etourdi: .9, mot: touches.size === 1 ? 'ZAP !' : null }, a + (Math.random() - .5) * 2);
                  combat.effets.griffure(chat, 1.4, touches.size % 2 === 0, chat.niveaux.griffes);
                }
              }
              return false;
            }
            return t >= FIN;
          },
        };
      },
    },

    /* Coup ultime (nom À VALIDER) : le temps ralentit et il frappe tous les spectres à la suite */
    ultime: {
      nom: 'Surdose de café', bouton: 'CAFÉ', touches: 45, son: 'cafe_ultime',
      lancer(combat, chat) {
        const ELAN = .5, ECART = .085, TOURS = 3, sort = combat.nouveauSort(), vue = combat.cameras.main.worldView, x0 = chat.x, y0 = chat.y;
        const voile = combat.add.rectangle(0, 0, NM.L, NM.H, 0x3a1c04, 0).setOrigin(0).setDepth(NM.PROF.sol + 4);
        combat.effets.mot(vue.centerX, vue.y + 330, 'SURDOSE DE CAFÉ !', 1.3); NM.sons.jouer('voix_cafe'); NM.sons.jouer('miaou_plume'); combat.effets.halo(chat.x, chat.y - 50, 0xffd060, 7, 750, 1);
        let t = 0, suivant = ELAN, tour = 0, liste = [], n = 0;
        return {
          intouchable: true,
          maj(dt) {
            t += dt; combat.lent = .15; voile.setAlpha(Math.min(.45, t));
            if (t < ELAN) { chat.image = ['attaque', 0]; chat.tasser(1 + Math.sin(t * 60) * .15, 1 - Math.sin(t * 60) * .15); return false; }
            chat.image = ['attaque', 1 + n % 2];
            if (t < suivant) return false;
            while (liste.length && !liste[0].actif) liste.shift();
            if (!liste.length) {
              if (tour >= TOURS || !(liste = combat.spectres.filter(s => s.actif)).length) {
                combat.effets.trainee(chat.sprite, 0xfff070); chat.x = x0; chat.y = y0; combat.lent = 1;
                combat.tweens.add({ targets: voile, alpha: 0, duration: 250, onComplete: () => voile.destroy() });
                combat.effets.secouer(2); NM.sons.jouer('cafe_final'); return true;
              }
              tour++;
            }
            /* Il surgit à côté du spectre suivant */
            const s = liste.shift(), cote = n++ % 2 ? 1 : -1;
            combat.effets.trainee(chat.sprite, 0xfff070);
            chat.x = Phaser.Math.Clamp(s.x + cote * 75, combat.decor.limites.x0, combat.decor.limites.x1); chat.y = s.y + 8; chat.orienter(cote > 0 ? Math.PI : 0);
            combat.effets.griffure(chat, 1.5, n % 2 === 0, chat.niveaux.griffes); NM.sons.jouer('eclair');
            combat.coupDirect(s, { degats: 38, recul: 60, force: 1.4, etourdi: .8, ultime: sort, partBoss: .12, arret: 0 }, cote > 0 ? Math.PI : 0);
            suivant = t + ECART;
            return false;
          },
        };
      },
    },
  };
})();
