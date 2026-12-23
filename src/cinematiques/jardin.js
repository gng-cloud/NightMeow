/* La cinématique du cauchemar du jardin, en 480 x 270 : l'épouvantail vu par la fenêtre (loin au premier éclair, tout près
   au second), la peur, le coucher, les cauchemars, le réveil du chat. */
NM.cinematiques.jardin = (images, nom) => {
  const W = 480, H = 270;
  const { toile, cible, R, disc, lueur } = NM.dessin;
  const [out, O] = toile(W, H);
  const borne = v => Math.max(0, Math.min(1, v));
  const doux = v => { v = borne(v); return v * v * (3 - 2 * v); };
  const figure = cle => { const f = NM.spectres[cle], [w, h] = f.toile ?? [130, 150], [c, q] = toile(w, h); cible(q); f.dessiner(q, w / 2, h / 2); return c; };
  const fantomes = ['chauvesouris', 'corbeau', 'citrouille', 'taupe', 'luciole', 'corbeau'].map(figure);
  const epouvantail = figure('epouvantail');

  /* La tête du dormeur. peur : 0 tranquille, 1 terrifié ; dort : yeux fermés */
  function tete(x, y, k, peur, t, dort) {
    O.save(); O.translate(x, y); O.scale(k, k); cible(O);
    const tr = peur ? Math.sin(t * 40) * .6 : 0; O.translate(tr, 0);
    disc(0, 0, 19, 21, '#1c0e22'); disc(-17, 2, 4, 5, '#d88a66'); disc(17, 2, 4, 5, '#d88a66'); disc(0, 2, 16, 18, peur > .5 ? '#e8c0b0' : '#f2b286');
    disc(-7, -13, 12, 8, '#321a28'); disc(8, -14, 11, 7, '#321a28'); disc(0, -17, 13, 6, '#52282a');
    if (dort) { R(-10, 2, 7, 1, '#2a1020'); R(3, 2, 7, 1, '#2a1020'); R(-3, 11, 6, 1, '#8a3a40'); }
    else {
      for (const d of [-7, 7]) { disc(d, 1, 4 + peur * 1.5, 4 + peur * 2, '#ffffff'); disc(d, 2, 2 - peur, 2 - peur, '#1a0c14'); R(d - 4, -7 - peur * 3 + (d < 0 ? peur : -peur) * -1, 8, 2, '#321a28'); }
      if (peur > .5) { disc(0, 13, 6, 4 + Math.sin(t * 14), '#3a0c18'); R(-4, 10, 8, 2, '#fff'); R(12, -8 + (t * 16) % 16, 2, 4, '#9ae0ff'); R(-15, -4 + (t * 16 + 7) % 14, 2, 4, '#9ae0ff'); }
      else R(-4, 12, 8, 2, '#8a3a40');
    }
    O.restore(); cible(O);
  }
  function corps(x, y, peur, t) {
    cible(O); const tr = peur ? Math.sin(t * 40) * .8 : 0;
    R(x - 14 + tr, y, 28, 40, '#3f7a9a'); R(x - 14 + tr, y, 6, 40, '#5a9ab8'); R(x - 20 + tr, y + 3, 6, 28, '#3f7a9a'); R(x + 14 + tr, y + 3, 6, 28, '#3f7a9a');
    R(x - 11, y + 40, 9, 26, '#2a2048'); R(x + 2, y + 40, 9, 26, '#2a2048'); R(x - 13, y + 64, 12, 5, '#d0586c'); R(x + 1, y + 64, 12, 5, '#d0586c');
  }
  function mur(c1, c2) {
    cible(O); R(0, 0, W, 200, c1); for (let x = 6; x < W; x += 24) R(x, 0, 8, 200, 'rgba(255,220,255,.05)'); R(0, 196, W, 4, '#8a5a5e'); R(0, 200, W, 70, c2);
    for (let y = 208; y < H; y += 12) R(0, y, W, 1, '#2a1422');
  }
  const chatImg = (i, x, y, h) => { const w = h * images[i].width / images[i].height; O.imageSmoothingEnabled = false; O.drawImage(images[i], x - w / 2, y - h * .76, w, h); };

  /* La chambre de nuit, avec le lit et le chat roulé à son pied */
  function chambre(t) {
    mur('#2a2150', '#4a2838');
    R(40, 36, 80, 72, '#7a5468'); R(45, 41, 70, 62, '#14205a'); disc(96, 60, 10, 10, '#fff3c8'); for (let i = 0; i < 18; i++) R(47 + (i * 37) % 66, 43 + (i * 23) % 56, 1, 1, '#cfe0ff'); R(78, 41, 3, 62, '#7a5468');
    R(424, 120, 12, 100, '#8a5040'); R(186, 176, 244, 16, '#d8cfe4'); R(186, 192, 244, 18, '#6a3c38'); R(190, 210, 8, 16, '#3a1c24'); R(418, 210, 8, 16, '#3a1c24');
    disc(398, 170, 30, 11, '#e9e5f2');
  }
  function couette(t) { cible(O); const br = Math.sin(t * 2); disc(280, 180 - br, 96, 16 + br, '#264a98'); R(186, 178 - br, 196, 24, '#264a98'); R(186, 178 - br, 196, 4, '#4a94cc'); for (let x = 200; x < 374; x += 30) disc(x, 190, 6, 4, '#306cb4'); }

  /* Un éclair : deux coups de lumière blanche */
  const eclair = (t, t0) => { const d = t - t0; return d < 0 || d > .6 ? 0 : d < .12 ? 1 : d < .22 ? .2 : Math.max(0, .9 - (d - .22) * 2.4); };

  /* La fenêtre en grand, sur le jardin ; `pres` : l'épouvantail est contre la vitre */
  function fenetre(t) {
    cible(O); mur('#2a2150', '#4a2838');
    const f = eclair(t, 1.6), g = eclair(t, 4), flash = Math.max(f, g), x = 196, y = 20, w = 250, h = 176;
    R(x - 9, y - 9, w + 18, h + 18, '#7a5468'); R(x, y, w, h, '#0e1648');
    O.save(); O.beginPath(); O.rect(x, y, w, h); O.clip();
    R(x, y, w, h, `rgba(200,210,255,${flash * .8})`);
    disc(x + 40, y + 30, 13, 13, '#fff3c8');
    R(x, y + 112, w, 64, '#16382c'); for (let i = 0; i < w; i += 17) R(x + i, y + 98, 8, 30, '#3a3458'); R(x, y + 108, w, 4, '#3a3458');
    O.imageSmoothingEnabled = false;
    /* Sans éclair il n'est qu'une ombre */
    const voir = (px, py, k, force) => { O.filter = force > .15 ? 'none' : 'brightness(0.25)'; O.drawImage(epouvantail, px - 85 * k, py - 185 * k, 170 * k, 190 * k); O.filter = 'none'; };
    if (t > 1.6 && t < 4) voir(x + 180, y + 132, .42, f);
    if (t >= 4) voir(x + 125, y + 218 + Math.sin(t * 22) * .6, 1.12, Math.max(g, .2));
    for (let i = 0; i < 50; i++) R(x + (i * 53 + t * 40) % w, y + (i * 37 + t * 260) % h, 1, 7, 'rgba(180,200,255,.45)');
    O.restore();
    R(x + w / 2 - 2, y, 4, h, '#7a5468'); R(x, y + h / 2 - 2, w, 4, '#7a5468'); R(x - 14, y + h + 9, w + 28, 7, '#c89858');
    if (flash) R(0, 0, W, H, `rgba(230,235,255,${flash * .3})`);
  }

  const REPLIQUES = [
    [.4, 2, 'Dormeur', 'Quel orage, ce soir...'],
    [2.3, 3.8, 'Dormeur', "Tiens ? Un épouvantail... dans MON jardin ?"],
    [4.3, 7.4, 'Dormeur', "Il est là ! Juste devant la fenêtre !"],
    [8.2, 10.8, 'Dormeur', 'Sous la couette, vite...'],
    [11.8, 15.4, 'Narrateur', 'Mais dans la nuit, les cauchemars arrivent...'],
    [16.6, 19.4, nom, 'Pas touche à mon humain.'],
  ];

  function frame(t) {
    cible(O); O.globalAlpha = 1;
    if (t < 4.6) {
      fenetre(t); corps(100, 140, t > 4 ? 1 : 0, t); tete(100, 120, 1.3, t > 4 ? 1 : t > 1.7 ? .4 : 0, t);
      chatImg(Math.sin(t * 2.1) > .95 ? 1 : 0, 44, 196, 62);
    } else if (t < 7.8) {
      /* La peur, en très gros plan */
      R(0, 0, W, H, '#160a30');
      for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283 + t * .4; O.fillStyle = i % 2 ? '#2a1450' : '#3a1860'; O.beginPath(); O.moveTo(240, 140); O.lineTo(240 + Math.cos(a) * 400, 140 + Math.sin(a) * 400); O.lineTo(240 + Math.cos(a + .14) * 400, 140 + Math.sin(a + .14) * 400); O.fill(); }
      tete(240, 130, 4.2 + (t - 4.6) * .25, 1, t);
    } else if (t < 11.2) {
      /* Au lit : il marche jusqu'au lit, s'allonge, la lumière s'éteint */
      chambre(t); const u = doux((t - 7.8) / 1.6);
      if (u < 1) { corps(100 + u * 220, 130, 0, 0); tete(100 + u * 220, 110 - Math.abs(Math.sin(u * 14)) * 4, 1.2, 0, t); couette(0); }
      else { tete(392, 160, 1.1, 0, t, t > 10); couette(t); }
      chatImg(1, 214, 182, 58);
      if (t > 10) { cible(O); R(0, 0, W, H, `rgba(14,8,50,${borne((t - 10) / .5) * .45})`); }
    } else {
      /* Les cauchemars, puis le chat */
      chambre(t); const eveil = t > 15.8;
      tete(392, 160, 1.1, t > 13.5 ? 1 : 0, t, t <= 13.5); couette(t);
      cible(O); R(0, 0, W, H, 'rgba(30,6,70,.45)');
      O.imageSmoothingEnabled = false;
      fantomes.forEach((f, i) => {
        const u = doux((t - 11.4 - i * .45) / 1.8); if (!u) return;
        const x = [-60, 540, -60, 540, 120, 360][i] * (1 - u) + [90, 400, 160, 330, 225, 285][i] * u, y = [40, 30, 140, 120, -80, -80][i] * (1 - u) + [70, 72, 108, 100, 48, 60][i] * u + Math.sin(t * 3 + i * 2) * 6;
        const recul = eveil ? doux((t - 16.4) / .5) * 14 : 0;
        O.globalAlpha = u * .95; O.drawImage(f, x - 36 + (x < 240 ? -recul : recul), y - 42 - recul, 72, 83); O.globalAlpha = 1;
      });
      const saut = eveil ? Math.sin(borne((t - 15.8) / .5) * Math.PI) * 34 : 0;
      chatImg(eveil && Math.sin(t * 2.1) <= .95 ? 0 : 1, 214, 182 - saut + (eveil ? 6 : 0), eveil ? 82 : 58);
      if (t > 15.8 && t < 17) { cible(O); R(211, 90 - saut, 6, 15, '#1d1028'); R(212, 91 - saut, 4, 9, '#ffe066'); R(212, 102 - saut, 4, 3, '#ffe066'); }
    }
    cible(O);
    /* Fondus entre les plans */
    for (const c of [4.6, 7.8, 11.2]) { const d = Math.abs(t - c); if (d < .3) R(0, 0, W, H, `rgba(5,3,15,${1 - d / .3})`); }
    const barre = 16 + 119 * (1 - doux(t / 1)); R(0, 0, W, barre, '#05040c'); R(0, H - barre, W, barre, '#05040c');
    for (const [a, b, qui, mots] of REPLIQUES) if (t >= a && t < b) {
      R(40, 204, 400, 46, '#c9a45c'); R(42, 206, 396, 42, '#f4e9c8'); R(44, 208, 392, 38, '#140e2c');
      O.font = 'bold 11px monospace'; O.fillStyle = '#ffcf6e'; O.fillText(qui, 54, 222);
      O.font = '12px monospace'; O.fillStyle = '#fff'; O.fillText(mots.slice(0, Math.floor((t - a) * 30)), 54, 238);
    }
    if (t > 19.6) {
      O.globalAlpha = borne(t - 19.6); R(0, 0, W, H, '#07051a'); O.globalAlpha = borne(t - 20.4);
      O.textAlign = 'center'; O.drawImage(fantomes[0], 214, 150, 52, 60);
      O.fillStyle = '#a996e0'; O.font = '14px serif'; O.fillText('— MONDE 4 —', 240, 90);
      O.font = 'bold 28px serif'; O.fillStyle = '#1d1028'; O.fillText('Le cauchemar du jardin', 242, 126); O.fillStyle = '#f4e9c8'; O.fillText('Le cauchemar du jardin', 240, 124);
      O.textAlign = 'left'; O.globalAlpha = 1;
    }
  }

  const sons = [[1.6, 'tonnerre'], [2.3, 'parole'], [4, 'tonnerre'], [4.3, 'dormeur_touche'], [4.8, 'parole'], [8.4, 'parole'], [10, 'ronfle'], [11.5, 'spectre_apparait'], [12.4, 'croa'], [13.4, 'boss'], [13.6, 'dormeur_touche'], [15.8, 'miaou'], [16.2, 'vague'], [16.8, 'parole'], [19.6, 'ultime_choc']];
  return { canvas: out, duree: 22.5, dessiner: frame, sons };
};
