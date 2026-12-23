/* Le score : des points par spectre, multipliés quand on les enchaîne, et le meilleur gardé sur l'appareil. */
NM.score = {
  SPECTRE: 100, BOSS: 5000, COEUR: 500, SOMMEIL: 20,
  /* Secondes pour enchaîner le spectre suivant, et multiplicateur maximum */
  DELAI: 3, MAX: 5,
  /* Plus la nuit est dure, plus les points comptent */
  FACTEURS: [1, 1.5, 2],
  record() { try { return +localStorage.getItem('nightmeow-record') || 0; } catch { return 0; } },
  /* Rend vrai si le score bat le record */
  noter(points) {
    if (points <= this.record()) return false;
    try { localStorage.setItem('nightmeow-record', points); } catch {}
    return true;
  },
  ecrire: n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '),
};
