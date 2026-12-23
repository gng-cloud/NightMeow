/* Propositions de musique pour le niveau 5, composées ici note par note : `node propositions/composer-niveau5.js`.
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
      const P = 2 * Math.PI * phase;
      const o = forme === 'boite' ? (Math.sin(P) + .35 * Math.sin(3 * P) * Math.exp(-u * 5) + .18 * Math.sin(6 * P) * Math.exp(-u * 9)) * Math.exp(-u * 3)
        : forme === 'grince' ? (2 * phase - 1) * (Math.sin(t * 190 + 6 * Math.sin(t * 23)) > .1 ? 1 : .15)
        : forme === 'carre' ? (phase < duty ? 1 : -1) : forme === 'triangle' ? Math.round((1 - 4 * Math.abs(phase - .5)) * 7) / 7 : 2 * phase - 1;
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

Object.assign(BASSE, { Bm: ['B1', 'F#2'], Fs: ['F#2', 'C#3'] });
Object.assign(ACCORD, { Bm: ['B3', 'D4', 'F#4'], Fs: ['A#3', 'C#4', 'F#4'] });

/* Salles, A. « La boîte à musique » : une valse lente en la mineur, comme un vieux jouet qu'on a remonté. */
function boite() {
  const m = morceau(108, 3 * 32);
  const acc = ['Am', 'Am', 'Dm', 'Am', 'F', 'Dm', 'E', 'E', 'Am', 'C', 'F', 'Dm', 'Am', 'E', 'Am', 'E'];
  acc.concat(acc).forEach((a, k) => {
    const t = k * 6, [f] = BASSE[a], h = ACCORD[a];
    m.note('triangle', hz(f), t, 2.4, .36);
    for (const d of [2, 4]) for (const n of h) m.note('boite', hz(n), t + d, 1.6, .06);
    /* le remontoir */
    for (let i = 0; i < 6; i++) m.coup('charleston', t + i, i % 2 ? .02 : .04);
  });
  const A = 'E6:2 C6:2 A5:2  B5:2 C6:2 E6:2  F6:3 E6 D6:2  C6:4 A5:2  A5:2 C6:2 F6:2  F6:2 E6:2 D6:2  E6:2 B5:2 G#5:2  E5:4 .:2';
  const B = 'A5:2 E6:2 A6:2  G6:3 E6 C6:2  A6:2 F6:2 C6:2  D6:4 F6:2  E6 D6 C6 B5 A5:2  G#5:2 B5:2 E6:2  A5:6  .:2 G#5:2 B5:2';
  ligne(m, 'boite', A, 0, .3); ligne(m, 'boite', B, 48, .3);
  ligne(m, 'boite', A, 96, .3); ligne(m, 'boite', B, 144, .28);
  /* au second tour, un souffle grave qui rôde dessous */
  ligne(m, 'triangle', 'C4:12 B3:12 A3:12 G#3:12 C4:12 D4:12 C4:12 B3:12', 96, .1, { vib: .02, chute: .3 });
  return m;
}

/* Salles, B. « Sur la pointe des pattes » : à petits pas, en ré mineur, avec des craquements de plancher. */
function pattes() {
  const m = morceau(100, 16 * 4 * 2);
  const acc = ['Dm', 'Dm', 'Gm', 'A', 'Dm', 'Bb', 'Gm', 'A', 'Bb', 'C', 'F', 'Dm', 'Gm', 'Bb', 'A', 'A'];
  acc.concat(acc).forEach((a, k) => {
    const t = k * 8, [f, q] = BASSE[a], h = ACCORD[a];
    [[f, 0], [q, 2], [f, 4], [q, 6]].forEach(([n, d]) => m.note('triangle', hz(n), t + d, .5, .42));
    [1, 3, 5, 7].forEach((d, j) => m.note('carre', hz(h[[0, 2, 1, 2][j]]), t + d, .35, .045, { duty: .125 }));
    for (let i = 1; i < 8; i += 2) m.coup('charleston', t + i, .09);
    if (k % 4 === 3) m.note('grince', 78, t + 5, 2.6, .12, { glisse: .7, chute: .4 });
  });
  const A = 'D5 . F5 . A5:2 . .  A5 G#5 A5 . F5:2 D5:2  G5 . Bb5 . D6:2 . .  C#6:2 A5:2 E5:4  D5 . F5 . A5:2 D6:2  Bb5:2 F5:2 D5:4  G5 A5 Bb5 D6 G6:2 Bb5:2  A5:2 . C#5 E5:4';
  const B = 'F6:3 D6 Bb5:4  E6:3 C6 G5:4  A5 C6 F6 A6 F6:4  F6 E6 D6 A5 F5:4  G5:2 Bb5:2 D6:2 G6:2  F6 D6 Bb5 F5 D6:4  C#6 . A5 . E5 . C#5 .  A5:6 .:2';
  ligne(m, 'boite', A, 0, .3); ligne(m, 'boite', B, 64, .3);
  ligne(m, 'carre', A, 128, .1, { duty: .25 }); ligne(m, 'boite', B, 192, .3);
  return m;
}

/* Boss, A. « Le vieux coffre » : lourd, des coups de bois et des charnières qui grincent, en mi mineur. */
function coffre() {
  const m = morceau(100, 16 * 4 * 2);
  const acc = ['Em', 'Em', 'C', 'B', 'Em', 'Em', 'Am', 'B', 'C', 'Am', 'Em', 'B', 'Am', 'C', 'B', 'B'];
  acc.concat(acc).forEach((a, k) => {
    const t = k * 8, [f] = BASSE[a];
    for (const [d, l, v] of [[0, 1.4, .6], [3, .6, .4], [4, 1.4, .55], [7, .6, .35]]) { m.note('triangle', hz(f), t + d, l, v); m.note('scie', hz(f) * 2, t + d, l * .7, .06); m.coup('grosse', t + d, v); }
    m.coup('caisse', t + 2, .4); m.coup('caisse', t + 6, .45); for (let i = 0; i < 8; i++) m.coup('charleston', t + i, .06);
    for (const n of ACCORD[a]) m.note('carre', hz(n), t + 2, 1, .03, { duty: .25 });
    if (k % 2) m.note('grince', k % 4 === 3 ? 130 : 92, t + 4.5, 3.2, .13, { glisse: k % 4 === 3 ? -.45 : .8, chute: .4 });
    if (k >= 16) for (let i = 0; i < 8; i++) m.note('boite', hz(ACCORD[a][i % 3]) * 4, t + i, .9, .05);
  });
  const A = 'E4:3 G4 B4:4  A#4:2 B4:2 G4 E4:3  C4:3 E4 G4:2 C5:2  B4:6 F#4:2  E4:3 G4 B4:2 E5:2  D#5:2 E5:2 B4:4  A4:2 C5:2 E5:2 A5:2  F#5:4 D#5:4';
  const B = 'G5:3 E5 C5:4  C5:2 E5:2 A5:4  B5:3 G5 E5:4  D#5:2 F#5:2 B5:4  C6:4 A5:2 E5:2  G5:4 E5:2 C5:2  B4 . D#5 . F#5 . A5 .  B5:6 .:2';
  ligne(m, 'carre', A, 0, .14, { duty: .5, vib: .01, chute: 1 }); ligne(m, 'carre', B, 64, .13, { duty: .25, vib: .01, chute: 1 });
  ligne(m, 'carre', A, 128, .13, { duty: .25, vib: .01, chute: 1 }); ligne(m, 'carre', B, 192, .14, { duty: .125, vib: .01, chute: 1 });
  return m;
}

/* Boss, B. « La révolte des jouets » : rapide et mécanique, la boîte à musique devenue folle, en do mineur. */
function revolte() {
  const m = morceau(148, 16 * 4 * 2);
  const acc = ['Cm', 'Cm', 'Ab', 'G', 'Cm', 'Cm', 'Db', 'G', 'Fm', 'Cm', 'Ab', 'G', 'Fm', 'Db', 'G', 'G'];
  acc.concat(acc).forEach((a, k) => {
    const t = k * 8, [f, q] = BASSE[a];
    for (let i = 0; i < 8; i++) { m.note('triangle', hz(i % 4 === 2 ? q : f), t + i, .55, .42); m.coup('charleston', t + i, i % 2 ? .12 : .06); }
    for (const d of [0, 3, 4]) m.coup('grosse', t + d, .48); m.coup('caisse', t + 2, .34); m.coup('caisse', t + 6, .38);
    for (let i = 0; i < 16; i++) m.note('boite', hz(ACCORD[a][[0, 1, 2, 1][i % 4]]) * 2, t + i / 2, .8, .07);
    if (k % 4 === 3) m.note('grince', 110, t + 4, 3.5, .14, { glisse: .9, chute: .3 });
  });
  const A = 'C5 . C5 Eb5 G5:2 F#5 G5  Ab5 G5 Eb5 C5 G4:4  Ab4 C5 Eb5 Ab5 C6:2 Ab5:2  B4 D5 G5 B5 D6:4  C6 . G5 . Eb5 . C5 .  Eb6 D6 C6 B5 C6:4  Db6:3 Ab5 F5:4  G5 Ab5 G5 F#5 G5:4';
  const B = 'F5:2 Ab5:2 C6:2 F6:2  Eb6:3 C6 G5:4  Ab5 Bb5 C6 Eb6 Ab6:4  G6 F6 D6 B5 G5:4  Ab6:2 F6:2 C6:2 Ab5:2  F6:2 Db6:2 Ab5:4  G5 B5 D6 F6 Ab6 F6 D6 B5  G6:6 .:2';
  ligne(m, 'carre', A, 0, .14, { duty: .25 }); ligne(m, 'carre', B, 64, .13, { duty: .5 });
  ligne(m, 'carre', A, 128, .13, { duty: .125 }); ligne(m, 'carre', B, 192, .13, { duty: .25 });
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

for (const [nom, f] of [['niveau5-salles-A-la-boite-a-musique', boite], ['niveau5-salles-B-sur-la-pointe-des-pattes', pattes], ['niveau5-boss-A-le-vieux-coffre', coffre], ['niveau5-boss-B-la-revolte-des-jouets', revolte]]) {
  const { son } = f();
  wav(son, path.join(__dirname, nom + '.wav'));
  console.log(nom, son.length, (son.length / F).toFixed(4), 's');
}
