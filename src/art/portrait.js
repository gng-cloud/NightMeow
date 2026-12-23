/* Grands dessins des chats, façon dessin animé, réduits en gros pixels. Ils servent au choix du chat et à l'intro.
   Les coordonnées sont celles de la maquette chats-cartoon : `centre` est le milieu du chat, de haut en bas 45 à 305. */
NM.portrait = (centre, palette, dessin) => {
  const K = '#1a0c14', Z = 1.5 * 4;
  const [c, g] = NM.dessin.toile(210 * Z, 260 * Z);
  g.scale(Z, Z); g.translate(105 - centre, -45);
  const P = (d, f, lw = 4) => { const p = new Path2D(d); g.lineJoin = g.lineCap = 'round'; if (lw) { g.lineWidth = lw * 2; g.strokeStyle = K; g.stroke(p); } if (f) { g.fillStyle = f; g.fill(p); } return p; };
  const E = (x, y, rx, ry, f, lw = 4) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); if (lw) { g.lineWidth = lw * 2; g.strokeStyle = K; g.stroke(); } g.fillStyle = f; g.fill(); };
  const L = (d, couleur = K, w = 3) => { g.lineCap = g.lineJoin = 'round'; g.strokeStyle = couleur; g.lineWidth = w; g.stroke(new Path2D(d)); };
  const cel = (p, couleur, dx, dy) => { g.save(); g.clip(p); g.fillStyle = couleur; g.translate(dx, dy); g.fill(p); g.restore(); };
  const eye = (x, y, r, px, py, iris, ir = .45) => { E(x, y, r, r * 1.12, '#ffffff', 3); E(x + px, y + py, r * ir, r * ir, iris, 0); E(x + px, y + py, r * ir * .55, r * ir * .55, K, 0); E(x + px - r * ir * .3, y + py - r * ir * .35, r * .13, r * .13, '#ffffff', 0); };
  dessin({ P, E, L, cel, eye });
  /* La palette reçoit aussi les teintes ombrées */
  const sombre = h => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.substr(i, 2), 16) * .76 + [60, 20, 30][(i - 1) / 2] * .24).toString(16).padStart(2, '0')).join('');
  return NM.dessin.pixeliser(c, [...palette, ...palette.slice(1).map(sombre)]);
};
