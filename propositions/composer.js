/* Trois propositions de musique pour le niveau 2, composées ici note par note : `node propositions/composer.js`.
   Aucune n'est utilisée par le jeu tant que l'une d'elles n'est pas choisie. */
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

/* 1. « La fraise » : nerveux et rapide, en mi mineur, avec des trilles qui vrillent comme une roulette. */
function fraise() {
  const m = morceau(152, 16 * 4);
  const acc = ['E', 'E', 'C', 'B', 'E', 'E', 'A', 'B', 'G', 'D', 'C', 'B', 'A', 'C', 'B', 'B'];
  const basse = { E: ['E2', 'B2', 'E3'], C: ['C2', 'G2', 'C3'], B: ['B1', 'F#2', 'B2'], A: ['A1', 'E2', 'A2'], G: ['G1', 'D2', 'G2'], D: ['D2', 'A2', 'D3'] };
  const arpege = { E: ['E4', 'G4', 'B4'], C: ['C4', 'E4', 'G4'], B: ['B3', 'D#4', 'F#4'], A: ['A3', 'C4', 'E4'], G: ['G3', 'B3', 'D4'], D: ['D4', 'F#4', 'A4'] };
  acc.forEach((a, k) => {
    const t = k * 8, [f, q, o] = basse[a];
    [f, f, o, f, q, f, o, q].forEach((x, i) => m.note('triangle', hz(x), t + i, .8, .34));
    for (let i = 0; i < 16; i++) m.note('carre', hz(arpege[a][i % 3]), t + i / 2, .42, .055, { duty: .125 });
    for (let i = 0; i < 8; i++) { m.coup('charleston', t + i, i % 2 ? .12 : .2); if (i % 4 === 0) m.coup('grosse', t + i, .5); if (i % 4 === 2) m.coup('caisse', t + i, .42); }
    if (k % 8 === 7) for (let i = 0; i < 4; i++) m.coup('caisse', t + 6 + i / 2, .2 + i * .08);
  });
  const theme = 'E5 . E5 F5 E5 . B4:2  G5 F#5 G5 A5 B5:2 G5:2  C6 . B5 . G5 . E5:2  F#5 G5 F#5 D#5 B4:4';
  const theme2 = 'E5 . E5 F5 E5 . B4:2  G5 F#5 G5 A5 B5:2 D6:2  C6 B5 A5 G5 A5:2 E5:2  F#5:2 G5 A5 B5:4';
  const pont = 'D5:2 G5:2 B5:3 A5  A5:2 F#5:2 D5:4  E5:2 G5:2 C6:3 B5  B5 A5 G5 F#5 D#5:4';
  ligne(m, 'carre', theme, 0, .15, { duty: .25, vib: .006, chute: 1.2 });
  ligne(m, 'carre', theme2, 32, .15, { duty: .25, vib: .006, chute: 1.2 });
  ligne(m, 'carre', pont, 64, .15, { duty: .5, vib: .006, chute: 1 });
  /* La roulette : la même note et sa voisine, très vite, qui monte */
  [['E5', 'F5'], ['G5', 'G#5'], ['B5', 'C6']].forEach(([a, b], j) => { for (let i = 0; i < 32; i++) m.note('carre', hz(i % 2 ? b : a) * (1 + i * .0012), 96 + j * 8 + i / 4, .24, .1, { duty: .125, chute: .2 }); });
  ligne(m, 'carre', 'B5 . A5 . F#5 . D#5 .', 120, .16, { duty: .25 });
  return m;
}

/* 2. « La salle d'attente » : une valse sur la pointe des pieds, moqueuse et un peu inquiétante, en ré mineur. */
function valse() {
  const m = morceau(168, 32 * 3);
  const acc = ['Dm', 'Dm', 'Gm', 'Dm', 'A', 'A', 'Dm', 'A', 'Dm', 'Dm', 'Gm', 'Gm', 'Dm', 'A', 'Dm', 'Dm', 'F', 'F', 'C', 'C', 'Bb', 'Bb', 'A', 'A', 'Gm', 'Gm', 'Dm', 'Dm', 'E', 'E', 'A', 'A'];
  const basse = { Dm: 'D2', Gm: 'G2', A: 'A1', F: 'F2', C: 'C2', Bb: 'Bb1', E: 'E2' };
  const haut = { Dm: ['F4', 'A4'], Gm: ['G4', 'Bb4'], A: ['C#4', 'G4'], F: ['F4', 'A4'], C: ['E4', 'G4'], Bb: ['D4', 'F4'], E: ['G#4', 'B4'] };
  acc.forEach((a, k) => {
    const t = k * 6;
    m.note('triangle', hz(basse[a]), t, 1.6, .42);
    for (const d of [2, 4]) { for (const x of haut[a]) m.note('carre', hz(x), t + d, .7, .055, { duty: .25 }); m.coup('charleston', t + d, .2); }
    m.coup('grosse', t, .4);
  });
  const A = 'D5:2 E5 F5:2 E5  D5:2 A4:4  Bb4:2 C5 D5:2 G5  F5:2 D5:4  E5:2 F5 G5:2 F5  E5:2 C#5:2 A4:2  D5:2 F5:2 A5:2  A5:2 G#5 A5:3';
  const B = 'D5:2 E5 F5:2 E5  D5:2 A4:4  G5:2 A5 Bb5:2 A5  G5:2 D5:4  A5:2 F5:2 D5:2  C#5:2 E5:2 G5:2  F5:2 E5:2 D5:2  D5:2 .:4';
  const C = 'A5:3 G5 F5:2  C5:2 F5:2 A5:2  G5:3 F5 E5:2  C5:6  F5:3 E5 D5:2  Bb4:2 D5:2 F5:2  E5:3 D5 C#5:2  A4:4 .:2';
  const D = 'Bb5:2 A5:2 G5:2  D5:2 G5:2 Bb5:2  A5:2 F5:2 D5:2  A4:4 .:2  G#5:2 B5:2 G#5:2  E5:2 G#5:2 B5:2  A5 . A5 . A5 .  C#6:2 A5:2 E5:2';
  [A, B, C, D].forEach((p, i) => { ligne(m, 'carre', p, i * 48, .14, { duty: i < 2 ? .25 : .5, vib: .009, chute: 1.6 }); if (i > 1) ligne(m, 'carre', p, i * 48 + .6, .035, { duty: .125 }); });
  /* Des gouttes qui tombent dans le silence de la salle d'attente */
  for (let k = 3; k < 32; k += 4) m.note('triangle', hz('D6'), k * 6 + 5, .6, .16, { glisse: .5 });
  return m;
}

/* 3. « Le tango des quenottes » : un grand méchant d'opérette, en sol mineur, qui roule des mécaniques. */
function tango() {
  const m = morceau(124, 24 * 4);
  const acc = ['Gm', 'Gm', 'D', 'Gm', 'Cm', 'Gm', 'D', 'Gm', 'Gm', 'Gm', 'D', 'Gm', 'Cm', 'Gm', 'D', 'Gm', 'Bb', 'F', 'Cm', 'D', 'Eb', 'Cm', 'D', 'D'];
  const basse = { Gm: ['G2', 'D2'], D: ['D2', 'A1'], Cm: ['C2', 'G1'], Bb: ['Bb1', 'F2'], F: ['F2', 'C2'], Eb: ['Eb2', 'Bb1'] };
  const haut = { Gm: ['Bb3', 'D4', 'G4'], D: ['A3', 'C4', 'F#4'], Cm: ['C4', 'Eb4', 'G4'], Bb: ['Bb3', 'D4', 'F4'], F: ['A3', 'C4', 'F4'], Eb: ['Bb3', 'Eb4', 'G4'] };
  acc.forEach((a, k) => {
    const t = k * 8, [f, q] = basse[a];
    /* Le rythme de habanera : long, court, deux égales */
    for (const d of [0, 4]) { m.note('triangle', hz(d ? q : f), t + d, 1.4, .44); m.note('triangle', hz(d ? q : f), t + d + 1.5, .45, .36); m.note('triangle', hz(f) * 2, t + d + 2, .9, .34); m.note('triangle', hz(q) * 2, t + d + 3, .9, .3); }
    for (const d of [2, 3, 6, 7]) for (const x of haut[a]) m.note('carre', hz(x), t + d, .5, .04, { duty: .5 });
    for (const d of [0, 1.5, 2, 3, 4, 5.5, 6, 7]) m.coup(d % 4 === 0 ? 'grosse' : 'charleston', t + d, d % 4 === 0 ? .42 : .2);
    if (k % 2) for (let i = 0; i < 3; i++) m.coup('caisse', t + 7 + i / 3, .28 + i * .06);
  });
  const A = 'G4:3 Bb4 D5:2 G5:2  F#5 G5 F#5 Eb5 D5:4  C5:3 D5 Eb5:2 A4:2  Bb4 C5 Bb4 A4 G4:4';
  const B = 'C5:3 Eb5 G5:2 C6:2  Bb5 A5 G5 F#5 G5:4  A5:2 F#5:2 D5:2 C5:2  Bb4:2 A4:2 G4:2 .:2';
  const C = 'D5:3 F5 Bb5:4  C5:3 F5 A5:4  Eb5:2 D5 C5 G5:4  F#5 . F#5 . F#5:4  G5:3 Bb5 Eb6:4  D6 C6 Bb5 A5 G5:4  A5 Bb5 A5 G5 F#5:4  D5 Eb5 F#5 G5 A5:2 .:2';
  ligne(m, 'carre', A, 0, .15, { duty: .25, vib: .008 }); ligne(m, 'carre', B, 32, .15, { duty: .25, vib: .008 });
  ligne(m, 'carre', A, 64, .15, { duty: .125, vib: .008 }); ligne(m, 'carre', B, 96, .15, { duty: .125, vib: .008 });
  ligne(m, 'carre', C, 128, .14, { duty: .5, vib: .01, chute: 1.2 });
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

for (const [nom, f] of [['1-la-fraise', fraise], ['2-la-salle-d-attente', valse], ['3-le-tango-des-quenottes', tango]]) {
  const { son } = f();
  wav(son, path.join(__dirname, nom + '.wav'));
  console.log(nom, (son.length / F).toFixed(4), 's');
}
