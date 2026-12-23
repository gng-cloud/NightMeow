/* Sidonie, siamoise : diva agile à collier de perles, elle attaque à distance avec ses pelotes.
   Tout ce qui lui est propre est ici : caractéristiques, images, attaques. */
(() => {
  const { encre, toile, cible, pixeliser } = NM.dessin;
  const { P, E, L, T, oeil } = encre;
  const C = '#f6e4c4', D = '#3a2028', ROSE = '#f08898', LAINE = '#f0486c', FIL = '#ffc0d0';
  const PALETTE = ['#1a0c14', C, D, '#c8a488', '#30a8ff', '#c890c8', '#e0245c', ROSE, '#ffffff', LAINE, FIL];
  const pelote = (x, y, r) => { E(x, y, r, r, LAINE); L(`M${x - r * .7} ${y - r * .2} q${r * .7} ${r * .6} ${r * 1.4} ${-r * .1} M${x - r * .2} ${y - r * .8} q${-r * .4} ${r * .8} ${r * .3} ${r * 1.6}`, FIL, 1); };

  /* d : 0 bas, 1 haut, 2 droite ; s : pas (-1 à 1) ; k : étape d'attaque (0 à 3) ou -1 ; q : queue ; b : hauteur du corps */
  function dessiner(d, s, k, q, b) {
    const jambes = (x1, x2, f1, f2) => { for (const [x, f] of [[x1, f1], [x2, f2]]) { T(`M${x} 49 v${8 - f}`, D, 3.2); E(x + (x < 32 ? -1 : 1), 59 - f, 4, 2.6, D); } };
    const corps = () => P(`M32 ${33 + b} C25 ${37 + b} 21 ${45 + b} 23 ${50 + b} C25 ${55 + b} 39 ${55 + b} 41 ${50 + b} C43 ${45 + b} 39 ${37 + b} 32 ${33 + b} Z`, C);
    const oreilles = (h) => {
      P(`M${22 + h} ${19 + b} L${8 + h} ${3 + b} L${19 + h} ${29 + b} Z`, D); P(`M${42 + h} ${19 + b} L${56 + h} ${3 + b} L${45 + h} ${29 + b} Z`, D);
      if (d !== 1) { P(`M${20 + h} ${18 + b} L${13 + h} ${9 + b} L${19 + h} ${23 + b} Z`, ROSE, 0); P(`M${44 + h} ${18 + b} L${51 + h} ${9 + b} L${45 + h} ${23 + b} Z`, ROSE, 0); }
    };
    const tete = h => P(`M${32 + h} ${8 + b} C${19 + h} ${8 + b} ${18 + h} ${18 + b} ${21 + h} ${23 + b} C${24 + h} ${28 + b} ${28 + h} ${35 + b} ${32 + h} ${35 + b} C${36 + h} ${35 + b} ${40 + h} ${28 + b} ${43 + h} ${23 + b} C${46 + h} ${18 + b} ${45 + h} ${8 + b} ${32 + h} ${8 + b} Z`, C);
    const visage = x => {
      E(x, 26 + b, 6.5, 7, D, 0);
      oeil(x - 5.5, 19 + b, 4.3, '#30a8ff', .6, .55); oeil(x + 5.5, 19 + b, 4.3, '#30a8ff', -.6, .55);
      for (const c of [-1, 1]) { const ex = x + c * 5.5; P(`M${ex - 4.6} ${18.4 + b} C${ex - 4.4} ${12.6 + b} ${ex + 4.4} ${12.6 + b} ${ex + 4.6} ${18.4 + b} Z`, '#c890c8', .7); L(`M${ex + c * 4} ${17 + b} l${c * 3.5} -2.5`, encre.K, 1.3); }
      P(`M${x - 2} ${25 + b} h4 l-2 2 Z`, ROSE, 0); P(`M${x - 4} ${29.5 + b} Q${x} ${27.5 + b} ${x + 4} ${29.5 + b} Q${x} ${34 + b} ${x - 4} ${29.5 + b} Z`, '#e0245c', .6);
    };
    const perles = dx => { for (let i = 0; i < 6; i++) E(25.5 + i * 2.6 + dx, 37 + b + Math.sin(i / 5 * 3.14) * 3, 1.7, 1.7, '#ffffff', .6); };
    /* Le bras qui lance : armé derrière la tête, puis tendu, la pelote au bout de son fil */
    const lancer = (x, y, ux, uy) => {
      const main = [[-9, -8], [9, 0], [12, 0], [8, 3]][k];
      const mx = x + main[0] * (ux || 1), my = y + main[1] + uy * [-4, 6, 10, 4][k];
      T(`M${x} ${y} Q${(x + mx) / 2} ${my + 3} ${mx} ${my}`, D, 3.2);
      if (k === 0) pelote(mx, my - 3, 6);
      else if (k < 3) { const fx = mx + ux * [0, 12, 18][k], fy = my + uy * [0, 12, 18][k]; L(`M${mx} ${my} Q${(mx + fx) / 2 + 4} ${(my + fy) / 2 - 6} ${fx} ${fy}`, FIL, 1.6); pelote(fx, fy, 5.5); }
      else E(mx, my, 3, 3, D);
    };

    if (d === 0) {
      T(`M40 50 C62 56 ${62 + q * 8} 32 ${52 + q * 10} 28`, D, 4.5); jambes(27, 37, Math.max(0, s) * 4, Math.max(0, -s) * 4); corps(); oreilles(0); tete(0); visage(32); perles(0);
      if (k < 0) { T(`M25 ${41 + b} Q16 ${45 + b} 15 ${36 + b}`, D, 3.2); pelote(14, 32 + b, 6); } else lancer(39, 41 + b, .35, 1);
    } else if (d === 1) {
      if (k >= 0) lancer(39, 40 + b, .35, -1);
      jambes(27, 37, Math.max(0, s) * 4, Math.max(0, -s) * 4); corps(); oreilles(0); tete(0); E(32, 13 + b, 6, 3, '#c8a488', 0); perles(0);
      T(`M32 52 C${32 + q * 14} 66 ${52 + q * 6} 60 ${50 + q * 8} 42`, D, 4.5);
      if (k < 0) { T(`M39 ${41 + b} Q48 ${45 + b} 49 ${36 + b}`, D, 3.2); pelote(50, 32 + b, 5); }
    } else {
      T(`M24 50 C4 56 ${4 + q * 8} 30 ${14 + q * 10} 30`, D, 4.5); jambes(27 + s * 4, 37 - s * 4, 0, 0); corps(); oreilles(3); tete(3); visage(37); perles(1.5);
      if (k < 0) { T(`M36 ${42 + b} Q46 ${45 + b} 49 ${38 + b}`, D, 3.2); pelote(51, 34 + b, 5.5); } else lancer(39, 41 + b, 1, 0);
    }
  }

  function image(...p) {
    const [c, g] = toile(400, 384);
    g.scale(4, 4); g.translate(18, 14); cible(g); dessiner(...p);
    return pixeliser(c, PALETTE);
  }
  function dessinerPelote(r) {
    const [c, g] = toile((r * 2 + 4) * 4, (r * 2 + 4) * 4); g.scale(4, 4); cible(g); pelote(r + 2, r + 2, r);
    return pixeliser(c, PALETTE);
  }

  /* Une pelote lancée, qui touche le premier spectre rencontré */
  /* Avec « Double pelote », chaque lancer part en deux pelotes côte à côte (sauf la volée de chercheuses) */
  const lancerPelote = (combat, chat, angle, coup, plus = {}) => {
    const double = !plus.traque && chat.reste('double') > 0, cotes = double ? [-1, 1] : [0], ecart = (plus.rayon ?? 16) + 12;
    /* Doubles, elles sont aussi enflammées */
    if (double) { coup = { ...coup, feu: 1 }; plus = { ...plus, braises: true, teinte: 0xffa040, fil: 0xff7020 }; }
    for (const c of cotes) combat.lancer({
      x: chat.x + Math.cos(angle) * 55 - Math.sin(angle) * c * ecart, y: chat.y + Math.sin(angle) * 40 + Math.cos(angle) * c * ecart, angle, image: 'sidonie-pelote', echelle: 2.6, rayon: 16,
      vitesse: coup.vitesse, distance: coup.portee, fil: 0xffc0d0, coup, ...plus,
    });
  };

  NM.chats.sidonie = {
    /* Pouvoir offert « Double pelote » : une paire part toute seule vers le spectre le plus proche */
    salve(combat, chat) {
      const s = combat.spectreProche(chat, 900);
      if (!s) return;
      lancerPelote(combat, chat, Math.atan2(s.y - chat.y, s.x - chat.x), { ...this.simple.coups[0], degats: 6 }); NM.sons.jouer('pelote');
    },
    /* Pouvoir offert « Pelotes chercheuses " : dix pelotes enflammées partent tout autour d'elle et traquent les spectres */
    pouvoir(combat, chat, cle) {
      if (cle !== 'chercheuses') return;
      for (let i = 0; i < 10; i++) lancerPelote(combat, chat, chat.angle + i / 10 * 6.283, { vitesse: 900, portee: 2400, degats: 18, recul: 260, force: 1, feu: 1 }, { traque: true, teinte: 0xffa040, fil: 0xff7020 });
    },
    nom: 'Sidonie', race: 'Siamoise', accroche: 'La pelote de diva',
    notes: [3, 5, 4], fond: ['#8a4ab8', '#9c5ccc'],
    vie: 6, vitesse: 410, rayon: 30,

    echelle: 2.4, origine: [.5, 73 / 96],
    dessinerImages() {
      const images = {};
      ['bas', 'haut', 'cote'].forEach((nom, d) => {
        images[nom] = {
          repos: [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * 6.283; return image(d, 0, -1, Math.sin(a) * .5, (1 - Math.cos(a)) * .7); }),
          marche: [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const s = Math.sin(i / 8 * 6.283); return image(d, s, -1, s, -Math.abs(s) * 2.2); }),
          attaque: [0, 1, 2, 3].map(k => image(d, 0, k, [-.5, .7, .4, 0][k], [1.5, -1, 0, 0][k])),
        };
      });
      return images;
    },
    dessinerPortrait() {
      return NM.portrait(320, [...PALETTE, '#f6e4c4'], ({ P, E, L, eye, cel }) => {
        P('M352 268 C420 280 410 190 385 170 C372 158 392 138 406 150 C396 148 388 158 398 168 C430 200 425 295 350 284 Z', D, 4);
        for (const x of [300, 340]) { P(`M${x - 7} 236 L${x - 4} 282 L${x + 6} 282 L${x + 9} 236 Z`, D, 4); E(x + (x < 320 ? -6 : 8), 285, 16, 8, D, 4); }
        cel(P('M320 160 C300 170 278 205 282 232 C286 258 354 258 358 232 C362 205 340 170 320 160 Z', C, 4), 'rgba(90,40,70,.22)', 20, 8);
        P('M308 118 C296 140 326 150 308 182 L332 182 C350 150 318 140 332 118 Z', C, 4);
        for (let i = 0; i < 9; i++) { const a = .15 + i * .34; E(320 - Math.cos(a) * 19, 173 + Math.sin(a) * 13, 5, 5, '#ffffff', 2); }
        P('M292 96 L228 60 L278 140 Z', D, 4); P('M348 96 L412 60 L362 140 Z', D, 4); P('M284 102 L246 78 L278 122 Z', ROSE, 0); P('M356 102 L394 78 L362 122 Z', ROSE, 0);
        cel(P('M320 68 C276 68 270 100 280 118 C290 138 306 158 320 158 C334 158 350 138 360 118 C370 100 364 68 320 68 Z', C, 4), 'rgba(90,40,70,.2)', 18, 6);
        E(320, 128, 23, 25, D, 0);
        eye(301, 103, 17, 3, 3, '#30a8ff', .5); eye(340, 103, 17, -3, 3, '#30a8ff', .5);
        P('M283 101 C284 80 318 80 319 101 Z', '#c890c8', 3); P('M322 101 C323 80 357 80 358 101 Z', '#c890c8', 3);
        L('M284 98 l-12 -8 M287 91 l-9 -11 M357 98 l12 -8 M354 91 l9 -11', '#1a0c14', 4); L('M284 72 Q300 62 314 74 M326 68 Q342 58 358 66', '#1a0c14', 4);
        P('M312 125 L328 125 L320 133 Z', ROSE, 2); P('M304 141 Q320 134 336 141 Q328 155 320 148 Q312 155 304 141 Z', '#e0245c', 3); E(342, 132, 2.5, 2.5, '#1a0c14', 0);
        L('M284 210 Q250 215 252 180', '#1a0c14', 15); L('M284 210 Q250 215 252 180', D, 9); E(252, 170, 13, 13, D, 4); E(252, 148, 21, 21, LAINE, 3); L('M236 140 q16 8 32 2 M233 152 q18 8 36 -2 M244 130 q-6 18 6 38', FIL, 3);
      });
    },
    dessinerObjets() { return { 'sidonie-pelote': dessinerPelote(7), 'sidonie-grosse': dessinerPelote(17) }; },

    /* Deux dashs d'affilée */
    esquive: { duree: .2, vitesse: 1100, recharge: .9, charges: 2 },

    /* Attaque simple : deux pelotes, puis trois en éventail */
    simple: {
      bouton: 'Lancer', suite: .45, elan: 0, marche: .5, son: 'pelote',
      coups: [
        { elan: .08, duree: .27, portee: 600, vitesse: 1150, degats: 9, recul: 300, force: .9, eventail: [0] },
        { elan: .08, duree: .27, portee: 600, vitesse: 1150, degats: 9, recul: 300, force: .9, eventail: [0] },
        { elan: .12, duree: .42, portee: 640, vitesse: 1250, degats: 9, recul: 520, force: 1.3, eventail: [-.24, 0, .24] },
      ],
      porter(combat, chat, coup) { for (const e of coup.eventail) lancerPelote(combat, chat, chat.angle + e, coup); },
    },

    /* Attaque spéciale À VALIDER : une grande pelote qui ricoche de spectre en spectre */
    special: {
      nom: 'Grande pelote', bouton: 'Pelote', recharge: 6, son: 'diva_pelote',
      lancer(combat, chat) {
        const ELAN = .24, FIN = .45;
        const proche = combat.spectreProche(chat, 900);
        if (proche) chat.orienter(Math.atan2(proche.y - chat.y, proche.x - chat.x));
        let t = 0, partie = false;
        return {
          maj(dt) {
            t += dt; chat.image = ['attaque', t < ELAN ? 0 : t < ELAN + .1 ? 1 : 3];
            if (t < ELAN) chat.tasser(1.2, .8);
            else if (!partie) {
              partie = true; chat.tasser(.8, 1.2); combat.effets.secouer(1);
              lancerPelote(combat, chat, chat.angle, { vitesse: 1250, portee: 2600, degats: 34, recul: 800, force: 1.7, etourdi: .8, mot: 'BIM !' },
                { image: 'sidonie-grosse', rayon: 46, rebonds: 10, murs: true });
            }
            return t >= FIN;
          },
        };
      },
    },

    /* Coup ultime (nom À VALIDER) : une pluie de pelotes s'abat sur tous les spectres */
    ultime: {
      nom: 'Tempête de pelotes', bouton: 'TEMPÊTE', touches: 36, son: 'diva_ultime',
      lancer(combat, chat) {
        const ELAN = .6, PLUIE = 1.6, sort = combat.nouveauSort(), vue = combat.cameras.main.worldView;
        const voile = combat.add.rectangle(0, 0, NM.L, NM.H, 0x1a0430, 0).setOrigin(0).setDepth(NM.PROF.effets - 5);
        combat.effets.mot(vue.centerX, vue.y + 330, 'TEMPÊTE DE PELOTES !', 1.3); NM.sons.jouer('voix_tempete'); combat.effets.halo(chat.x, chat.y - 50, 0xff60a0, 7, 750, 1);
        /* Une pelote tombe du plafond et éclate */
        const tomber = (x, y, degats, grosse) => {
          const ombre = combat.add.image(x, y, 'ombre').setScale(1).setDepth(NM.PROF.sol + 3);
          const p = combat.add.image(x, y - 900, grosse ? 'sidonie-grosse' : 'sidonie-pelote').setScale(3.2).setDepth(NM.PROF.effets + 4);
          combat.tweens.add({ targets: ombre, scale: grosse ? 4 : 2.4, duration: 260 });
          combat.tweens.add({ targets: p, y: y - 40, angle: 540, duration: 260, ease: 'Quad.easeIn' });
          /* Le coup est compté par l'horloge du jeu, qui ne dépend pas de l'animation */
          combat.time.delayedCall(260, () => {
            p.destroy(); ombre.destroy(); combat.effets.explosion(x, y, grosse ? 170 : 120);
            if (!combat.fin) combat.frapper({ x, y, angle: 0, portee: grosse ? 170 : 120, ouverture: Math.PI, degats, recul: 120, force: 1.2, etourdi: .9, arret: .012, ultime: sort });
          });
        };
        let t = 0, salve = 0;
        return {
          intouchable: true,
          maj(dt) {
            t += dt; chat.image = ['attaque', t < ELAN ? 0 : (t * 8 | 0) % 2 + 1];
            voile.setAlpha(Math.min(.5, t)); combat.figer(.4);
            if (t >= ELAN + salve * .36 && salve < 4) {
              salve++; NM.sons.jouer('sifflet');
              combat.time.delayedCall(260, () => { combat.effets.secouer(2); NM.sons.jouer('boum'); });
              /* Une sur chaque spectre, et d'autres au hasard pour remplir la pièce */
              for (const s of combat.spectres) if (s.actif) tomber(s.x, s.y, 45, salve === 4);
              for (let i = 0; i < 7; i++) tomber(Phaser.Math.Between(vue.x + 120, vue.right - 120), Phaser.Math.Between(400, 940), 30, false);
            }
            if (t < ELAN + PLUIE) return false;
            combat.tweens.add({ targets: voile, alpha: 0, duration: 250, onComplete: () => voile.destroy() });
            return true;
          },
        };
      },
    },
  };
})();
