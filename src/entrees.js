/* Manette Xbox, clavier et boutons tactiles, réunis en une seule lecture par image. */
(() => {
  const TOUCHES = {
    ArrowLeft: 'gauche', KeyA: 'gauche', ArrowRight: 'droite', KeyD: 'droite',
    ArrowUp: 'haut', KeyW: 'haut', ArrowDown: 'bas', KeyS: 'bas',
    Space: 'attaque', KeyJ: 'attaque', ShiftLeft: 'special', ShiftRight: 'special', KeyK: 'special', KeyE: 'esquive', KeyL: 'esquive', KeyR: 'ultime', KeyU: 'ultime', KeyF: 'pouvoir', KeyI: 'pouvoir', KeyG: 'pouvoir2', KeyO: 'pouvoir2',
    Enter: 'valider', Escape: 'pause', KeyP: 'pause', KeyM: 'son',
  };
  /* Boutons de la manette standard : 0 = A, 1 = B, 2 = X, 3 = Y, 8 = Affichage, 9 = Menu */
  const MANETTE = { 0: 'attaque', 1: 'esquive', 2: 'special', 3: 'ultime', 4: 'pouvoir', 5: 'pouvoir2', 8: 'son', 9: 'pause' };
  const tenues = new Set(), appuis = new Set();
  let avant = {};

  /* event.code suit la place des touches : ZQSD sur AZERTY, WASD sur QWERTY. */
  addEventListener('keydown', e => {
    const a = TOUCHES[e.code];
    if (!a) return;
    e.preventDefault();
    if (!e.repeat) { tenues.add(a); appuis.add(a); }
  });
  addEventListener('keyup', e => tenues.delete(TOUCHES[e.code]));
  addEventListener('blur', () => tenues.clear());

  /* Certaines pages intégrées interdisent la manette : le jeu continue alors au clavier. */
  const manettes = () => { try { return navigator.getGamepads?.() ?? []; } catch { return []; } };

  NM.entrees = {
    stick: { x: 0, y: 0 },
    presser(action) { appuis.add(action); },
    vider() { appuis.clear(); },
    lire() {
      let x = this.stick.x + tenues.has('droite') - tenues.has('gauche');
      let y = this.stick.y + tenues.has('bas') - tenues.has('haut');
      const maintenant = {};
      for (const m of manettes()) {
        if (!m?.connected) continue;
        if (Math.hypot(m.axes[0], m.axes[1]) > .25) { x += m.axes[0]; y += m.axes[1]; }
        const b = i => m.buttons[i]?.pressed ? 1 : 0;
        x += b(15) - b(14); y += b(13) - b(12);
        for (const i in MANETTE) if (b(i)) {
          const cle = m.index + ':' + i;
          maintenant[cle] = true;
          if (!avant[cle]) { appuis.add(MANETTE[i]); if (NM.sons.bloque) NM.sons.reveiller(); }
        }
      }
      avant = maintenant;
      if (appuis.delete('son')) NM.sons.couper();
      const n = Math.hypot(x, y);
      if (n > 1) { x /= n; y /= n; }
      const e = {
        x, y, attaque: appuis.has('attaque'), special: appuis.has('special'), esquive: appuis.has('esquive'), ultime: appuis.has('ultime'), pause: appuis.has('pause'), pouvoir: appuis.has('pouvoir'), pouvoir2: appuis.has('pouvoir2'),
        valider: appuis.has('valider') || appuis.has('attaque'),
      };
      appuis.clear();
      return e;
    },
  };
})();
