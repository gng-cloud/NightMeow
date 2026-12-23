/* Bouboule, maine coon. Tout ce qui lui est propre est ici : caractéristiques, images, attaques. */
(() => {
  const { encre, toile, cible, pixeliser } = NM.dessin;
  const { P, E, L, T, oeil } = encre;
  const PALETTE = ['#1a0c14', '#b87a3e', '#8a5630', '#4a2a1c', '#fff2d8', '#f08898', '#ffffff', '#f0b820', '#7a1830', '#32303c', '#1e1c26', '#545064'];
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

  /* Le chat-ours du « Gros Matou » : la tête de Bouboule dans une combinaison d'ours noire, à grosses pattes griffues */
  function dessinerOurs(d, s, k, q, b) {
    const U = '#32303c', N = '#1e1c26', C = '#6c6880';
    const visage = (x, y) => {
      oeil(x - 6, y, 3.6, '#f0b820', 1); oeil(x + 6, y, 3.6, '#f0b820', -1);
      P(`M${x - 12} ${y - 6} L${x - 1} ${y - 2} L${x - 2} ${y + .5} L${x - 12} ${y - 3} Z`, D, 0);
      P(`M${x + 12} ${y - 6} L${x + 1} ${y - 2} L${x + 2} ${y + .5} L${x + 12} ${y - 3} Z`, D, 0);
      E(x, y + 7, 8, 4.6, W, 1); E(x, y + 5, 2.6, 1.7, '#f08898', 0);
      P(`M${x - 5} ${y + 8.5} Q${x} ${y + 15} ${x + 5} ${y + 8.5} Z`, '#7a1830', .8); L(`M${x - 3.5} ${y + 9} l1 2.6 M${x + 3.5} ${y + 9} l-1 2.6`, '#ffffff', 1.3);
    };
    /* La tête de chat, avec ses oreilles pointues */
    const tete = (x, y) => {
      P(`M${x - 13} ${y - 7} L${x - 17} ${y - 21} L${x - 3} ${y - 13} Z`, F); P(`M${x + 13} ${y - 7} L${x + 17} ${y - 21} L${x + 3} ${y - 13} Z`, F);
      P(`M${x - 12} ${y - 10} L${x - 14} ${y - 17} L${x - 7} ${y - 13} Z`, d === 1 ? D : '#f08898', 0); P(`M${x + 12} ${y - 10} L${x + 14} ${y - 17} L${x + 7} ${y - 13} Z`, d === 1 ? D : '#f08898', 0);
      P(`M${x} ${y - 15} C${x - 12} ${y - 15} ${x - 17} ${y - 7} ${x - 16} ${y} L${x - 21} ${y + 4} L${x - 14} ${y + 6} L${x - 16} ${y + 11} L${x - 8} ${y + 11} C${x - 4} ${y + 15} ${x + 4} ${y + 15} ${x + 8} ${y + 11} L${x + 16} ${y + 11} L${x + 14} ${y + 6} L${x + 21} ${y + 4} L${x + 16} ${y} C${x + 17} ${y - 7} ${x + 12} ${y - 15} ${x} ${y - 15} Z`, F);
    };
    const griffes = (x, y, r) => L(`M${x - r * .55} ${y + r * .45} l-1 4 M${x} ${y + r * .6} v4.5 M${x + r * .55} ${y + r * .45} l1 4`, '#ffffff', 1.8);
    const patte = (x, y, r) => { E(x, y, r, r * .85, N); E(x, y + 1, r * .42, r * .34, '#f08898', 0); griffes(x, y, r); };
    /* Debout comme un ours : deux jambes courtes et épaisses, et des bras qui pendent le long du corps */
    const jambe = (x, haut) => { E(x, 51 - haut, 9, 9, U); patte(x, 56 - haut, 8); };
    const bras = (x, y, c) => { P(`M${x - c * 4} ${y - 10} C${x + c * 9} ${y - 9} ${x + c * 12} ${y + 6} ${x + c * 8} ${y + 15} L${x - c * 3} ${y + 15} C${x - c * 7} ${y + 6} ${x - c * 8} ${y - 4} ${x - c * 4} ${y - 10} Z`, U); patte(x + c * 3, y + 16, 7.5); };
    const coutures = chemin => L(chemin, C, 1.8);
    const torse = () => P(`M32 ${12 + b} C12 ${12 + b} 9 ${28 + b} 11 ${40 + b} C12 ${54 + b} 22 ${57 + b} 32 ${57 + b} C42 ${57 + b} 52 ${54 + b} 53 ${40 + b} C55 ${28 + b} 52 ${12 + b} 32 ${12 + b} Z`, U);

    if (d === 0) {
      jambe(19, Math.max(0, s) * 4); jambe(45, Math.max(0, -s) * 4); torse(); E(32, 43 + b, 13, 12, '#545064', 0); L(`M32 ${31 + b} v22`, N, 1.8); E(32, 31 + b, 1.8, 2.4, '#f0b820', .6);
      if (k < 0) { bras(9, 29 + b - s * 2, -1); bras(55, 29 + b + s * 2, 1); } else bras(9, 29 + b, -1);
      tete(32, 11 + b); L(`M32 ${-2 + b} v5 M27 ${-1 + b} l1 4 M37 ${-1 + b} l-1 4`, D, 2); visage(32, 12 + b);
    } else if (d === 1) {
      tete(32, 11 + b); jambe(19, Math.max(0, s) * 4); jambe(45, Math.max(0, -s) * 4);
      if (k < 0) { bras(9, 29 + b - s * 2, -1); bras(55, 29 + b + s * 2, 1); } else bras(9, 29 + b, -1);
      torse(); coutures(`M24 ${22 + b} l3 8 M32 ${20 + b} v10 M40 ${22 + b} l-3 8 M19 ${38 + b} l8 3 M45 ${38 + b} l-8 3`); E(32, 52 + b, 5 + q, 4.5, N);
    } else {
      E(11, 46 + b + q * 2, 5, 4.5, N);
      jambe(22 + s * 5, 0);
      P(`M30 ${13 + b} C12 ${14 + b} 8 ${30 + b} 12 ${42 + b} C15 ${54 + b} 26 ${57 + b} 34 ${56 + b} C46 ${54 + b} 48 ${44 + b} 46 ${32 + b} C45 ${20 + b} 40 ${13 + b} 30 ${13 + b} Z`, U);
      E(37, 42 + b, 8, 11, '#545064', 0); coutures(`M17 ${24 + b} l6 4 M13 ${35 + b} l7 3 M17 ${45 + b} l6 2`);
      jambe(39 - s * 5, 0);
      tete(37, 11 + b); L(`M37 ${-2 + b} v5 M32 ${-1 + b} l1 4 M42 ${-1 + b} l-1 4`, D, 2); visage(39, 12 + b);
      if (k < 0) bras(27 + s * 3, 29 + b, 1);
    }
    /* Le coup : un bras se lève et la grosse patte s'abat */
    if (k >= 0) {
      const r = [11, 13, 12, 9][k], vers = (x0, y0, x, y) => { T(`M${x0} ${y0} Q${(x0 + x) / 2 + 4} ${(y0 + y) / 2 - 4} ${x} ${y}`, U, 9); patte(x, y, r); };
      if (d === 0) vers(50, 28 + b, [60, 52, 36, 50][k], [6, 40, 56, 48][k]);
      if (d === 1) vers(50, 28 + b, [60, 50, 34, 48][k], [6, -2, 2, 18][k]);
      if (d === 2) vers(36, 28 + b, [30, 62, 62, 52][k], [2, 26, 48, 50][k]);
    }
  }

  function image(...p) { return dessinee(dessiner, p); }
  function dessinee(dessin, p) {
    const [c, g] = toile(400, 384);
    g.scale(4, 4); g.translate(18, 14); cible(g); dessin(...p);
    return pixeliser(c, PALETTE);
  }

  /* La patte de la Méga Baffe vue de dessus, au bout d'un bras assez long pour sortir de l'écran */
  function dessinerPatte() {
    const [c, g] = toile(960, 2000); g.scale(4, 4); cible(g);
    P('M62 -10 C58 180 52 260 46 330 Q40 400 120 402 Q200 400 194 330 C188 260 182 180 178 -10 Z', F, 3);
    for (let y = 20; y < 320; y += 52) { P(`M${60 - y * .03} ${y} q34 8 46 24 q-24 -4 -${47} -2 Z`, D, 0); P(`M${180 + y * .03} ${y + 20} q-34 8 -46 24 q24 -4 47 -2 Z`, D, 0); }
    P('M40 372 Q36 330 76 322 Q120 306 164 322 Q204 330 200 372 Q206 440 120 444 Q34 440 40 372 Z', W, 3);
    for (const [x, y] of [[50, 432], [96, 454], [144, 454], [190, 432]]) { P(`M${x - 7} ${y + 22} L${x} ${y + 44} L${x + 7} ${y + 22} Z`, '#ffffff', 2); E(x, y, 27, 29, W, 3); }
    L('M73 414 Q72 436 74 446 M120 424 V452 M167 414 Q168 436 166 446', D, 3);
    return pixeliser(c, PALETTE);
}

  const PALETTE_PORTRAIT = [...PALETTE, '#c88a48'];

  NM.chats.bouboule = {
    /* Pouvoir offert « Onde de choc » : il frappe le sol, les spectres tout autour sont projetés et sonnés */
    pouvoir(combat, chat, cle) {
      if (cle !== 'onde') return;
      chat.tasser(1.5, .6);
      combat.frapper({ x: chat.x, y: chat.y, angle: 0, portee: 430, ouverture: Math.PI, degats: 40, recul: 1500, force: 1.8, etourdi: 1.2, arret: .1, ecrase: true, feu: 1 });
      /* Trois cercles de grosses flammes qui s'élargissent autour de lui */
      [[130, 9, 150], [270, 15, 180], [420, 22, 160]].forEach(([r, n, haut], k) => {
        for (let i = 0; i < n; i++) { const a = i / n * 6.283 + k * .3; combat.effets.grandeFlamme(chat.x + Math.cos(a) * r, chat.y + Math.sin(a) * r * .6, haut, 800, k * 110); }
      });
      combat.effets.onde(chat.x, chat.y, 4); combat.effets.poudre(chat.x, chat.y, 18); combat.effets.secouer(2); combat.sauterMeubles(chat.x, chat.y);
      combat.flaques = combat.flaques.filter(f => Math.hypot(chat.x - f.x, chat.y - f.y) > 430 || f.image.destroy());
    },
    nom: 'Bouboule', race: 'Maine coon', accroche: 'La grosse baffe',
    /* Pour l'écran de choix : vie, portée, vitesse, sur 5 */
    notes: [5, 2, 2], fond: ['#e8783c', '#f4944a'],
    vie: 8, vitesse: 370, rayon: 34,

    /* Images : toile de 100 x 96, pieds à la ligne 73. Le côté gauche est le miroir du droit. */
    /* « Gros Matou » prend une autre forme : les images `ours-...` */
    echelle: 2.4, origine: [.5, 73 / 96], formeGeante: 'ours-',
    dessinerImages() {
      const images = {};
      ['bas', 'haut', 'cote'].forEach((nom, d) => {
        images[nom] = {
          repos: [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * 6.283; return image(d, 0, -1, Math.sin(a) * .5, (1 - Math.cos(a)) * .8); }),
          marche: [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const s = Math.sin(i / 8 * 6.283); return image(d, s, -1, s, -Math.abs(s) * 2.5); }),
          attaque: [0, 1, 2, 3].map(k => image(d, 0, k, [-.6, .8, .5, 0][k], [2, -1, 0, 0][k])),
        };
        const ours = (...p) => dessinee(dessinerOurs, p);
        images['ours-' + nom] = {
          repos: [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * 6.283; return ours(d, 0, -1, Math.sin(a) * .5, (1 - Math.cos(a)) * .8); }),
          marche: [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const s = Math.sin(i / 8 * 6.283); return ours(d, s, -1, s, -Math.abs(s) * 2.5); }),
          attaque: [0, 1, 2, 3].map(k => ours(d, 0, k, [-.6, .8, .5, 0][k], [2, -1, 0, 0][k])),
        };
      });
      return images;
    },
    /* Grand dessin de l'écran de choix, repris de la maquette */
    dessinerPortrait() {
      return NM.portrait(110, PALETTE_PORTRAIT, ({ P, E, L, eye, cel }) => {
        P('M168 250 C215 240 205 150 180 140 C200 180 185 215 150 225 Z', '#8a5630', 4);
        L('M178 165 l14 -3 M186 188 l15 2 M178 212 l12 8', '#4a2a1c', 7);
        for (const x of [82, 140]) E(x, 280, 17, 11, '#fff2d8', 4);
        cel(P('M110 120 C40 120 20 180 28 215 L14 222 L34 232 L22 248 L48 248 C62 278 160 280 174 248 L198 246 L186 232 L206 220 L190 214 C198 170 178 120 110 120 Z', '#b87a3e', 4), 'rgba(60,20,30,.25)', 26, 14);
        P('M110 185 C62 185 56 225 66 240 L60 254 L80 250 L84 264 L100 256 L110 268 L122 256 L138 264 L142 250 L162 254 L154 238 C164 220 156 185 110 185 Z', '#fff2d8', 3);
        P('M62 118 L48 68 L96 98 Z', '#b87a3e', 4); P('M158 118 L174 68 L124 98 Z', '#b87a3e', 4); P('M64 108 L58 84 L84 100 Z', '#f08898', 0); P('M156 108 L164 84 L136 100 Z', '#f08898', 0);
        L('M50 70 l-6 -16 M172 70 l8 -16', '#1a0c14', 5);
        cel(P('M110 90 C68 90 54 120 58 148 L40 158 L62 164 L50 180 L76 176 C90 190 130 190 144 176 L170 180 L158 164 L180 158 L162 148 C166 120 152 90 110 90 Z', '#c88a48', 4), 'rgba(60,20,30,.2)', 20, 10);
        L('M110 94 l0 16 M96 96 l4 12 M124 96 l-4 12', '#4a2a1c', 6);
        eye(92, 128, 14, 4, 2, '#f0b820'); eye(130, 128, 14, -4, 2, '#f0b820'); P('M68 108 L108 122 L106 130 L70 120 Z', '#4a2a1c', 2); P('M154 108 L114 122 L116 130 L152 120 Z', '#4a2a1c', 2);
        E(111, 150, 30, 17, '#fff2d8', 3); E(111, 142, 9, 6, '#f08898', 2); P('M84 156 Q111 182 140 154 Q111 166 84 156 Z', '#7a1830', 3); P('M94 160 l5 11 l6 -8 Z', '#ffffff', 2); P('M118 164 l6 9 l5 -13 Z', '#ffffff', 2);
        for (const x of [46, 176]) { E(x, 226, 27, 25, '#fff2d8', 4); for (const i of [-10, 0, 10]) L(`M${x + i} 240 l0 9`, '#1a0c14', 3); E(x, 222, 9, 7, '#f08898', 0); }
      });
    },
    /* Images propres à ses attaques */
    dessinerObjets() { return { 'bouboule-ultime': dessinerPatte() }; },

    /* Dash : intouchable pendant toute sa durée. Vitesse en pixels par seconde. */
    esquive: { duree: .22, vitesse: 1150, recharge: .75 },

    /* Attaque simple : trois baffes, la troisième plus large. Durées en secondes, distances en pixels. */
    simple: {
      bouton: 'Baffe', suite: .4,
      coups: [
        { elan: .07, duree: .26, portee: 130, ouverture: 1.1, degats: 10, recul: 420, force: 1 },
        { elan: .07, duree: .26, portee: 130, ouverture: 1.1, degats: 10, recul: 420, force: 1 },
        { elan: .11, duree: .40, portee: 175, ouverture: 1.75, degats: 18, recul: 760, force: 1.5, mot: 'PAF !' },
      ],
    },

    /* Attaque spéciale À VALIDER : saut écrasant. Il se ramasse, disparaît vers le plafond, puis tombe de tout son poids.
       Le sol se fend, les meubles sautent, l'encre est balayée et les spectres restent sonnés. */
    special: {
      nom: 'Saut écrasant', bouton: 'Saut', recharge: 6,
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
              pose = true; chat.tasser(1.75, .45); NM.sons.jouer('special_choc');
              combat.frapper({ x: chat.x, y: chat.y, angle: 0, portee: PORTEE, ouverture: Math.PI, degats: 60, degatsLoin: 35, recul: 1700, force: 2.2, etourdi: 1.3, arret: .16, mot: 'BOUM !!', onde: true });
              combat.effets.cataclysme(chat.x, chat.y, portee); combat.sauterMeubles(chat.x, chat.y);
            }
            return t >= T3 + REPRISE;
          },
        };
      },
    },

    /* Coup ultime : une patte géante tombe du plafond et écrase la pièce. La jauge se remplit à chaque spectre touché. */
    ultime: {
      nom: 'Méga Baffe', bouton: 'MÉGA', touches: 40,
      lancer(combat, chat) {
        const ELAN = .75, CHUTE = .13, POSE = .55, LEVEE = .4, cam = combat.cameras.main, vue = cam.worldView;
        const x = Phaser.Math.Clamp(vue.centerX, 500, NM.L - 500), y = Math.min(vue.centerY + 150, 800);
        const voile = combat.add.rectangle(0, 0, NM.L, NM.H, 0x07041a, 0).setOrigin(0).setDepth(NM.PROF.effets - 5);
        const ombre = combat.add.image(x, y, 'ombre').setScale(3).setAlpha(0).setDepth(NM.PROF.effets - 4);
        const patte = combat.add.image(x, -200, 'bouboule-ultime').setOrigin(.5, .94).setScale(3.4).setDepth(NM.PROF.effets + 5);
        combat.effets.mot(x, vue.y + 330, 'MÉGA BAFFE !', 1.5); combat.effets.halo(chat.x, chat.y - 50, 0xffc040, 7, 750, 1);
        let t = 0, pose = false;
        return {
          intouchable: true,
          maj(dt) {
            t += dt; chat.image = ['attaque', t < ELAN ? 0 : 3];
            if (t < ELAN) {
              /* Tous les spectres se figent, l'ombre grandit : on sent le coup venir */
              const u = t / ELAN; combat.figer(.5); voile.setAlpha(u * .6); ombre.setAlpha(u).setScale(3 + u * 17, 3 + u * 11); chat.tasser(1.15, .85); return false;
            }
            const v = (t - ELAN) / CHUTE;
            if (v < 1) { patte.y = -200 + (y + 200) * v * v; return false; }
            patte.y = y;
            if (!pose) {
              pose = true; NM.sons.jouer('ultime_choc'); voile.setAlpha(0); ombre.setAlpha(0);
              combat.frapper({ x, y, angle: 0, portee: 2500, ouverture: Math.PI, degats: 150, recul: 300, force: 2.6, etourdi: 1.5, arret: .3, onde: true, ultime: combat.nouveauSort() });
              combat.effets.megaImpact(x, y); combat.sauterMeubles(x, y); NM.sons.jouer('voix_mega');
              combat.time.delayedCall(260, () => { combat.sauterMeubles(x, y); NM.sons.jouer('special_choc'); });
              combat.tweens.add({ targets: patte, scaleX: { from: 4.3, to: 3.4 }, scaleY: { from: 2.7, to: 3.4 }, duration: 380, ease: 'Elastic.easeOut' });
              combat.tweens.add({ targets: patte, y: -300, delay: POSE * 1000, duration: LEVEE * 1000, ease: 'Cubic.easeIn' });
            }
            if (t < ELAN + CHUTE + POSE) return false;
            /* La patte remonte toute seule, le chat peut déjà repartir */
            combat.time.delayedCall(LEVEE * 1000 + 300, () => patte.destroy()); voile.destroy(); ombre.destroy();
            return true;
          },
        };
      },
    },
  };
})();
