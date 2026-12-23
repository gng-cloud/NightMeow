/* Propositions de musique pour le niveau 4, composées ici note par note : `node propositions/composer-niveau4.js`.
   Aucune n'est utilisée par le jeu tant qu'elle n'est pas choisie. */
const fs = require('fs'), path = require('path');
const F = 32000;

const demiTon = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const hz = n => { const [, l, alt, o] = n.match(/^([A-G])([#b]?)(\d)$/); return 440 * 2 ** ((demiTon[l] + (alt === '#' ? 1 : alt === 'b' ? -1 : 0) + (+o - 4) * 12 - 9) / 12); };

function morceau(tempo, temps) {
  const croche = 60 / tempo / 2, n = Math.round(F * croche * temps * 2), son = new Float32Array(n);
  let alea = 1; const bruit = () => ((alea = (alea * 16807) % 2147483647) / 2147483647) * 2 - 1;
  /* Une note : forme d'onde, début et durée en croches, volume. La queue qui dépasse revient au début : la boucle est nette. */
  function note(forme, f, debut, duree, v, { duty = .5, vib = 0, glisse = 0, chute = 2.2 } = {}) {
    const d0 = Math.round(debut * croche * F), L = Math.round(duree * croche * F);
    let phase = 0;
    for (let i = 0; i < L; i++) {
      const t = i / F, u = i / L, fi = f * (1 + glisse * u) * (1 + vib * Math.sin(t * 38) * Math.min(1, t * 6));
      phase = (phase + fi / F) % 1;
      const o = forme === 'carre' ? (phase < duty ? 1 : -1) : forme === 'triangle' ? Math.round((1 - 4 * Math.abs(phase - .5)) * 7) / 7 : 2 * phase - 1;
      const env = Math.min(1, i / (F * .004)) * Math.min(1, (L - i) / (F * .012)) * Math.exp(-u * chute * .5);
      son[(d0 + i) % n] += o * v * env;
    }
  }
  function coup(genre, debut, v) {
    const d0 = Math.round(debut * croche * F);
    const [L, c] = genre === 'grosse' ? [.13, 0] : genre === 'caisse' ? [.11, .6] : [.035, 1];
    let bas = 0, phase = 0;
    for (let i = 0; i < L * F; i++) {
      const u = i / (L * F), b = bruit(); bas += (b - bas) * .35;
      phase += (150 - 100 * u) / F;
      const o = genre === 'grosse' ? Math.sin(phase * 2 * Math.PI) : genre === 'caisse' ? bas : b - bas;
      son[(d0 + i) % n] += o * v * (1 - u) ** (1 + c * 2);
    }
  }
  return { son, note, coup };
}

/* Écrit « C5:2 . E5 » : note:durée en croches, le point est un silence d'une croche (.:3 pour trois). Rend la durée totale. */
function ligne(m, forme, texte, debut, v, opts) {
  let t = debut;
  for (const mot of texte.trim().split(/\s+/)) {
    const [n, d = 1] = mot.split(':');
    if (n !== '.') m.note(forme, hz(n), t, +d * .92, v, opts);
    t += +d;
  }
  return t - debut;
}

const BASSE = { Am: ['A1', 'E2'], Dm: ['D2', 'A2'], E: ['E2', 'B2'], F: ['F2', 'C2'], G: ['G2', 'D2'], C: ['C2', 'G2'], Bb: ['Bb1', 'F2'], A: ['A1', 'E2'], Cm: ['C2', 'G2'], Ab: ['Ab1', 'Eb2'], Fm: ['F2', 'C2'], Db: ['Db2', 'Ab2'] };
const ACCORD = { Am: ['A3', 'C4', 'E4'], Dm: ['D4', 'F4', 'A4'], E: ['G#3', 'B3', 'E4'], F: ['A3', 'C4', 'F4'], G: ['G3', 'B3', 'D4'], C: ['C4', 'E4', 'G4'], Bb: ['Bb3', 'D4', 'F4'], A: ['A3', 'C#4', 'E4'], Cm: ['C4', 'Eb4', 'G4'], Ab: ['Ab3', 'C4', 'Eb4'], Fm: ['Ab3', 'C4', 'F4'], Db: ['Ab3', 'Db4', 'F4'] };

Object.assign(BASSE, { Em: ['E2', 'B2'], B: ['B1', 'F#2'], Gm: ['G2', 'D2'], D: ['D2', 'A2'], Eb: ['Eb2', 'Bb2'] });
Object.assign(ACCORD, { Em: ['G3', 'B3', 'E4'], B: ['F#3', 'B3', 'D#4'], Gm: ['G3', 'Bb3', 'D4'], D: ['A3', 'D4', 'F#4'], Eb: ['G3', 'Bb3', 'Eb4'] });

/* Salles, A. « Clair de potager » : une nuit au jardin, en mi mineur, avec des grillons. */
function potager() {
  const m = morceau(104, 16 * 4 * 2);
  const acc = ['Em', 'Em', 'C', 'B', 'Em', 'G', 'Am', 'B', 'C', 'D', 'G', 'Em', 'Am', 'C', 'B', 'B'];
  acc.concat(acc).forEach((a, k) => {
    const t = k * 8, [f, q] = BASSE[a], h = ACCORD[a];
    [[f, 0, 2.6], [q, 3, .9], [f, 4, 1.8], [q, 6, 1.8]].forEach(([n, d, l]) => m.note('triangle', hz(n), t + d, l, .4));
    [0, 1, 2, 1].forEach((i, j) => m.note('carre', hz(h[i]), t + j * 2 + 1, .7, .04, { duty: .125 }));
    m.coup('grosse', t, .34); m.coup('caisse', t + 4, .16); for (let i = 0; i < 8; i++) m.coup('charleston', t + i, i % 2 ? .08 : .04);
    /* les grillons */
    if (k % 2) for (const d of [6.5, 6.75, 7, 7.5, 7.75]) m.note('carre', hz('B6'), t + d, .12, .035, { duty: .5 });
  });
  const A = 'E5:3 G5 B5:4  A5 G5 F#5 G5 E5:4  G5:3 E5 C5:4  D#5:2 F#5:2 B4:4  E5:3 G5 B5:2 E6:2  D6:4 B5:4  C6:2 A5:2 E5:2 A5:2  F#5:6 .:2';
  const B = 'E5 G5 C6:4 B5 A5  F#5 A5 D6:4 C6 A5  B5:3 G5 D5:4  E5:6 .:2  A5:2 C6:2 E6:4  D6 C6 B5 G5 E5:4  F#5 . D#5 . B4 . F#5 .  B5:6 .:2';
  ligne(m, 'carre', A, 0, .13, { duty: .25, vib: .009, chute: 1.4 }); ligne(m, 'carre', B, 64, .12, { duty: .5, vib: .009, chute: 1.4 });
  ligne(m, 'triangle', A, 128, .26, { vib: .009, chute: 1 }); ligne(m, 'carre', B, 192, .12, { duty: .25, vib: .009, chute: 1.4 });
  return m;
}

/* Salles, B. « La ronde des taupes » : sautillant, en sol mineur, qui surgit et replonge. */
function taupes() {
  const m = morceau(132, 16 * 4 * 2);
  const acc = ['Gm', 'Gm', 'Cm', 'D', 'Gm', 'Eb', 'Cm', 'D', 'Eb', 'F', 'Bb', 'Gm', 'Cm', 'Eb', 'D', 'D'];
  acc.concat(acc).forEach((a, k) => {
    const t = k * 8, [f, q] = BASSE[a];
    for (const i of [0, 2, 4, 6]) { m.note('triangle', hz(i % 4 ? q : f), t + i, .6, .45); for (const x of ACCORD[a]) m.note('carre', hz(x), t + i + 1, .35, .035, { duty: .25 }); }
    for (let i = 0; i < 8; i++) { m.coup('charleston', t + i, i % 2 ? .16 : .07); if (i % 4 === 0) m.coup('grosse', t + i, .42); if (i % 4 === 2) m.coup('caisse', t + i, .26); }
  });
  const A = 'G4 . Bb4 . D5:2 C#5 D5  G5:2 . D5 Bb4:4  C5 . Eb5 . G5:2 F#5 G5  A5:2 F#5:2 D5:4  G4 . Bb4 . D5:2 G5:2  Bb5 A5 G5 Eb5 Bb4:4  C5:2 Eb5:2 G5:2 C6:2  A5 . F#5 . D5:4';
  const B = 'G5:3 Bb5 Eb6:4  A5:3 C6 F6:4  F5 Bb5 D6 F6 D6:4  Bb5:2 G5:2 D5:4  Eb5 G5 C6 G5 Eb6:4  Eb6 D6 C6 Bb5 G5:4  F#5 A5 D6 A5 F#5 A5 C6 A5  D6:2 . D5 D5:4';
  ligne(m, 'carre', A, 0, .15, { duty: .25 }); ligne(m, 'carre', B, 64, .14, { duty: .5 });
  ligne(m, 'carre', A, 128, .14, { duty: .125 }); ligne(m, 'carre', B, 192, .14, { duty: .25 });
  return m;
}

/* Boss, A. « L'homme de paille » : une poursuite, en si mineur. */
function paille() {
  const m = morceau(156, 16 * 4 * 2);
  Object.assign(BASSE, { Bm: ['B1', 'F#2'], Fs: ['F#2', 'C#3'] }); Object.assign(ACCORD, { Bm: ['B3', 'D4', 'F#4'], Fs: ['A#3', 'C#4', 'F#4'] });
  const acc = ['Bm', 'Bm', 'G', 'Fs', 'Bm', 'Bm', 'C', 'Fs', 'Em', 'Bm', 'G', 'Fs', 'Em', 'C', 'Fs', 'Fs'];
  acc.concat(acc).forEach((a, k) => {
    const t = k * 8, [f, q] = BASSE[a];
    [f, f, q, f, f, q, f, q].forEach((n, i) => { m.note('triangle', hz(n), t + i, .6, .44); if (i % 2 === 0) m.note('scie', hz(n) * 2, t + i, .4, .04); });
    for (let i = 0; i < 8; i++) { if (i % 2 === 0) m.coup('grosse', t + i, .46); if (i % 4 === 2) m.coup('caisse', t + i, .44); m.coup('charleston', t + i, .11); m.coup('charleston', t + i + .5, .06); }
    for (let i = 0; i < 16; i++) m.note('carre', hz(ACCORD[a][[0, 2, 1, 2][i % 4]]) * (k >= 16 ? 2 : 1), t + i / 2, .3, .028, { duty: .125 });
  });
  const A = 'B4:2 D5 C#5 B4:2 F#5:2  F5 F#5 F5 F#5 B5:4  G5:2 F#5:2 D5:2 B4:2  C#5:2 E5:2 A#4:4  B4:2 D5 C#5 B4:2 B5:2  A#5 B5 A#5 F#5 D5:4  E5:2 G5:2 C6:3 B5  A#5 . A#5 . F#5:4';
  const B = 'E5:3 G5 B5:4  D6:2 C#6:2 B5:2 F#5:2  G5:3 B5 D6:4  C#6 B5 A#5 G5 F#5:4  B5:2 G5:2 E5:2 G5:2  C6:4 G5:4  F#5 G5 A#5 B5 C#6:2 E6:2  C#6 . A#5 . F#5 . C#5 .';
  ligne(m, 'carre', A, 0, .15, { duty: .25, vib: .007, chute: 1.2 }); ligne(m, 'carre', B, 64, .15, { duty: .25, vib: .007, chute: 1.2 });
  ligne(m, 'carre', A, 128, .14, { duty: .125, vib: .007, chute: 1 }); ligne(m, 'carre', B, 192, .14, { duty: .5, vib: .007, chute: 1 });
  return m;
}

/* Boss, B. « Ne te retourne pas » : lent et inquiétant, des pas qui se rapprochent, en do mineur. */
function retourne() {
  const m = morceau(96, 16 * 4 * 2);
  const acc = ['Cm', 'Cm', 'Db', 'Cm', 'Cm', 'Ab', 'G', 'G', 'Fm', 'Cm', 'Db', 'G', 'Ab', 'Fm', 'G', 'G'];
  acc.concat(acc).forEach((a, k) => {
    const t = k * 8, [f] = BASSE[a];
    /* les pas, puis le cœur qui s'affole */
    for (const d of [0, 1, 4, 5].concat(k % 4 === 3 ? [6, 6.5, 7, 7.5] : [])) { m.coup('grosse', t + d, .55); m.note('triangle', hz(f), t + d, .8, .45); }
    m.coup('caisse', t + 6, .2); for (let i = 0; i < 8; i++) m.coup('charleston', t + i, .05);
    for (const x of ACCORD[a]) m.note('carre', hz(x), t, 7.6, .022, { vib: .014, chute: .2 });
    if (k >= 8) for (let i = 0; i < 16; i++) m.note('carre', hz(i % 2 ? 'G5' : 'Ab5'), t + i / 2, .25, .012 + (k % 8) * .002, { duty: .125 });
  });
  const A = 'C5:4 Eb5:2 D5:2  C5:6 .:2  Db5:4 F5:2 Ab5:2  G5:8  C5:4 G5:2 F#5:2  Ab5:4 Eb5:4  D5:2 F5:2 B4:4  G4:6 .:2';
  const B = 'F5:3 Ab5 C6:4  Eb6:4 G5:4  Ab5:3 F5 Db5:4  D5:2 G5:2 B5:4  C6:4 Ab5:4  C6:2 Ab5:2 F5:4  B5:2 D6:2 F6:4  G5 . G5 . G5 . G5 .';
  ligne(m, 'carre', A, 0, .14, { duty: .5, vib: .012, chute: .8 }); ligne(m, 'carre', B, 64, .13, { duty: .25, vib: .012, chute: .8 });
  ligne(m, 'carre', A, 128, .14, { duty: .25, vib: .012, chute: .8 }); ligne(m, 'carre', B, 192, .14, { duty: .125, vib: .012, chute: .8 });
  return m;
}

function wav(son, fichier) {
  let max = 0; for (const x of son) max = Math.max(max, Math.abs(x));
  const b = Buffer.alloc(44 + son.length * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + son.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(F, 24); b.writeUInt32LE(F * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(son.length * 2, 40);
  son.forEach((x, i) => b.writeInt16LE(Math.round(x / max * 29000), 44 + i * 2));
  fs.writeFileSync(fichier, b);
}

for (const [nom, f] of [['niveau4-salles-A-clair-de-potager', potager], ['niveau4-salles-B-la-ronde-des-taupes', taupes], ['niveau4-boss-A-l-homme-de-paille', paille], ['niveau4-boss-B-ne-te-retourne-pas', retourne]]) {
  const { son } = f();
  wav(son, path.join(__dirname, nom + '.wav'));
  console.log(nom, (son.length / F).toFixed(4), 's');
}
