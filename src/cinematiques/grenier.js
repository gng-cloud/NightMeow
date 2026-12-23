/* La cinématique du cauchemar du grenier, en 480 x 270 : le dormeur pense au grenier à ranger, la trappe toute noire lui
   fait un peu peur, il va se coucher, les cauchemars arrivent et le chat se réveille. */
NM.cinematiques.grenier = (images, nom) => {
  const W = 480, H = 270;
  const { toile, cible, R, disc, lueur } = NM.dessin;
  const [out, O] = toile(W, H);
  const borne = v => Math.max(0, Math.min(1, v));
  const doux = v => { v = borne(v); return v * v * (3 - 2 * v); };
  const figure = cle => { const f = NM.spectres[cle], [w, h] = f.toile ?? [130, 150], [c, q] = toile(w, h); cible(q); f.dessiner(q, w / 2, h / 2); return c; };
  const fantomes = ['mite', 'poupee', 'mygale', 'mannequin', 'boiteamusique', 'manteau'].map(figure);
  const coffre = figure('coffre');

  function tete(x, y, k, peur, t, dort) {
    O.save(); O.translate(x, y); O.scale(k, k); cible(O);
    const tr = peur ? Math.sin(t * 40) * .6 : 0; O.translate(tr, 0);
    disc(0, 0, 19, 21, '#1c0e22'); disc(-17, 2, 4, 5, '#d88a66'); disc(17, 2, 4, 5, '#d88a66'); disc(0, 2, 16, 18, peur > .5 ? '#e8c0b0' : '#f2b286');
    disc(-7, -13, 12, 8, '#321a28'); disc(8, -14, 11, 7, '#321a28'); disc(0, -17, 13, 6, '#52282a');
    if (dort) { R(-10, 2, 7, 1, '#2a1020'); R(3, 2, 7, 1, '#2a1020'); R(-3, 11, 6, 1, '#8a3a40'); }
    else {
      for (const d of [-7, 7]) { disc(d, 1, 4 + peur * 1.5, 4 + peur * 2, '#ffffff'); disc(d, 2, 2 - peur, 2 - peur, '#1a0c14'); R(d - 4, -7 - peur * 3 + (d < 0 ? peur : -peur) * -1, 8, 2, '#321a28'); }
      if (peur > .5) { disc(0, 13, 5, 3, '#3a0c18'); R(12, -8 + (t * 16) % 16, 2, 4, '#9ae0ff'); }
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

  function chambre() {
    mur('#2a2150', '#4a2838');
    R(40, 36, 80, 72, '#7a5468'); R(45, 41, 70, 62, '#14205a'); disc(96, 60, 10, 10, '#fff3c8'); for (let i = 0; i < 18; i++) R(47 + (i * 37) % 66, 43 + (i * 23) % 56, 1, 1, '#cfe0ff'); R(78, 41, 3, 62, '#7a5468');
    R(424, 120, 12, 100, '#8a5040'); R(186, 176, 244, 16, '#d8cfe4'); R(186, 192, 244, 18, '#6a3c38'); R(190, 210, 8, 16, '#3a1c24'); R(418, 210, 8, 16, '#3a1c24');
    disc(398, 170, 30, 11, '#e9e5f2');
  }
  function couette(t) { cible(O); const br = Math.sin(t * 2); disc(280, 180 - br, 96, 16 + br, '#264a98'); R(186, 178 - br, 196, 24, '#264a98'); R(186, 178 - br, 196, 4, '#4a94cc'); for (let x = 200; x < 374; x += 30) disc(x, 190, 6, 4, '#306cb4'); }

  /* Le couloir et la trappe ouverte sur le noir ; `yeux` : quelque chose regarde d'en haut */
  function trappe(t, yeux) {
    mur('#352a58', '#4a2838');
    cible(O); R(250, 0, 150, 56, '#140c1c'); R(258, 0, 134, 48, '#000000');
    O.strokeStyle = '#a8744c'; O.lineWidth = 6; for (const x of [296, 356]) { O.beginPath(); O.moveTo(x, 44); O.lineTo(x - 14, 232); O.stroke(); }
    for (let y = 70; y < 230; y += 24) R(286 - (y - 44) * .074, y, 66, 5, '#c89058');
    if (yeux) for (const d of [0, 16]) { disc(316 + d, 24, 4, 3, '#ffb020'); lueur(316 + d, 24, 14, '#ff8020', .9); }
  }

  const REPLIQUES = [
    [.4, 2.6, 'Dormeur', 'Demain, je range le grenier.'],
    [3, 5.4, 'Dormeur', "C'est qu'il fait drôlement noir, là-haut..."],
    [5.6, 7.6, 'Dormeur', "On aurait dit... qu'on me regardait."],
    [8.4, 10.8, 'Dormeur', 'Bon. Demain. Dodo.'],
    [11.8, 15.4, 'Narrateur', 'Mais dans la nuit, les cauchemars arrivent...'],
    [16.6, 19.4, nom, 'Ce coffre-là, je m’en occupe.'],
  ];

  function frame(t) {
    cible(O); O.globalAlpha = 1;
    if (t < 5.4) {
      trappe(t, t > 4.6 && Math.sin(t * 9) > -.7);
      const x = 120 + doux((t - 2) / 1.4) * 60, peur = t > 3 ? .45 : 0;
      corps(x, 140, peur, t); tete(x, 120, 1.3, peur, t);
      chatImg(Math.sin(t * 2.1) > .95 ? 1 : 0, 60, 214, 62);
      /* La bulle de pensée : balai et cartons */
      if (t < 2.8) { cible(O); disc(x + 70, 70, 44, 30, '#f4e9c8'); disc(x + 34, 100, 6, 5, '#f4e9c8'); disc(x + 22, 108, 3, 3, '#f4e9c8'); R(x + 46, 62, 26, 24, '#b88c58'); R(x + 57, 62, 5, 24, '#e0c088'); R(x + 86, 48, 4, 34, '#8a5430'); R(x + 80, 80, 16, 10, '#e8b850'); }
    } else if (t < 7.8) {
      R(0, 0, W, H, '#0c0620');
      for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283 + t * .4; O.fillStyle = i % 2 ? '#1c1040' : '#2a1858'; O.beginPath(); O.moveTo(240, 140); O.lineTo(240 + Math.cos(a) * 400, 140 + Math.sin(a) * 400); O.lineTo(240 + Math.cos(a + .14) * 400, 140 + Math.sin(a + .14) * 400); O.fill(); }
      tete(240, 130, 4 + (t - 5.4) * .2, .8, t);
    } else if (t < 11.2) {
      chambre(); const u = doux((t - 7.8) / 1.6);
      if (u < 1) { corps(100 + u * 220, 130, 0, 0); tete(100 + u * 220, 110 - Math.abs(Math.sin(u * 14)) * 4, 1.2, 0, t); couette(0); }
      else { tete(392, 160, 1.1, 0, t, t > 10); couette(t); }
      chatImg(1, 214, 182, 58);
      if (t > 10) { cible(O); R(0, 0, W, H, `rgba(14,8,50,${borne((t - 10) / .5) * .45})`); }
    } else {
      chambre(); const eveil = t > 15.8;
      tete(392, 160, 1.1, t > 13.5 ? 1 : 0, t, t <= 13.5); couette(t);
      cible(O); R(0, 0, W, H, 'rgba(30,6,70,.45)');
      O.imageSmoothingEnabled = false;
      /* Le coffre surgit au fond, les jouets l'entourent */
      const v = doux((t - 13.2) / 2); if (v) { O.globalAlpha = v * .8; O.drawImage(coffre, 150, 110 - v * 100, 150, 168); O.globalAlpha = 1; }
      fantomes.forEach((f, i) => {
        const u = doux((t - 11.4 - i * .45) / 1.8); if (!u) return;
        const x = [-60, 540, -60, 540, 120, 360][i] * (1 - u) + [70, 400, 140, 340, 100, 385][i] * u, y = [40, 30, 140, 120, -80, -80][i] * (1 - u) + [70, 72, 122, 110, 30, 34][i] * u + Math.sin(t * 3 + i * 2) * 6;
        const recul = eveil ? doux((t - 16.4) / .5) * 14 : 0;
        O.globalAlpha = u * .95; O.drawImage(f, x - 33 + (x < 240 ? -recul : recul), y - 38 - recul, 66, 76); O.globalAlpha = 1;
      });
      const saut = eveil ? Math.sin(borne((t - 15.8) / .5) * Math.PI) * 34 : 0;
      chatImg(eveil && Math.sin(t * 2.1) <= .95 ? 0 : 1, 214, 182 - saut + (eveil ? 6 : 0), eveil ? 82 : 58);
      if (t > 15.8 && t < 17) { cible(O); R(211, 90 - saut, 6, 15, '#1d1028'); R(212, 91 - saut, 4, 9, '#ffe066'); R(212, 102 - saut, 4, 3, '#ffe066'); }
    }
    cible(O);
    for (const c of [5.4, 7.8, 11.2]) { const d = Math.abs(t - c); if (d < .3) R(0, 0, W, H, `rgba(5,3,15,${1 - d / .3})`); }
    const barre = 16 + 119 * (1 - doux(t / 1)); R(0, 0, W, barre, '#05040c'); R(0, H - barre, W, barre, '#05040c');
    for (const [a, b, qui, mots] of REPLIQUES) if (t >= a && t < b) {
      R(40, 204, 400, 46, '#c9a45c'); R(42, 206, 396, 42, '#f4e9c8'); R(44, 208, 392, 38, '#140e2c');
      O.font = 'bold 11px monospace'; O.fillStyle = '#ffcf6e'; O.fillText(qui, 54, 222);
      O.font = '12px monospace'; O.fillStyle = '#fff'; O.fillText(mots.slice(0, Math.floor((t - a) * 30)), 54, 238);
    }
    if (t > 19.6) {
      O.globalAlpha = borne(t - 19.6); R(0, 0, W, H, '#07051a'); O.globalAlpha = borne(t - 20.4);
      O.textAlign = 'center'; O.drawImage(fantomes[1], 214, 150, 52, 60);
      O.fillStyle = '#a996e0'; O.font = '14px serif'; O.fillText('— MONDE 5 —', 240, 90);
      O.font = 'bold 28px serif'; O.fillStyle = '#1d1028'; O.fillText('Le cauchemar du grenier', 242, 126); O.fillStyle = '#f4e9c8'; O.fillText('Le cauchemar du grenier', 240, 124);
      O.textAlign = 'left'; O.globalAlpha = 1;
    }
  }

  const sons = [[.4, 'parole'], [3, 'parole'], [4.6, 'boss'], [5.6, 'parole'], [8.4, 'parole'], [10, 'ronfle'], [11.5, 'spectre_apparait'], [12.4, 'melodie'], [13.4, 'boss'], [13.6, 'dormeur_touche'], [15.8, 'miaou'], [16.2, 'vague'], [16.8, 'parole'], [19.6, 'ultime_choc']];
  return { canvas: out, duree: 22.5, dessiner: frame, sons };
};
