/* Propositions de musique pour le niveau 3, composées ici note par note : `node propositions/composer.js`.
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

/* Salles, A. « Sur la pointe des marches » : on descend à tâtons, en la mineur, avec une goutte d'eau qui tombe. */
function marches() {
  const m = morceau(112, 16 * 4 * 2);
  const acc = ['Am', 'Am', 'F', 'E', 'Am', 'Am', 'Dm', 'E', 'F', 'G', 'C', 'Am', 'Dm', 'F', 'E', 'E'];
  acc.concat(acc).forEach((a, k) => {
    const t = k * 8, [f, q] = BASSE[a];
    [[f, 0], [q, 2], [f, 4], [q, 6]].forEach(([n, d]) => m.note('triangle', hz(n), t + d, .9, .42));
    for (const d of [1, 3, 5, 7]) for (const x of ACCORD[a]) m.note('carre', hz(x), t + d, .45, .035, { duty: .25 });
    m.coup('grosse', t, .42); m.coup('grosse', t + 4, .3); m.coup('caisse', t + 6, .22); for (let i = 0; i < 8; i++) m.coup('charleston', t + i, i % 2 ? .1 : .15);
    if (k % 2) m.note('triangle', hz(k % 4 === 1 ? 'E6' : 'C6'), t + 7.5, .5, .2, { glisse: -.4 });
  });
  const A = 'A4 . C5 . E5:2 D#5:2  E5 . C5 . A4:4  F5:2 E5 F5 A5:2 F5:2  E5:2 G#4:2 B4:4  A4 . C5 . E5:2 A5:2  G5 A5 G5 E5 C5:4  D5:2 F5:2 A5:3 G5  G#5 . E5 . B4:4';
  const B = 'C6:3 A5 F5:4  B5:3 G5 D5:4  G5:2 E5:2 C5:2 E5:2  A5:6 .:2  F5:2 E5 D5 A5:4  C6:2 A5:2 F5:4  E5 . G#5 . B5 . D6 .  C6:2 B5:2 G#5:4';
  ligne(m, 'carre', A, 0, .15, { duty: .25, vib: .007 }); ligne(m, 'carre', B, 64, .14, { duty: .5, vib: .007 });
  ligne(m, 'carre', A, 128, .14, { duty: .125, vib: .007 }); ligne(m, 'carre', B, 192, .14, { duty: .25, vib: .007 });
  return m;
}

/* Salles, B. « Toiles et courants d'air » : plus vif, des arpèges qui tricotent comme des pattes d'araignée, en ré mineur. */
function toiles() {
  const m = morceau(140, 16 * 4 * 2);
  const acc = ['Dm', 'Dm', 'Bb', 'A', 'Dm', 'F', 'C', 'A', 'Bb', 'C', 'F', 'Dm', 'Bb', 'C', 'A', 'A'];
  acc.concat(acc).forEach((a, k) => {
    const t = k * 8, [f, q] = BASSE[a], h = ACCORD[a];
    [f, f, q, f, f, q, f, q].forEach((x, i) => m.note('triangle', hz(x), t + i, .7, .34));
    for (let i = 0; i < 16; i++) m.note('carre', hz(h[[0, 1, 2, 1][i % 4]]) * (k >= 16 ? 2 : 1), t + i / 2, .38, .05, { duty: .125 });
    for (let i = 0; i < 8; i++) { m.coup('charleston', t + i, i % 2 ? .1 : .18); if (i % 4 === 0) m.coup('grosse', t + i, .46); if (i % 4 === 2) m.coup('caisse', t + i, .34); }
  });
  const A = 'D5:3 F5 A5:2 G#5:2  A5:4 D5:4  Bb5:2 A5:2 F5:2 D5:2  E5:6 C#5:2  D5:3 F5 A5:2 D6:2  C6:4 A5:4  G5:2 E5:2 C5:2 E5:2  A5:4 C#5:4';
  const B = 'F5 G5 F5 D5 Bb4:4  G5 A5 G5 E5 C5:4  A5:3 C6 F5:4  D5:6 .:2  Bb5:2 A5:2 G5:2 F5:2  E5:2 G5:2 C6:4  C#6 . A5 . E5 . C#5 .  A4:4 .:4';
  ligne(m, 'carre', A, 0, .15, { duty: .25, vib: .008 }); ligne(m, 'carre', B, 64, .15, { duty: .25, vib: .008 });
  ligne(m, 'carre', A, 128, .14, { duty: .5, vib: .008 }); ligne(m, 'carre', B, 192, .14, { duty: .5, vib: .008 });
  return m;
}

/* Boss, A. « Pleine pression » : une machine qui s'emballe, en do mineur, avec des jets de vapeur. */
function pression() {
  const m = morceau(164, 16 * 4 * 2);
  const acc = ['Cm', 'Cm', 'Ab', 'G', 'Cm', 'Cm', 'Db', 'G', 'Fm', 'Cm', 'Ab', 'G', 'Fm', 'Db', 'G', 'G'];
  acc.concat(acc).forEach((a, k) => {
    const t = k * 8, [f, q] = BASSE[a];
    for (let i = 0; i < 8; i++) { m.note('triangle', hz(i % 4 === 3 ? q : f), t + i, .55, .42); m.note('scie', hz(f), t + i, .4, .05); }
    for (let i = 0; i < 8; i++) { m.coup(i % 2 ? 'charleston' : 'grosse', t + i, i % 2 ? .2 : .46); if (i % 4 === 2) m.coup('caisse', t + i, .46); }
    for (const d of [1.5, 3.5, 5.5]) for (const x of ACCORD[a]) m.note('carre', hz(x), t + d, .35, .04);
    if (k % 4 === 3) for (let i = 0; i < 24; i++) m.coup('charleston', t + 5 + i / 8, .05 + i * .012);
  });
  const A = 'C5:2 . C5 Eb5:2 F#5:2  G5:4 Eb5 D5 C5:2  Ab5:2 G5:2 Eb5:2 C5:2  D5:2 F5:2 B4:4  C5:2 . C5 G5:2 C6:2  B5 C6 B5 G5 Eb5:4  F5:2 Ab5:2 Db6:3 C6  B5 . B5 . B5:4';
  const B = 'F5:3 Ab5 C6:4  Eb6:2 D6:2 C6:2 G5:2  Ab5:3 C6 Eb6:4  D6 C6 B5 Ab5 G5:4  C6:2 Ab5:2 F5:2 Ab5:2  Db6:4 Ab5:4  G5 Ab5 B5 C6 D6:2 F6:2  D6 . B5 . G5 . D5 .';
  ligne(m, 'carre', A, 0, .15, { duty: .25, vib: .006, chute: 1.2 }); ligne(m, 'carre', B, 64, .15, { duty: .25, vib: .006, chute: 1.2 });
  ligne(m, 'carre', A, 128, .14, { duty: .125, vib: .006, chute: 1 }); ligne(m, 'carre', B, 192, .14, { duty: .5, vib: .006, chute: 1 });
  return m;
}

/* Boss, B. « Le vieux foyer » : lent et lourd, un géant de fonte qui se réveille, en la mineur. */
function foyer() {
  const m = morceau(120, 16 * 4 * 2);
  const acc = ['Am', 'Am', 'Bb', 'Am', 'Am', 'F', 'E', 'E', 'Dm', 'Am', 'Bb', 'E', 'F', 'Dm', 'E', 'E'];
  acc.concat(acc).forEach((a, k) => {
    const t = k * 8, [f] = BASSE[a];
    [0, 1.5, 3, 4, 5.5, 7].forEach(d => { m.note('triangle', hz(f), t + d, d % 4 === 3 ? .8 : 1.2, .48); m.note('scie', hz(f) * 2, t + d, .5, .045); });
    for (const d of [0, 3, 4]) m.coup('grosse', t + d, .55); for (const d of [2, 6]) m.coup('caisse', t + d, .5);
    for (let i = 0; i < 8; i++) m.coup('charleston', t + i, .09);
    for (const x of ACCORD[a]) m.note('carre', hz(x), t, 7, .022, { duty: .5, vib: .012, chute: .3 });
    if (k >= 16) for (let i = 0; i < 16; i++) m.note('carre', hz(ACCORD[a][i % 3]) * 2, t + i / 2, .35, .03, { duty: .125 });
  });
  const A = 'A4:3 C5 E5:4  D#5 E5 D#5 C5 A4:4  Bb4:3 D5 F5:4  E5:6 .:2  A4:3 C5 E5:2 A5:2  C6:4 A5:2 F5:2  G#5:3 B5 E5:4  B4 . E5 . G#5 . B5 .';
  const B = 'D6:4 A5:2 F5:2  C6:4 A5:2 E5:2  D6:2 Bb5:2 F5:2 D5:2  E5:4 G#5:4  F5:2 A5:2 C6:3 A5  D6:2 F6:2 D6:2 A5:2  B5:3 G#5 E5:4  G#5 B5 D6 F6 E6:4';
  ligne(m, 'carre', A, 0, .15, { duty: .5, vib: .01, chute: 1 }); ligne(m, 'carre', B, 64, .14, { duty: .25, vib: .01, chute: 1 });
  ligne(m, 'carre', A, 128, .15, { duty: .25, vib: .01, chute: 1 }); ligne(m, 'carre', B, 192, .14, { duty: .25, vib: .01, chute: 1 });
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

for (const [nom, f] of [['salles-A-sur-la-pointe-des-marches', marches], ['salles-B-toiles-et-courants-d-air', toiles], ['boss-A-pleine-pression', pression], ['boss-B-le-vieux-foyer', foyer]]) {
  const { son } = f();
  wav(son, path.join(__dirname, nom + '.wav'));
  console.log(nom, (son.length / F).toFixed(4), 's');
}
