/* La cinématique de la nuit du Dévoreur, en 480 x 270 : après le grenier, tout est calme ; le courant saute, toute la maison
   s'éteint ; le Dévoreur de rêves sort de sous le lit, enferme le dormeur et s'enfuit ; le chat le prend en chasse. */
NM.cinematiques.devoreur = (images, nom) => {
  const W = 480, H = 270;
  const { toile, cible, R, disc, lueur } = NM.dessin;
  const [out, O] = toile(W, H);
  const borne = v => Math.max(0, Math.min(1, v));
  const doux = v => { v = borne(v); return v * v * (3 - 2 * v); };
  const figure = cle => { const f = NM.spectres[cle], [w, h] = f.toile ?? [130, 150], [c, q] = toile(w, h); cible(q); f.dessiner(q, w / 2, h / 2); return c; };
  const devoreur = figure('devoreur'), cage = figure('cagedevoreur');

  const chatImg = (i, x, y, h) => { const w = h * images[i].width / images[i].height; O.imageSmoothingEnabled = false; O.drawImage(images[i], x - w / 2, y - h * .76, w, h); };
  const monstre = (x, y, k, a = 1) => { O.globalAlpha = a; O.imageSmoothingEnabled = false; O.drawImage(devoreur, x - 120 * k, y - 200 * k, 240 * k, 240 * k); O.globalAlpha = 1; };

  /* La maison vue de dehors ; `allumees` : combien de fenêtres restent éclairées */
  function facade(allumees) {
    cible(O); R(0, 0, W, H, '#0e0a2c'); for (let i = 0; i < 60; i++) R((i * 83) % W, (i * 47) % 140, 1, 1, '#cfe0ff'); disc(420, 46, 18, 18, '#fff3c8');
    R(0, 226, W, 44, '#14241c');
    R(120, 120, 240, 108, '#3a2c50'); O.fillStyle = '#2a1430'; O.beginPath(); O.moveTo(104, 122); O.lineTo(240, 52); O.lineTo(376, 122); O.fill();
    R(224, 176, 34, 52, '#1c0e22');
    [[142, 138], [190, 138], [268, 138], [316, 138], [142, 182], [316, 182]].forEach(([x, y], i) => {
      const on = i < allumees; R(x - 2, y - 2, 28, 30, '#7a5468'); R(x, y, 24, 26, on ? '#ffd060' : '#05040c'); R(x + 11, y, 2, 26, '#7a5468'); if (on) lueur(x + 12, y + 13, 34, '#ffb040', .5);
    });
    /* le voisinage */
    for (const [x, h] of [[10, 70], [62, 50], [388, 60], [436, 82]]) { R(x, 226 - h, 40, h, '#1a1434'); if (allumees) { R(x + 8, 236 - h, 8, 8, '#ffd060'); R(x + 24, 250 - h, 8, 8, '#ffd060'); } }
  }

  /* La chambre, lampe allumée ou dans le noir ; `dormeur` : encore au lit */
  function chambre(t, sombre, dormeur) {
    cible(O); R(0, 0, W, 200, '#2a2150'); for (let x = 6; x < W; x += 24) R(x, 0, 8, 200, 'rgba(255,220,255,.05)'); R(0, 196, W, 4, '#8a5a5e'); R(0, 200, W, 70, '#4a2838');
    for (let y = 208; y < H; y += 12) R(0, y, W, 1, '#2a1422');
    R(40, 36, 80, 72, '#7a5468'); R(45, 41, 70, 62, '#14205a'); disc(96, 60, 10, 10, '#fff3c8'); R(78, 41, 3, 62, '#7a5468');
    R(424, 120, 12, 100, '#8a5040'); R(186, 176, 244, 16, '#d8cfe4'); R(186, 192, 244, 18, '#6a3c38'); R(186, 210, 244, 16, '#0a0614'); R(190, 210, 8, 16, '#3a1c24'); R(418, 210, 8, 16, '#3a1c24');
    disc(398, 170, 30, 11, '#e9e5f2');
    if (dormeur) { disc(392, 160, 19, 20, '#1c0e22'); disc(392, 163, 16, 17, '#f2b286'); disc(390, 148, 17, 9, '#321a28'); R(382, 163, 7, 1, '#2a1020'); R(396, 163, 7, 1, '#2a1020'); R(389, 172, 6, 1, '#8a3a40'); }
    const br = dormeur ? Math.sin(t * 2) : 0; disc(280, 180 - br, 96, 16 + br, '#264a98'); R(186, 178 - br, 196, 24, '#264a98'); R(186, 178 - br, 196, 4, '#4a94cc');
    /* la table de nuit et sa lampe */
    R(440, 176, 28, 34, '#6a3c38'); R(452, 160, 3, 16, '#c89858');
    for (let i = 0; i < 12; i++) R(446 - i * .5, 148 + i, 16 + i, 1, sombre ? '#4a3850' : '#ffc860');
    if (!sombre) lueur(454, 160, 110, '#ffa040', .55);
  }

  const REPLIQUES = [
    [.5, 3, 'Dormeur', 'Grenier rangé. Enfin une vraie nuit...'],
    [5.2, 7, nom, '...Plus de lumière ?'],
    [7.6, 9.8, 'Narrateur', 'Quelque chose remue sous le lit.'],
    [11.6, 14, 'Le Dévoreur', 'Tes rêves sont à moi.'],
    [15, 16.8, 'Dormeur', 'AU SECOURS !'],
    [19, 22, nom, 'Rends-moi mon humain !'],
  ];

  function frame(t) {
    cible(O); O.globalAlpha = 1;
    if (t < 3.4) {
      chambre(t, false, true); chatImg(1, 214, 182, 58); chatImg(Math.sin(t * 2.1) > .9 ? 1 : 0, 150, 244, 50);
    } else if (t < 5) {
      /* Le courant saute, fenêtre après fenêtre */
      facade(t < 3.9 ? 6 : Math.max(0, 6 - Math.floor((t - 3.9) * 12)));
    } else if (t < 7.4) {
      chambre(t, true, true); R(0, 0, W, H, 'rgba(4,2,20,.62)'); chatImg(0, 140, 190, 60);
    } else if (t < 14.4) {
      const sortie = doux((t - 9.6) / 2);
      const secoue = t > 9.6 && t < 11.6 ? Math.sin(t * 60) * 3 : 0;
      O.save(); O.translate(secoue, 0); chambre(t, true, true); O.restore();
      cible(O); R(0, 0, W, H, `rgba(10,0,24,${.62 + sortie * .12})`);
      /* Des yeux sous le lit, puis des griffes */
      if (t < 10.4) for (const [x, d] of [[262, 0], [318, .6], [352, 1.1]]) if (t > 8 + d) for (const e of [0, 14]) { disc(x + e, 219, 4, 2.5, '#ff1830'); lueur(x + e, 219, 16, '#ff1020', .8); }
      if (t > 9 && t < 11) for (const x of [240, 370]) for (let i = 0; i < 4; i++) { const L = doux((t - 9 - i * .1) / .5) * 26; O.strokeStyle = '#e8e0d0'; O.lineWidth = 3; O.beginPath(); O.moveTo(x + i * 8, 218); O.quadraticCurveTo(x + i * 8, 232, x + i * 8 - 6, 220 + L); O.stroke(); }
      if (sortie) monstre(240, 208 + (1 - sortie) * 210, .5 + .55 * sortie, sortie);
      chatImg(Math.sin(t * 12) > 0 ? 0 : 1, 72, 190, 62);
    } else if (t < 18.4) {
      /* La cage se referme, puis il file par la fenêtre */
      const fuite = doux((t - 16.4) / 1.6);
      chambre(t, true, false); R(0, 0, W, H, 'rgba(10,0,24,.7)');
      const x = 250 - fuite * 175, y = 222 - fuite * 135, k = .95 - fuite * .72;
      monstre(x, y, k);
      const u = doux((t - 14.4) / .8);
      O.drawImage(cage, (390 - 190 * u) * (1 - fuite) + (x - 26) * fuite, (92 - (1 - u) * 90) * (1 - fuite) + (y - 30) * fuite, 100 * (1 - fuite * .72), 110 * (1 - fuite * .72));
      chatImg(0, 72, 190 - Math.abs(Math.sin(t * 9)) * 8, 66);
    } else {
      /* La poursuite dans la nuit */
      cible(O); R(0, 0, W, H, '#0a0624'); for (let i = 0; i < 60; i++) R(((i * 83 - t * 60) % W + W) % W, (i * 47) % 150, 2, 1, '#cfe0ff');
      for (let i = 0; i < 9; i++) { const x = ((i * 70 - t * 190) % 630 + 630) % 630 - 70; R(x, 210 - (i % 3) * 22, 34, 60 + (i % 3) * 22, '#140c28'); }
      R(0, 232, W, 38, '#14241c'); for (let i = 0; i < 16; i++) R(((i * 40 - t * 320) % 640 + 640) % 640 - 40, 248, 16, 3, '#2a4434');
      const y = 190 + Math.sin(t * 3) * 8; monstre(370, y, .7);
      O.drawImage(cage, 290, y - 46, 50, 55);
      chatImg(Math.floor(t * 9) % 2 ? 0 : 1, 110 + doux((t - 18.6) / 2) * 60, (t < 22 ? 196 : 240) - Math.abs(Math.sin(t * 11)) * 16, 74);
    }
    cible(O);
    for (const c of [3.4, 5, 7.4, 14.4, 18.4]) { const d = Math.abs(t - c); if (d < .25) R(0, 0, W, H, `rgba(2,1,8,${1 - d / .25})`); }
    /* Le claquement du courant */
    if (t > 3.9 && t < 4) R(0, 0, W, H, '#f4f8ff');
    const barre = 16 + 119 * (1 - doux(t / 1)); R(0, 0, W, barre, '#05040c'); R(0, H - barre, W, barre, '#05040c');
    for (const [a, b, qui, mots] of REPLIQUES) if (t >= a && t < b) {
      R(40, 204, 400, 46, '#c9a45c'); R(42, 206, 396, 42, '#f4e9c8'); R(44, 208, 392, 38, '#140e2c');
      O.font = 'bold 11px monospace'; O.fillStyle = qui === 'Le Dévoreur' ? '#ff5a78' : '#ffcf6e'; O.fillText(qui, 54, 222);
      O.font = '12px monospace'; O.fillStyle = '#fff'; O.fillText(mots.slice(0, Math.floor((t - a) * 30)), 54, 238);
    }
    if (t > 22.2) {
      O.globalAlpha = borne(t - 22.2); R(0, 0, W, H, '#07051a'); O.globalAlpha = borne(t - 23);
      O.textAlign = 'center'; monstre(240, 236, .42, borne(t - 23));
      O.globalAlpha = borne(t - 23);
      O.fillStyle = '#ff7a90'; O.font = '14px serif'; O.fillText('— DERNIÈRE NUIT —', 240, 80);
      O.font = 'bold 28px serif'; O.fillStyle = '#1d1028'; O.fillText('La nuit du Dévoreur', 242, 116); O.fillStyle = '#f4e9c8'; O.fillText('La nuit du Dévoreur', 240, 114);
      O.textAlign = 'left'; O.globalAlpha = 1;
    }
  }

  const sons = [[.5, 'parole'], [2, 'ronfle'], [3.9, 'eclair'], [4.1, 'special_choc'], [5.2, 'parole'], [8, 'boss'], [9.6, 'ultime_choc'], [10.4, 'terre'], [11.6, 'boss'], [14.8, 'boum'], [15, 'parole'], [16.4, 'ruee'], [18.6, 'vague'], [19, 'miaou'], [22.2, 'ultime_choc']];
  return { canvas: out, duree: 25, dessiner: frame, sons };
};
