/* La boîte à musique : elle ne mord pas, mais sa mélodie attire le chat vers elle, et la toucher fait mal.
   On résiste en marchant à l'opposé, ou on la casse. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const BOIS = ['#2a0c14', '#5a1c28', '#8a3040', '#c05860', '#f09090'];
  const PORTEE = 480, FORCE = 120;
  NM.spectres.boiteamusique = {
    nom: 'Boîte à musique', vie: 34, vitesse: 40, rayon: 46, poids: 2, tenace: true, echelle: 1.2, lueur: 0xffe080,
    dessiner(q, x, y) {
      lueur(x, y, 56, '#807020', .9);
      q.drawImage(sculpter(90, 80, [P([[10, 4], [80, 4], [72, 30], [18, 30]], BOIS, .4), P([[10, 36], [80, 36], [80, 74], [10, 74]], BOIS, .6)], '#140408'), x - 45, y - 36);
      R(x - 35, y + 4, 70, 5, '#f0c848'); R(x - 6, y + 14, 12, 14, '#f0c848'); R(x - 2, y + 18, 4, 6, '#140408');
      /* La danseuse et les notes */
      disc(x, y - 22, 5, 5, '#ffe0cc'); P; q.fillStyle = '#ffb0d0'; q.beginPath(); q.moveTo(x - 12, y - 6); q.lineTo(x, y - 18); q.lineTo(x + 12, y - 6); q.fill(); R(x - 1, y - 8, 2, 12, '#ffe0cc');
      for (const [dx, dy] of [[-32, -30], [28, -38]]) { disc(x + dx, y + dy, 5, 4, '#ffe066'); R(x + dx + 3, y + dy - 14, 2, 14, '#ffe066'); }
      NM.oeilSpectre(x - 20, y + 20, '#ff3050', 3); NM.oeilSpectre(x + 20, y + 20, '#ff3050', 3);
    },
    mourir(s) { s.fil?.destroy(); s.fil = null; },
    maj(s, dt, combat) {
      const c = combat.chat, dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
      s.fil ??= combat.add.graphics().setDepth(NM.PROF.effetsSol + 3); s.fil.clear();
      s.repos = (s.repos ?? 1) - dt;
      if (s.repos <= 0 && s.toucheChat(combat, -14)) { combat.blesserChat(s.x, s.y); s.repos = 1.5; }
      s.tourne = Math.sin(s.temps * 4) * 5;
      if (d > PORTEE || c.geant > 0) return s.vers(dx / d, dy / d, dt);
      if (!c.action?.intouchable && d > 70) c.avancer(-dx / d * FORCE * dt, -dy / d * FORCE * dt);
      if ((s.air = (s.air ?? 0) - dt) <= 0) { s.air = 1.6; NM.sons.jouer('melodie'); }
      /* Des notes qui vont du chat vers la boîte */
      for (let i = 0; i < 7; i++) {
        const u = (i / 7 + s.temps * .6) % 1, x = c.x - dx * u, y = c.y - 45 - dy * u + Math.sin(u * 14) * 16;
        s.fil.fillStyle(0xffe066, .85 * (1 - u * .6)).fillCircle(x, y, 8).fillRect(x + 5, y - 22, 3, 22);
      }
    },
  };
})();
