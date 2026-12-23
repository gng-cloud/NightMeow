/* Le dentier claqueur : il avance par petits bonds en claquant des dents, puis mord tout ce qui est devant lui. */
(() => {
  const { E, R, lueur, sculpter } = NM.dessin;
  const GENCIVE = ['#4a1020', '#8a2440', '#c84c68', '#f08898', '#ffc0c8'];
  NM.spectres.dentier = {
    nom: 'Dentier claqueur', vie: 55, vitesse: 190, rayon: 52, poids: 2.6, tenace: true, echelle: 1.35, lueur: 0xff7090,
    dessiner(q, x, y) {
      lueur(x, y, 52, '#802840', .7);
      for (const d of [-1, 1]) {
        q.drawImage(sculpter(80, 34, [E(40, 17, 37, 14, GENCIVE)], '#1c0410'), x - 40, y + d * 22 - 17);
        for (let i = 0; i < 7; i++) { const px = x - 30 + i * 9, h = i % 6 ? 13 : 9; R(px - 1, d < 0 ? y - 14 : y + 14 - h, 9, h + 1, '#2a1018'); R(px, d < 0 ? y - 14 : y + 14 - h, 7, h, '#fff8e0'); R(px, d < 0 ? y - 14 : y + 14 - h, 2, h, '#ffffff'); }
      }
      NM.oeilSpectre(x - 13, y - 30, '#ffe040', 4); NM.oeilSpectre(x + 13, y - 30, '#ffe040', 4);
    },
    maj(s, dt, combat) {
      const c = combat.chat, d = Math.hypot(c.x - s.x, c.y - s.y), PORTEE = 160;
      s.repos = (s.repos ?? .5) - dt;
      if (s.etat === 'leve') {
        s.tremble = 8; s.elan -= dt;
        if (s.elan > 0) return;
        s.etat = 'plane'; s.repos = 1.7;
        combat.effets.onde(s.x, s.y, 1.2); combat.effets.mot(s.x, s.y - 150, 'CLAC !', 1);
        if (d < PORTEE && c.hauteur < 40) combat.blesserChat(s.x, s.y);
        return;
      }
      if (d < PORTEE - 30 && s.repos <= 0) { s.etat = 'leve'; s.elan = .55; combat.effets.menace(s.x, s.y, PORTEE, 550); return; }
      /* Bond, pause, bond */
      if (s.temps % .7 < .35) {
        if (s.veilleur || d > 420) s.assaillirDormeur(dt * 1.4, combat, 5, 1.9);
        else s.vers((c.x - s.x) / (d || 1), (c.y - s.y) / (d || 1), dt);
        s.haut = Math.sin((s.temps % .7) / .35 * Math.PI) * 45;
      } else s.haut = 0;
    },
  };
})();
