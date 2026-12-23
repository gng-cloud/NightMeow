/* Dent cariée : comme la copie, elle fonce sur ce qu'il faut protéger et bondit sur le chat qui lui barre la route. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const EMAIL = ['#5a4a52', '#94807a', '#c8b496', '#ece0bc', '#fff8e0'], TROU = ['#140806', '#2e1408', '#4a220c', '#6a3410'];
  NM.spectres.carie = {
    nom: 'Dent cariée', vie: 22, vitesse: 140, rayon: 42, poids: 1, echelle: 1.2, lueur: 0xc0a060,
    dessiner(q, x, y) {
      lueur(x, y, 48, '#706030', .8);
      q.drawImage(sculpter(70, 84, [E(35, 30, 27, 24, EMAIL), P([[10, 34], [60, 34], [58, 56], [52, 80], [44, 76], [38, 54], [32, 54], [26, 76], [18, 80], [12, 56]], EMAIL, .7), E(20, 14, 12, 10, EMAIL), E(50, 14, 12, 10, EMAIL), E(50, 22, 9, 8, TROU), E(18, 44, 6, 7, TROU)], '#2a1410'), x - 35, y - 42);
      NM.oeilSpectre(x - 10, y - 12, '#90ff40'); NM.oeilSpectre(x + 10, y - 10, '#90ff40', 3);
      disc(x, y + 4, 11, 7, '#1a0806'); R(x - 8, y - 2, 4, 4, '#ece0bc'); R(x + 3, y + 6, 4, 4, '#ece0bc');
    },
    maj(s, dt, combat) { NM.spectres.copie.maj(s, dt, combat); },
  };
})();
