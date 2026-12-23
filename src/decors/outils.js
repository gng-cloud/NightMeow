/* Fabrique une pièce à partir de ses dessins. Tout est dessiné en 640 x 360 puis affiché 3 fois plus grand ; chaque meuble
   est une image à part, pour que le chat passe devant ou derrière.

   Une pièce donne : lumiere() et fond(q) ; `meubles`, chacun avec `pied` (la ligne où il touche le sol, en pixels d'écran),
   `dessin(q)`, `obstacle` [x0, y0, x1, y1] s'il arrête le chat, et `places` s'il peut changer de place d'une partie à l'autre
   (liste de décalages en pixels d'écran). Les autres champs (limites, depart, lampe, lit, apparitions) sont repris tels quels. */
(() => {
  const { toile, semer, cible, disc, lueur } = NM.dessin;
  const BW = 640, BH = 360, Z = 3;

  /* Assombrit en bleu violet et réchauffe près des lampes, sans toucher à la transparence (ombres portées) */
  function eclairer(c, carte) {
    const g = c.getContext('2d'), im = g.getImageData(0, 0, BW, BH), d = im.data, l = carte.getContext('2d').getImageData(0, 0, BW, BH).data;
    for (let i = 0; i < d.length; i++) if (i % 4 < 3) d[i] = d[i] * l[i] / 255;
    g.putImageData(im, 0, 0);
  }
  function rogner(c) {
    const d = c.getContext('2d').getImageData(0, 0, BW, BH).data;
    let x0 = BW, y0 = BH, x1 = 0, y1 = 0;
    for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) if (d[(y * BW + x) * 4 + 3]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const [o, g] = toile(x1 - x0 + 1, y1 - y0 + 1); g.drawImage(c, -x0, -y0);
    return { canvas: o, x: x0 * Z, y: y0 * Z };
  }

  NM.ombreSol = (x, y, rx) => disc(x, y, rx, rx * .2, 'rgba(16,0,26,.45)');

  NM.fabriquerDecor = def => ({
    ...def,
    echelle: Z,
    dessiner() {
      semer(def.graine ?? 11);
      const [carte, l] = toile(BW, BH); cible(l); def.lumiere(lueur);
      const [f, g] = toile(BW, BH); cible(g); def.fond(g); eclairer(f, carte);
      const meubles = Object.entries(def.meubles).map(([nom, m]) => { const [c, q] = toile(BW, BH); cible(q); m.dessin(q); eclairer(c, carte); return { nom, pied: m.pied, ...rogner(c) }; });
      return { fond: f, images: meubles };
    },
    /* La place des meubles pour cette partie : leurs décalages, et les obstacles qui les suivent */
    disposer(hasard = Math.random) {
      const decalages = {}, obstacles = [...def.obstacles ?? []];
      for (const [nom, m] of Object.entries(def.meubles)) {
        const [dx, dy] = m.places ? m.places[Math.floor(hasard() * m.places.length)] : [0, 0];
        decalages[nom] = [dx, dy];
        if (m.obstacle) { const [x0, y0, x1, y1] = m.obstacle; obstacles.push([x0 + dx, y0 + dy, x1 + dx, y1 + dy]); }
      }
      return { decalages, obstacles };
    },
  });
})();
