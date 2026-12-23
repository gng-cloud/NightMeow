/* L'animation de lancement, dans l'esprit des vieux jeux de combat : le dormeur, les spectres qui se lèvent,
   les chats qui entrent un par un en claquant, puis l'écran titre. N'importe quel bouton la passe. */
NM.scenes.Intro = class extends Phaser.Scene {
  constructor() { super('Intro'); }

  create() {
    this.t = 0; this.parti = false; this.fait = new Set();
    NM.poserDecor(this, 'chambre');
    this.nuit = this.add.rectangle(0, 0, NM.L, NM.H, 0x0c001c, 0).setOrigin(0).setDepth(NM.PROF.ecran);
    this.spectres = ['copie', 'stylo', 'reveil', 'manuels'].map((cle, i) => this.add.image([330, 660, 1260, 1590][i], 1400, 'spectre-' + cle).setScale(3.4).setDepth(NM.PROF.ecran + 2).setVisible(false));
    this.prof = this.add.image(960, 1700, 'spectre-prof').setScale(6).setDepth(NM.PROF.ecran + 1).setVisible(false);
    this.fond = this.add.graphics().setDepth(NM.PROF.ecran + 3).setVisible(false);
    const P = NM.PROF.ecran + 4;
    this.chats = NM.listeChats.map(cle => {
      const f = NM.chats[cle];
      return {
        f, portrait: this.add.image(0, 0, 'portrait-' + cle).setDepth(P).setVisible(false),
        nom: NM.texte(this, 0, 0, f.nom.toUpperCase(), '#ffffff', 28, 4.4).setDepth(P + 1).setVisible(false),
        accroche: NM.texte(this, 0, 0, f.accroche.toUpperCase(), '#ffe066', 13, 3.4).setDepth(P + 1).setVisible(false),
      };
    });
    this.passer = NM.texte(this, 0, NM.H - 28, NM.tactile ? 'Touche pour passer' : 'A pour passer', '#8a84b8', 9, 2.4).setDepth(P + 3).setOrigin(.5);
    this.input.on('pointerdown', () => NM.entrees.presser('valider'));
    NM.entrees.vider();
    NM.sons.musique('examen');
    /* Le navigateur n'autorise le son qu'après un geste : sans lui, l'intro serait muette. On l'attend donc avant de la lancer. */
    this.porte = null;
    if (NM.sons.bloque && !NM.sons.muet) {
      const l = NM.ecran.l;
      this.porte = [
        this.add.rectangle(0, 0, l, NM.H, 0x0c001c).setOrigin(0).setDepth(P + 5),
        NM.texte(this, l / 2, NM.H / 2, NM.tactile ? "Touche l'écran" : 'Clique ou appuie sur Espace', '#ffe066', 14, 4).setDepth(P + 6),
      ];
      this.tweens.add({ targets: this.porte[1], alpha: .25, duration: 600, yoyo: true, repeat: -1 });
    }
  }

  /* Vrai une seule fois, au premier passage après l'instant t */
  des(t) { if (this.t < t || this.fait.has(t)) return false; this.fait.add(t); return true; }

  /* Regarde la pièce de près ou de loin */
  viser(zoom, x, y) {
    const c = this.cameras.main, z = Math.max(zoom, NM.ecran.l / NM.L);
    c.setSize(NM.ecran.l, NM.H).setZoom(z).centerOn(Phaser.Math.Clamp(x, NM.ecran.l / 2 / z, NM.L - NM.ecran.l / 2 / z), Phaser.Math.Clamp(y, NM.H / 2 / z, NM.H - NM.H / 2 / z));
    /* L'invite reste au même endroit de l'écran quel que soit le zoom */
    this.passer.setPosition(c.midPoint.x, c.midPoint.y + (NM.H / 2 - 28) / z).setScale(2.4 / z);
  }

  update(_, ms) {
    if (this.parti) return;
    const e = NM.entrees.lire();
    /* Ce premier appui ouvre seulement le son : il ne passe pas l'intro */
    if (this.porte) {
      if (e.valider || e.pause || e.esquive) { this.porte.forEach(o => o.destroy()); this.porte = null; }
      return;
    }
    this.t += Math.min(ms, 50) / 1000;
    const t = this.t, n = this.chats.length, DEBUT = 4.4, FIN = DEBUT + n + 1.1, cam = this.cameras.main, sortie = u => 1 - (1 - Phaser.Math.Clamp(u, 0, 1)) ** 3;
    if (e.valider || e.pause || e.esquive || t >= FIN) { this.parti = true; this.scene.start('Accueil'); return; }
    if (t < 2.6) {
      /* Le dormeur */
      this.viser(2.6 - .2 * t, 1325, 420);
      this.nuit.setAlpha(1 - Math.min(1, t / 1.2));
      if (this.des(.4) || this.des(1) || this.des(1.6) || this.des(2.2)) {
        const z = NM.texte(this, 1340, 300, 'Z', '#cfe0ff', 14, 1.4).setDepth(NM.PROF.ecran + 1);
        this.tweens.add({ targets: z, x: 1500, y: 140, scale: 4, alpha: 0, duration: 1500, onComplete: () => z.destroy() });
      }
    } else if (t < DEBUT) {
      /* Les spectres et le boss se lèvent dans le noir */
      const u = t - 2.6;
      this.viser(1.15, 960, 540); this.nuit.setAlpha(Math.min(.8, u));
      this.spectres.forEach((s, i) => { const a = sortie((u - .15 * i) / .6); s.setVisible(a > 0); s.y = 1300 - a * (560 + 70 * (i % 2)) + 18 * Math.sin(t * 6 + i); });
      const a = sortie((u - .7) / .9);
      this.prof.setVisible(a > 0).setScale(5 + 2 * a).y = 1650 - a * 1000;
      if (this.des(3.6)) { cam.shake(800, .012); NM.sons.jouer('boss'); }
      if (this.des(4.15)) cam.flash(250, 255, 240, 220);
    } else {
      /* Les gardiens */
      if (this.des(DEBUT)) { this.spectres.forEach(s => s.setVisible(false)); this.prof.setVisible(false); this.nuit.setAlpha(0); this.fond.setVisible(true); }
      const l = NM.ecran.l, u = t - DEBUT, i = Math.min(n - 1, Math.floor(u)), v = u - i, ensemble = u >= n;
      cam.setSize(l, NM.H).setZoom(1).centerOn(l / 2, NM.H / 2);
      this.passer.setPosition(l / 2, NM.H - 28).setScale(2.4);
      const teintes = ensemble ? ['#24184f', '#462c82'] : this.chats[i].f.fond;
      this.rayons(teintes, t * (ensemble ? 1.4 : .35));
      this.chats.forEach((c, k) => {
        const seul = !ensemble && k === i, cote = k % 2 ? 1 : -1;
        c.portrait.setVisible(seul || ensemble); c.nom.setVisible(seul); c.accroche.setVisible(seul);
        if (seul) {
          const a = sortie(v / .18);
          c.portrait.setScale(2.4 + .1 * v).setPosition(l / 2 + cote * 1500 * (1 - a) - cote * 320, 560);
          const b = sortie((v - .08) / .18);
          c.nom.setPosition(l / 2 + cote * (430 + 1400 * (1 - b)), 470); c.accroche.setPosition(l / 2 + cote * (430 + 1400 * (1 - b)), 620);
        } else if (ensemble) {
          const large = Math.min(630, l / n);
          c.portrait.setScale(1.9 + .1 * (u - n)).setPosition(l / 2 + (k - (n - 1) / 2) * large, 560 + (k % 2 ? 1 : -1) * 900 * (1 - sortie((u - n) / .3)));
        }
      });
      for (let k = 0; k < n; k++) if (this.des(DEBUT + k + .16)) { cam.shake(220, .016); cam.flash(140, 255, 245, 225); NM.sons.jouer('special_choc'); }
      if (this.des(DEBUT + n + .3)) { cam.shake(280, .012); NM.sons.jouer('miaou'); }
      if (this.des(FIN - .3)) cam.flash(300, 255, 255, 255);
    }
  }

  rayons([c1, c2], angle) {
    const l = NM.ecran.l, x = l / 2, y = NM.H / 2, R = l, teinte = h => parseInt(h.slice(1), 16);
    this.fond.clear().fillStyle(teinte(c1)).fillRect(0, 0, l, NM.H).fillStyle(teinte(c2));
    for (let k = 0; k < 20; k++) { const a = k * Math.PI / 10 + angle; this.fond.fillTriangle(x, y, x + R * Math.cos(a), y + R * Math.sin(a), x + R * Math.cos(a + .15), y + R * Math.sin(a + .15)); }
  }
};
