/* Propositions de musique pour le niveau 6, composées ici note par note : `node propositions/composer-niveau6.js`.
   Aucune n'est utilisée par le jeu tant qu'elle n'est pas choisie. */
const fs = require('fs'), path = require('path');
const F = 32000;

const CHOEUR = [[1, .6], [2, .45], [3, .5], [4, .25], [5, .18], [6, .08]];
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
        /* Un chœur : des harmoniques renforcées autour des deux résonances d'un « A » chanté */
        : forme === 'choeur' ? CHOEUR.reduce((s, [k, a]) => s + a * (Math.sin(P * k) + Math.sin(P * k + t * f * k * .037) + Math.sin(P * k - t * f * k * .029)), 0) / 4.5
        : forme === 'grince' ? (2 * phase - 1) * (Math.sin(t * 190 + 6 * Math.sin(t * 23)) > .1 ? 1 : .15)
        : forme === 'carre' ? (phase < duty ? 1 : -1) : forme === 'triangle' ? Math.round((1 - 4 * Math.abs(phase - .5)) * 7) / 7 : 2 * phase - 1;
      const env = Math.min(1, i / (F * (forme === 'choeur' ? .09 : .004))) * Math.min(1, (L - i) / (F * .012)) * Math.exp(-u * chute * .5);
      son[(d0 + i) % n] += o * v * env;
    }
  }
  function coup(genre, debut, v) {
    const d0 = Math.round(debut * croche * F);
    const [L, c] = genre === 'grosse' ? [.13, 0] : genre === 'caisse' ? [.11, .6] : genre === 'timbale' ? [.55, .1] : genre === 'cymbale' ? [.9, .3] : [.035, 1];
    let bas = 0, phase = 0;
    for (let i = 0; i < L * F; i++) {
      const u = i / (L * F), b = bruit(); bas += (b - bas) * .35;
      phase += (genre === 'timbale' ? 78 - 22 * u : 150 - 100 * u) / F;
      const o = genre === 'grosse' ? Math.sin(phase * 2 * Math.PI) : genre === 'timbale' ? Math.sin(phase * 2 * Math.PI) + bas * .5 * (1 - u) ** 8 : genre === 'caisse' ? bas : b - bas;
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

/* --- la poursuite : quatre paliers, un par zone (jardin, entrée, salon, chambre), de plus en plus pressants --- */
function palier(n, { tempo, acc, air, boite }) {
  const m = morceau(tempo + n * 10, acc.length * 8);
  acc.forEach((a, k) => {
    const t = k * 8, [f, q] = BASSE[a], h = ACCORD[a];
    for (let i = 0; i < 8; i++) { m.note('triangle', hz(i % 4 === 3 ? q : f), t + i, .55, .42); if (n > 0) m.note('scie', hz(f), t + i, .4, .035 + n * .008); }
    for (let i = 0; i < 8; i++) m.coup('charleston', t + i, i % 2 ? .12 : .18);
    for (const d of [0, 4]) m.coup('grosse', t + d, .46); m.coup('caisse', t + 2, .3); m.coup('caisse', t + 6, .34);
    if (n > 0) for (let i = 0; i < 16; i++) m.note('carre', hz(h[[0, 1, 2, 1][i % 4]]) * (n > 2 ? 2 : 1), t + i / 2, .36, .035, { duty: .125 });
    if (n > 1) { for (const d of [1, 3, 5, 7]) m.coup('grosse', t + d, .28); for (const x of h) m.note('choeur', hz(x), t, 7.6, .045, { vib: .008, chute: .3 }); }
    if (n > 2) { m.coup('timbale', t, .6); if (k % 4 === 3) for (let i = 0; i < 16; i++) m.coup('caisse', t + 4 + i / 4, .08 + i * .02); }
  });
  ligne(m, boite ? 'boite' : 'carre', air, 0, boite ? .28 : .14, { duty: .25, vib: .007, chute: boite ? 2.2 : 1 });
  if (n > 2) ligne(m, 'carre', air, 0, .05, { duty: .5, vib: .01, chute: 1 });
  return m.son;
}
const enchainer = morceaux => { const s = new Float32Array(morceaux.reduce((t, x) => t + x.length, 0)); let d = 0; for (const x of morceaux) { s.set(x, d); d += x.length; } return { son: s }; };

/* Poursuite A. « Aux trousses » : une course en ré mineur, le thème en notes piquées. */
const courses = () => [0, 1, 2, 3].map(n => palier(n, {
  tempo: 140, acc: ['Dm', 'Dm', 'Bb', 'A', 'Dm', 'F', 'Gm', 'A'],
  air: 'D5 . D5 F5 A5 . D6 .  C#6:2 A5:2 E5 F5 E5 C#5  F5:2 D5 F5 Bb5:2 A5:2  E5 . A5 . C#6:4  D5 . D5 F5 A5 . D6 .  C6:2 A5:2 F5:2 C6:2  Bb5 A5 G5 Bb5 D6:2 G6:2  A5 . C#6 . E6:4',
}));
const trousses = () => enchainer(courses());
/* Poursuite B. « La boîte lancée à fond » : en mi mineur, une boîte à musique qui court après le Dévoreur. */
const lancee = () => enchainer([0, 1, 2, 3].map(n => palier(n, {
  tempo: 132, boite: true, acc: ['Em', 'C', 'Am', 'B', 'Em', 'C', 'D', 'B'],
  air: 'E6 B5 G5 B5 E6 B5 G6 F#6  E6 C6 G5 C6 E6:2 G6:2  A5 C6 E6 A6 G6 E6 C6 A5  B5 D#6 F#6 B6 F#6:4  G6 F#6 E6 B5 G5 B5 E6 G6  C7 G6 E6 C6 G5:4  F#6 D6 A5 D6 F#6:2 A6:2  B6 . F#6 . D#6 . B5 .',
})));

/* --- le boss : chœurs, gros tambours, et une boîte à musique qui déraille --- */
/* La boîte qui déraille : ses notes se désaccordent, traînent et se bousculent de plus en plus */
function deraille(m, texte, debut, v, force) {
  let t = debut, k = 0;
  for (const mot of texte.trim().split(/\s+/)) {
    const [n, d = 1] = mot.split(':'); k++;
    if (n !== '.') { const faux = 1 + Math.sin(k * 2.3) * .028 * force; m.note('boite', hz(n) * faux, t + Math.sin(k * 1.7) * .18 * force, +d * 1.2, v, { glisse: k % 7 === 0 ? -.09 * force : 0, vib: .012 * force }); }
    t += +d;
  }
}

/* Boss A. « Le requiem du Dévoreur » : large et terrible, en do mineur. La boîte seule d'abord, puis le chœur et les tambours. */
function requiem() {
  const m = morceau(112, 36 * 8);
  const air = 'G5:2 C6:2 Eb6:2 D6:2  C6:2 G5:2 Eb5:4  Ab5:2 C6:2 Eb6:2 Db6:2  B5:2 G5:2 D5:4';
  deraille(m, air, 0, .34, .6);
  m.coup('cymbale', 30, .3); for (let i = 0; i < 16; i++) m.coup('timbale', 28 + i / 4, .2 + i * .04);
  const acc = ['Cm', 'Cm', 'Ab', 'G', 'Cm', 'Fm', 'Db', 'G', 'Cm', 'Ab', 'Fm', 'G', 'Ab', 'Db', 'G', 'G'];
  const chant = 'C4:8 Eb4:8 Eb4:4 C4:4 D4:8 G4:8 F4:4 Ab4:4 Ab4:4 F4:4 G4:4 B4:4 C5:8 C5:4 Eb5:4 C5:4 Ab4:4 B4:8 C5:4 Eb5:4 F5:8 D5:8 G5:8';
  acc.concat(acc).forEach((a, k) => {
    const t = 32 + k * 8, [f] = BASSE[a], h = ACCORD[a];
    m.note('triangle', hz(f), t, 7, .5, { chute: .4 }); m.note('scie', hz(f) * 2, t, 7, .05, { chute: .3 });
    for (const x of h) m.note('choeur', hz(x), t, 7.8, .11, { vib: .009, chute: .2 });
    m.coup('timbale', t, .9); m.coup('timbale', t + 3, .55); m.coup('timbale', t + 3.5, .55); m.coup('timbale', t + 4, .8); m.coup('grosse', t + 4, .6); m.coup('caisse', t + 6, .4);
    if (k % 4 === 0) m.coup('cymbale', t, .32);
    if (k % 4 === 3) for (let i = 0; i < 12; i++) m.coup('timbale', t + 5 + i / 4, .2 + i * .05);
    if (k >= 16) { for (let i = 0; i < 8; i++) m.coup('grosse', t + i, .26); for (let i = 0; i < 16; i++) m.note('carre', hz(h[i % 3]) * 2, t + i / 2, .34, .03, { duty: .125 }); }
  });
  ligne(m, 'choeur', chant, 32, .2, { vib: .012, chute: .2 }); ligne(m, 'choeur', chant, 160, .2, { vib: .012, chute: .2 });
  deraille(m, air + '  ' + air, 160, .24, 1.6);
  return m;
}

/* Boss B. « La boîte folle » : rapide, en mi mineur, la boîte à musique perd la tête au-dessus d'un chœur scandé. */
function folle() {
  const m = morceau(156, 36 * 8);
  const air = 'B5 E6 G6 F#6 E6:2 B5:2  C6 E6 G6 B6 A6:2 G6:2  A5 C6 E6 A6 G6 F#6 E6 C6  B5 D#6 F#6 A6 B6:4';
  deraille(m, air, 0, .34, 1);
  for (let i = 0; i < 16; i++) m.coup('timbale', 28 + i / 4, .2 + i * .05);
  const acc = ['Em', 'Em', 'C', 'B', 'Em', 'Am', 'C', 'B', 'Am', 'Em', 'C', 'B', 'Am', 'C', 'B', 'B'];
  acc.concat(acc).forEach((a, k) => {
    const t = 32 + k * 8, [f] = BASSE[a], h = ACCORD[a];
    for (let i = 0; i < 8; i++) { m.note('triangle', hz(f), t + i, .5, .4); m.note('scie', hz(f) * 2, t + i, .35, .04); }
    for (const d of [0, 1.5, 3, 4, 6]) for (const x of h) m.note('choeur', hz(x), t + d, .9, .11, { chute: .6 });
    for (const d of [0, 3, 4]) m.coup('timbale', t + d, .75); for (const d of [0, 4]) m.coup('grosse', t + d, .55); m.coup('caisse', t + 2, .45); m.coup('caisse', t + 6, .5);
    for (let i = 0; i < 8; i++) m.coup('charleston', t + i, .14);
    if (k % 8 === 0) m.coup('cymbale', t, .35);
    if (k % 4 === 3) m.note('grince', 96, t + 4, 3.6, .13, { glisse: .9, chute: .3 });
  });
  const A = 'B5 E6 G6 F#6 E6:2 B5:2  C6 E6 G6 B6 A6:2 G6:2  A5 C6 E6 A6 G6 F#6 E6 C6  B5 D#6 F#6 A6 B6:4  E6:2 G6:2 B6:2 E6:2  C6 B5 A5 C6 E6:4  G6 E6 C6 G5 C6 E6 G6 C7  B6 . F#6 . D#6 . B5 .';
  deraille(m, A, 32, .3, 1); deraille(m, A, 96, .3, 1.5); deraille(m, A, 160, .3, 2); deraille(m, A, 224, .3, 2.6);
  ligne(m, 'choeur', 'E4:8 G4:8 E4:8 F#4:8 G4:8 A4:8 G4:8 B4:8', 96, .2, { vib: .012, chute: .2 }); ligne(m, 'choeur', 'A4:8 G4:8 C5:8 B4:8 E5:8 E5:8 D#5:8 F#5:8', 160, .22, { vib: .012, chute: .2 });
  return m;
}

/* --- la fin : l'album photo. Joyeux, en majeur. --- */
/* Fin A. « Le matin des matous » : sautillant, en do majeur, comme une promenade au soleil. */
function matin() {
  const m = morceau(132, 32 * 8);
  const acc = ['C', 'G', 'Am', 'F', 'C', 'G', 'F', 'C', 'F', 'G', 'Em', 'Am', 'F', 'G', 'C', 'G'];
  acc.concat(acc).forEach((a, k) => {
    const t = k * 8, [f, q] = BASSE[a], h = ACCORD[a];
    [[f, 0], [q, 2], [f, 4], [q, 6]].forEach(([n, d]) => m.note('triangle', hz(n), t + d, 1.2, .42));
    for (const d of [1, 3, 5, 7]) for (const x of h) m.note('carre', hz(x), t + d, .5, .032, { duty: .25 });
    m.coup('grosse', t, .34); m.coup('grosse', t + 4, .3); m.coup('caisse', t + 2, .2); m.coup('caisse', t + 6, .24);
    for (let i = 0; i < 8; i++) m.coup('charleston', t + i, i % 2 ? .13 : .06);
    if (k >= 16) for (const x of h) m.note('choeur', hz(x), t, 7.6, .045, { vib: .008, chute: .2 });
  });
  const A = 'E5 G5 C6:2 E6:2 D6 C6  D6:2 B5:2 G5:4  C6 E6 A6:2 G6:2 E6:2  F6 E6 D6 C6 A5:4  E5 G5 C6:2 E6:2 G6:2  G6 F6 D6 B5 D6:4  A5 C6 F6 E6 D6:2 A5:2  C6:6 .:2';
  const B = 'A5:2 C6:2 F6:3 E6  D6:2 B5:2 G6:4  B5 G5 B5 E6 G6:2 E6:2  C6:3 A5 E6:4  F6 G6 A6 F6 C6:4  D6 E6 F6 G6 B6:4  G6:2 E6:2 C6:2 G5:2  D6 . D6 E6 F6 D6 B5 G5';
  ligne(m, 'boite', A, 0, .3); ligne(m, 'boite', B, 64, .3); ligne(m, 'carre', A, 128, .12, { duty: .25, vib: .006, chute: 1 }); ligne(m, 'boite', B, 192, .3);
  return m;
}
/* Fin B. « La valse des souvenirs » : une valse tendre et gaie, en fa majeur, à la boîte à musique. */
function valse() {
  const m = morceau(156, 32 * 6);
  const acc = ['F', 'F', 'Bb', 'F', 'Dm', 'Gm', 'C', 'C', 'F', 'A', 'Dm', 'Bb', 'F', 'C', 'F', 'C'];
  acc.concat(acc).forEach((a, k) => {
    const t = k * 6, [f] = BASSE[a], h = ACCORD[a];
    m.note('triangle', hz(f), t, 2.4, .4);
    for (const d of [2, 4]) for (const n of h) m.note('boite', hz(n), t + d, 1.6, .07);
    m.coup('grosse', t, .24); m.coup('charleston', t + 2, .1); m.coup('charleston', t + 4, .1);
    if (k >= 16) for (const n of h) m.note('choeur', hz(n), t, 5.7, .05, { vib: .009, chute: .2 });
  });
  const A = 'C6:2 A5:2 F5:2  C6:4 F6:2  F6:2 D6:2 Bb5:2  C6:6  D6:2 F6:2 A6:2  G6:4 D6:2  E6:2 G6:2 E6:2  C6:4 .:2';
  const B = 'A6:2 F6:2 C6:2  E6:4 C#6:2  D6:2 F6:2 A6:2  Bb6:4 F6:2  A6:2 G6:2 F6:2  G6:2 E6:2 C6:2  F6:6  .:2 C6:2 E6:2';
  ligne(m, 'boite', A, 0, .32); ligne(m, 'boite', B, 48, .32); ligne(m, 'boite', A, 96, .32); ligne(m, 'boite', B, 144, .3);
  ligne(m, 'carre', 'A4:12 Bb4:6 C5:6 A4:6 Bb4:6 G4:12 A4:12 A4:6 Bb4:6 C5:6 Bb4:6 A4:6 G4:6', 96, .07, { duty: .5, vib: .01, chute: .4 });
  return m;
}

const crete = son => { let max = 0; for (const x of son) max = Math.max(max, Math.abs(x)); return max; };
function wav(son, fichier, max = crete(son)) {
  const b = Buffer.alloc(44 + son.length * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + son.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(F, 24); b.writeUInt32LE(F * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(son.length * 2, 40);
  son.forEach((x, i) => b.writeInt16LE(Math.round(x / max * 29000), 44 + i * 2));
  fs.writeFileSync(fichier, b);
}

for (const [nom, f] of [['niveau6-poursuite-A-aux-trousses', trousses], ['niveau6-poursuite-B-la-boite-lancee', lancee], ['niveau6-boss-A-le-requiem', requiem], ['niveau6-boss-B-la-boite-folle', folle], ['niveau6-fin-A-le-matin-des-matous', matin], ['niveau6-fin-B-la-valse-des-souvenirs', valse]]) {
  const { son } = f();
  wav(son, path.join(__dirname, nom + '.wav'));
  console.log(nom, son.length, (son.length / F).toFixed(4), 's');
}

/* La poursuite choisie (A) : chaque palier en boucle à part, pour sa zone, avec le même réglage de volume entre eux.
   Le boss (A) et la fin (B) sont repris tels quels dans sons/. */
const choisie = courses(), sommet = Math.max(...choisie.map(crete));
choisie.forEach((son, i) => {
  wav(son, path.join(__dirname, `stage6-poursuite-${i + 1}.wav`), sommet);
  console.log(`stage6-poursuite-${i + 1}`, son.length);
});
