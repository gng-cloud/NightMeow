/* Pile de manuels : lente et résistante, elle va peser sur le dormeur et écrase le sol si le chat s'approche. */
(() => {
  const { E, R, lueur, sculpter } = NM.dessin;
  const COULEURS = [['#10302c', '#1c5448', '#2e8068', '#4ab08c', '#90e0b8'], ['#2a0c20', '#581838', '#8a2c50', '#c04c68', '#f08890'], ['#10163c', '#1c2a6c', '#2c48a0', '#4874cc', '#88b0f0'], ['#3a1c10', '#6c3a18', '#a86420', '#dc9a30', '#ffd070']];
  NM.spectres.manuels = {
    nom: 'Pile de manuels', vie: 75, vitesse: 62, rayon: 54, poids: 3.5, tenace: true, echelle: 1.4, lueur: 0x50e0a0,
    dessiner(q, x, y) {
      lueur(x, y + 6, 54, '#206858', .7);
      [[-28, 24, 58, 17], [-33, 8, 62, 17], [-24, -9, 54, 18], [-29, -30, 58, 22]].forEach(([dx, dy, w, h], i) => {
        const C = COULEURS[i];
        R(x + dx - 1, y + dy - 1, w + 2, h + 2, '#0a0614'); R(x + dx, y + dy, w, h, C[2]); R(x + dx, y + dy, w, 2, C[4]); R(x + dx, y + dy + 2, w, 2, C[3]); R(x + dx, y + dy + h - 3, w, 3, C[1]);
        R(x + dx + w - 9, y + dy + 2, 7, h - 4, '#ece4d0'); for (let k = 4; k < h - 4; k += 3) R(x + dx + w - 9, y + dy + k, 7, 1, '#a89c90'); R(x + dx + 6, y + dy + 2, 2, h - 4, C[4]);
      });
      NM.oeilSpectre(x - 12, y - 18, '#80ff90'); NM.oeilSpectre(x + 8, y - 18, '#80ff90'); R(x - 16, y - 27, 10, 2, '#0a0614'); R(x + 5, y - 27, 10, 2, '#0a0614');
      for (const d of [-1, 1]) q.drawImage(sculpter(22, 26, [E(11, 13, 9, 11, COULEURS[0])], '#0a0614'), x + d * 33 - 11, y + 4);
    },
    maj(s, dt, combat) {
      const c = combat.chat, d = Math.hypot(c.x - s.x, c.y - s.y), PORTEE = 215;
      s.repos = (s.repos ?? .5) - dt;
      if (s.etat === 'leve') {
        s.tremble = 7; s.elan -= dt;
        if (s.elan > 0) return;
        s.etat = 'plane'; s.repos = 2;
        combat.effets.onde(s.x, s.y, 1.7); combat.effets.poudre(s.x, s.y, 14); combat.effets.secouer(1);
        if (d < PORTEE && c.hauteur < 40) combat.blesserChat(s.x, s.y);
        return;
      }
      if (d < PORTEE - 20 && s.repos <= 0) { s.etat = 'leve'; s.elan = .6; combat.effets.menace(s.x, s.y, PORTEE, 600); return; }
      s.assaillirDormeur(dt, combat, 8, 2.2);
      if (s.toucheChat(combat, -20)) combat.blesserChat(s.x, s.y);
    },
  };
})();
