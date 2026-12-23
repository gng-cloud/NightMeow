/* Copie hantée, notée 0 : fonce sur le dormeur. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const PAPIER = ['#4a4478', '#7a74a8', '#b4aed4', '#e4e0f4', '#fffdf6'];
  /* Yeux luisants communs à tous les spectres */
  NM.oeilSpectre = (x, y, c, r = 4) => { disc(x, y, r + 1, r + 2, '#0a0614'); disc(x, y, r * .6, r, c); R(x - 1, y - 2, 1, 1, '#fff'); lueur(x, y, r * 4, c, .7); };

  NM.spectres.copie = {
    nom: 'Copie hantée', vie: 20, vitesse: 135, rayon: 42, poids: 1, echelle: 1.2, lueur: 0x8088ff,
    dessiner(q, x, y) {
      lueur(x, y, 48, '#404890', .8);
      const c = sculpter(70, 84, [P([[14, 8], [56, 4], [62, 56], [54, 74], [46, 64], [38, 80], [30, 66], [20, 76], [10, 58]], PAPIER, .78), E(35, 30, 24, 26, PAPIER), P([[44, 4], [56, 4], [57, 18]], PAPIER, .35), E(9, 44, 5, 14, PAPIER, { a: .9 }), E(63, 40, 5, 14, PAPIER, { a: -.9 })], '#1a1238');
      q.drawImage(c, x - 35, y - 42);
      for (let i = 0; i < 4; i++) R(x - 18, y + 6 + i * 6, 34 - (i % 2) * 9, 1, '#8a84b8');
      NM.oeilSpectre(x - 10, y - 12, '#ff3050'); NM.oeilSpectre(x + 10, y - 13, '#ff3050'); disc(x, y, 6, 4, '#0a0614');
      q.font = 'bold 16px monospace'; q.fillStyle = '#e0303c'; q.fillText('0', x + 9, y + 28);
      q.strokeStyle = '#e0303c'; q.lineWidth = 1.5; q.beginPath(); q.arc(x + 13.5, y + 22, 10, 0, 7); q.stroke();
    },
    maj(s, dt, combat) { s.assaillirDormeur(dt, combat, 3, 1.5); },
  };
})();
