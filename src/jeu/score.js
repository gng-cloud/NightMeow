/* Le score : des points par spectre, multipliés quand on les enchaîne, et le meilleur gardé sur l'appareil. */
NM.score = {
  SPECTRE: 100, BOSS: 5000, COEUR: 500, SOMMEIL: 20,
  /* Une pièce nettoyée sans un coup reçu ; un coup reçu ; chaque seconde sous TEMPS_MAX en cas de victoire */
  SANS_FAUTE: 1500, COUP: 200, TEMPS_MAX: 600, SECONDE: 30,
  /* Secondes pour enchaîner le spectre suivant, et multiplicateur maximum */
  DELAI: 3, MAX: 10,
  /* Plus la nuit est dure, plus les points comptent */
  FACTEURS: [1, 1.5, 2],
  record() { try { return +localStorage.getItem('nightmeow-record') || 0; } catch { return 0; } },
  /* Rend vrai si le score bat le record */
  noter(points) {
    if (points <= this.record()) return false;
    try { localStorage.setItem('nightmeow-record', points); } catch {}
    return true;
  },
  /* La mention : S pour une nuit presque parfaite, C quand le cauchemar a gagné */
  mention: (victoire, coups) => !victoire ? 'C' : coups <= 2 ? 'S' : coups <= 7 ? 'A' : 'B',
  duree: s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`,
  /* Les cinq meilleures parties jouées sur cet appareil */
  classement() { try { return JSON.parse(localStorage.getItem('nightmeow-classement')) ?? []; } catch { return []; } },
  qualifie(points) { const c = this.classement(); return points > 0 && (c.length < 5 || points > c[4].score); },
  inscrire(ligne) {
    const c = [...this.classement(), ligne].sort((a, b) => b.score - a.score).slice(0, 5);
    try { localStorage.setItem('nightmeow-classement', JSON.stringify(c)); } catch {}
    return c;
  },
  ecrire: n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '),
};
