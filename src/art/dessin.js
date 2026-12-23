/* Outils de dessin repris des maquettes. Toutes les images du jeu sont dessinées par du code au lancement. */
NM.dessin = (() => {
  const toile = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: true })]; };
  const borne = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const hex = s => [1, 3, 5].map(i => parseInt(s.substr(i, 2), 16));

  /* Hasard à graine fixe, pour que le décor soit toujours le même. */
  let graine = 7;
  const semer = n => { graine = n; };
  const rnd = () => (graine = (graine * 16807) % 2147483647) / 2147483647;

  /* Dessin direct sur la toile courante */
  let q = null;
  const cible = ctx => { q = ctx; ctx.imageSmoothingEnabled = false; };
  const R = (x, y, w, h, c) => { q.fillStyle = c; q.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const disc = (x, y, rx, ry, c) => { q.fillStyle = c; q.beginPath(); q.ellipse(x, y, rx, ry, 0, 0, 7); q.fill(); };
  function lueur(x, y, r, c, a = 1) {
    q.save(); q.globalCompositeOperation = 'lighter';
    const d = q.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, c); d.addColorStop(1, 'rgba(0,0,0,0)');
    q.globalAlpha = a; q.fillStyle = d; q.fillRect(x - r, y - r, r * 2, r * 2); q.restore();
  }

  /* Volumes éclairés en haut à gauche, tramés puis cernés */
  const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const E = (x, y, rx, ry, r, o = {}) => ({ t: 'e', x, y, rx, ry, r, ...o });
  const P = (p, r, flat) => ({ t: 'p', p, r, flat });
  function sculpter(w, h, formes, cerne = '#140b1e') {
    const [c, g] = toile(w, h), im = g.createImageData(w, h), d = im.data, plein = new Uint8Array(w * h);
    for (const p of formes) {
      const rampe = p.r.map(hex);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        let u = 0, v = 0;
        if (p.t === 'e') {
          const a = p.a || 0, dx = x + .5 - p.x, dy = y + .5 - p.y;
          u = (dx * Math.cos(a) + dy * Math.sin(a)) / p.rx; v = (-dx * Math.sin(a) + dy * Math.cos(a)) / p.ry;
          if (u * u + v * v > 1) continue;
        } else {
          let dedans = false;
          for (let i = 0, j = p.p.length - 1; i < p.p.length; j = i++) {
            const [xi, yi] = p.p[i], [xj, yj] = p.p[j];
            if ((yi > y + .5) !== (yj > y + .5) && x + .5 < (xj - xi) * (y + .5 - yi) / (yj - yi) + xi) dedans = !dedans;
          }
          if (!dedans) continue;
        }
        const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v));
        const lum = p.flat ?? borne((-u * .55 - v * .65 + nz * .55) * .75 + .2);
        const f = borne(lum) * (rampe.length - 1) + (BAY[(x & 3) + (y & 3) * 4] / 16 - .5) * .7;
        const col = rampe[borne(Math.round(f), 0, rampe.length - 1)], k = (y * w + x) * 4;
        d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255; plein[y * w + x] = 1;
      }
    }
    const o = hex(cerne), vu = (x, y) => x >= 0 && x < w && y >= 0 && y < h && plein[y * w + x];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (plein[y * w + x] || !(vu(x + 1, y) || vu(x - 1, y) || vu(x, y + 1) || vu(x, y - 1))) continue;
      const k = (y * w + x) * 4; d[k] = o[0]; d[k + 1] = o[1]; d[k + 2] = o[2]; d[k + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    return c;
  }

  /* Trait de dessin animé : formes cernées d'encre, sur la toile courante */
  const K = '#1a0c14';
  const encre = {
    K,
    P(d, f, lw = 1.3) { const p = new Path2D(d); q.lineJoin = q.lineCap = 'round'; if (lw) { q.lineWidth = lw * 2; q.strokeStyle = K; q.stroke(p); } if (f) { q.fillStyle = f; q.fill(p); } },
    E(x, y, rx, ry, f, lw = 1.3) { q.beginPath(); q.ellipse(x, y, rx, ry, 0, 0, 7); if (lw) { q.lineWidth = lw * 2; q.strokeStyle = K; q.stroke(); } q.fillStyle = f; q.fill(); },
    L(d, c = K, w = 1.3) { q.lineCap = q.lineJoin = 'round'; q.strokeStyle = c; q.lineWidth = w; q.stroke(new Path2D(d)); },
    T(d, c, w) { encre.L(d, K, w + 2.6); encre.L(d, c, w); },
    oeil(x, y, r, iris, dx = 0, pr = .6) { encre.E(x, y, r, r * 1.1, '#ffffff', 1); encre.E(x + dx, y + .3, r * pr, r * pr, iris, 0); encre.E(x + dx, y + .6, r * pr * .6, r * pr * .65, K, 0); },
  };

  /* Réduit un dessin 4 fois trop grand en pixels francs : couleur majoritaire, puis ombre et reflet au bord du trait.
     La première couleur de la palette est l'encre. */
  function pixeliser(source, palette) {
    const w = source.width / 4, h = source.height / 4, pal = palette.map(hex), vide = pal.length;
    const src = source.getContext('2d').getImageData(0, 0, source.width, source.height).data;
    const cache = new Map();
    const proche = k => {
      if (src[k + 3] < 128) return vide;
      const cle = src[k] << 16 | src[k + 1] << 8 | src[k + 2];
      let m = cache.get(cle);
      if (m === undefined) {
        let min = Infinity;
        pal.forEach((p, i) => { const e = (src[k] - p[0]) ** 2 + (src[k + 1] - p[1]) ** 2 + (src[k + 2] - p[2]) ** 2; if (e < min) { min = e; m = i; } });
        cache.set(cle, m);
      }
      return m;
    };
    const idx = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const n = new Float32Array(vide + 1);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) n[proche(((y * 4 + j) * w * 4 + x * 4 + i) * 4)]++;
      n[0] *= 1.35;
      idx[y * w + x] = n.indexOf(Math.max(...n));
    }
    const [c, g] = toile(w, h), im = g.createImageData(w, h);
    const bord = (x, y) => x < 0 || y < 0 || x >= w || y >= h || idx[y * w + x] === 0 || idx[y * w + x] === vide;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = idx[y * w + x];
      if (i === vide) continue;
      let [r, v, b] = pal[i];
      if (i) {
        if (bord(x, y + 1) || bord(x, y + 2) || bord(x + 1, y) || bord(x + 2, y + 2)) { r = r * .72 + 19.6; v = v * .72 + 5.6; b = b * .72 + 22.4; }
        else if ((bord(x, y - 1) || bord(x - 1, y - 1)) && r + v + b < 700) { r = r * .65 + 89; v = v * .65 + 86; b = b * .65 + 77; }
      }
      im.data.set([r, v, b, 255], (y * w + x) * 4);
    }
    g.putImageData(im, 0, 0);
    return c;
  }

  return { toile, borne, semer, rnd, cible, R, disc, lueur, E, P, sculpter, encre, pixeliser };
})();
