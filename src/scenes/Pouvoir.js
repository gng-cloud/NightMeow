/* La cinématique du cadeau, avant le niveau qui apporte un nouveau pouvoir : le chat entre, reçoit le pouvoir, le montre
   sur quelques spectres, et sa description s'écrit dessous. A, ou un contact, va à la fin, puis continue. */
NM.scenes.Pouvoir = class extends Phaser.Scene {
  constructor() { super('Pouvoir'); }

  init(suite) { this.suite = suite; }

  create() {
    const l = NM.ecran.l, m = l / 2, { chat, monde } = this.suite, f = NM.chats[chat], liste = NM.pouvoirsDe(chat, monde), p = liste.at(-1), a = NM.ACTIFS[p.cle];
    Object.assign(this, { m, chat, fiche: f, cle: p.cle, t: 0, parti: false, etape: 0, image: ['cote', 'marche'], suite_demo: 0 });
    this.cameras.main.setSize(l, NM.H);
    NM.ecran.ecouter(this, () => this.scene.restart(this.suite));

    /* Le décor : la nuit, des étoiles, puis des rayons à la couleur du chat quand le pouvoir arrive */
    const teinte = h => parseInt(h.slice(1), 16);
    this.add.rectangle(0, 0, l, NM.H, 0x0c0822).setOrigin(0).setDepth(-10);
    this.add.particles(0, 0, 'etincelle', { x: { min: 0, max: l }, y: { min: 0, max: NM.H }, lifespan: 2600, frequency: 120, scale: { start: 0, end: 2.2 }, alpha: { values: [0, .8, 0] }, tint: [0xfffadc, 0xb8b0ff] }).setDepth(-9);
    this.fond = this.add.rectangle(0, 0, l, NM.H, teinte(f.fond[0])).setOrigin(0).setAlpha(0).setDepth(-8);
    this.rayons = this.add.graphics({ x: m, y: 500 }).fillStyle(teinte(f.fond[1])).setAlpha(0).setDepth(-7);
    for (let k = 0; k < 20; k++) { const b = k * Math.PI / 10; this.rayons.fillTriangle(0, 0, 2600 * Math.cos(b), 2600 * Math.sin(b), 2600 * Math.cos(b + .15), 2600 * Math.sin(b + .15)); }
    this.tweens.add({ targets: this.rayons, angle: 360, duration: 24000, repeat: -1 });
    this.scene_sol = this.add.ellipse(m, 640, 1150, 170, 0x000000, .28).setDepth(-6);
    this.flammes = this.add.particles(0, 0, 'flamme2', { speed: { min: 20, max: 130 }, lifespan: { min: 260, max: 520 }, scale: { start: 3, end: .3 }, gravityY: -520, emitting: false }).setDepth(900);
    this.etincelles = this.add.particles(0, 0, 'etincelle', { speed: { min: 180, max: 760 }, lifespan: { min: 200, max: 620 }, scale: { start: 3, end: .4 }, gravityY: 900, tint: [0xfffadc, 0xffc846, 0xff6e28], emitting: false }).setDepth(901);

    /* Le chat entre par la gauche */
    this.heros = this.add.image(-200, 640, `${chat}-cote-marche-0`).setOrigin(...f.origine).setScale(f.echelle * 1.7).setDepth(640);
    this.tweens.add({ targets: this.heros, x: m, duration: 1200, ease: 'Sine.easeOut', onComplete: () => this.recevoir() });

    /* Les bandes noires du cinéma */
    for (const [y, o] of [[0, 0], [NM.H, 1]]) this.tweens.add({ targets: this.add.rectangle(0, y, l, 0, 0x000000).setOrigin(0, o).setDepth(950), height: 46, duration: 500 });

    const rang = liste.length - 1;
    this.textes = [
      NM.texte(this, m, 110, 'NOUVEAU POUVOIR !', '#ffe066', 16, 5),
      NM.texte(this, m, 215, p.nom.toUpperCase(), '#ffffff', 16, 4),
      NM.texte(this, m, 745, p.details[0], '#fff2d8', 11, 2.5),
      NM.texte(this, m, 815, p.details[1], '#fff2d8', 11, 2.5),
      NM.texte(this, m, 895, `${NM.aidePouvoir(a.bouton, rang)}  -  recharge : ${a.recharge} s`, '#6fe6ff', 11, 2.4),
    ].map(o => o.setDepth(960).setAlpha(0));
    /* Sur un écran étroit, les longues phrases rétrécissent */
    for (const o of this.textes) if (o.displayWidth > l - 80) o.setScale(o.scaleX * (l - 80) / o.displayWidth);
    this.invite = NM.texte(this, m, 990 - (NM.ecran.bas || 0) / 2, NM.tactile ? "Touche l'écran pour continuer" : 'A pour continuer', '#ffe066', 11, 2.4).setDepth(960).setVisible(false);

    NM.sons.musique('cinematique');
    this.cameras.main.fadeIn(400, 5, 3, 15);
    this.input.on('pointerdown', () => NM.entrees.presser('valider'));
    NM.entrees.vider();
  }

  /* Une lueur se rassemble sur le chat, puis le pouvoir éclate */
  recevoir() {
    this.image = ['bas', 'repos'];
    for (let i = 0; i < 24; i++) {
      const b = i / 24 * 6.283, e = this.add.image(this.m + Math.cos(b) * 520, 540 + Math.sin(b) * 330, 'etincelle').setScale(5).setTint(0xffe066).setDepth(700);
      this.tweens.add({ targets: e, x: this.m, y: 540, scale: 1, delay: i * 18, duration: 380, ease: 'Quad.easeIn', onComplete: () => e.destroy() });
    }
    this.time.delayedCall(820, () => {
      this.cameras.main.flash(300, 255, 244, 200); NM.sons.jouer('ultime_pret'); NM.sons.jouer('miaou');
      this.tweens.add({ targets: this.fond, alpha: 1, duration: 500 }); this.tweens.add({ targets: this.rayons, alpha: 1, duration: 500 });
      this.halo(this.m, 540, 0xfff0a0, 14, 700);
      this.demontrer(); this.time.addEvent({ delay: 3200, loop: true, callback: () => this.demontrer() });
    });
  }

  halo(x, y, couleur, taille, duree) { const h = this.add.image(x, y, 'halo').setTint(couleur).setScale(taille).setBlendMode('ADD').setDepth(899); this.tweens.add({ targets: h, alpha: 0, duration: duree, onComplete: () => h.destroy() }); }

  onde(x, y, taille, duree = 420) { const o = this.add.image(x, y, 'onde').setScale(.6).setDepth(y - 40); this.tweens.add({ targets: o, scale: taille, alpha: 0, duration: duree, ease: 'Cubic.easeOut', onComplete: () => o.destroy() }); }

  grandeFlamme(x, y, hauteur) {
    const f = this.add.image(x, y, 'flamme2').setOrigin(.5, .85).setDepth(y), e = hauteur / f.height;
    this.tweens.add({ targets: f.setScale(e * .3), scaleX: e * .8, scaleY: e, duration: 180, ease: 'Back.easeOut' });
    this.tweens.add({ targets: f, alpha: 0, delay: 600, duration: 300, onComplete: () => f.destroy() });
  }

  /* Un spectre qui attend d'être frappé */
  spectre(x, y) {
    const cle = Object.keys(NM.spectres).find(k => !NM.spectres[k].boss), s = this.add.image(x, y - 60, 'spectre-' + cle).setScale(.3).setAlpha(0).setDepth(y);
    this.tweens.add({ targets: s, scale: 1.5, alpha: 1, duration: 300, ease: 'Back.easeOut' });
    return s;
  }

  /* Le spectre est touché : il s'envole à `dx`, `dy` de là et disparaît */
  vaincre(s, delai, dx = 0, dy = -90, feu = false) {
    this.time.delayedCall(delai, () => {
      this.etincelles.explode(10, s.x, s.y); NM.sons.jouer('impact');
      if (feu) { s.setTint(0xff8c30); this.flammes.explode(14, s.x, s.y); }
      this.tweens.add({ targets: s, x: s.x + dx, y: s.y + dy, alpha: 0, angle: dx < 0 ? -90 : 90, duration: 500, ease: 'Quad.easeOut', onComplete: () => s.destroy() });
    });
  }

  /* Le chat montre son pouvoir */
  demontrer() {
    const m = this.m, h = this.heros, base = this.fiche.echelle * 1.7, attaque = duree => { this.image = ['bas', 'attaque']; this.time.delayedCall(duree, () => this.image = ['bas', 'repos']); };
    const autour = (rx, ry, n) => Array.from({ length: n }, (_, i) => { const b = i / n * 6.283 + .5; return this.spectre(m + Math.cos(b) * rx, 560 + Math.sin(b) * ry); });
    ({
      geant: () => {
        const s = [-280, -150, 150, 280].map(dx => this.spectre(m + dx, 650));
        this.tweens.add({ targets: h, scale: base * 1.9, duration: 500, ease: 'Back.easeOut' });
        for (const k of [0, 1]) this.time.delayedCall(800 + k * 500, () => { this.cameras.main.shake(180, .008); this.onde(m, 650, 6); NM.sons.jouer('boum'); });
        s.forEach((o, i) => this.vaincre(o, i === 1 || i === 2 ? 850 : 1350, i < 2 ? -260 : 260, -160));
        this.tweens.add({ targets: h, scale: base, delay: 2500, duration: 300 });
      },
      onde: () => {
        const s = autour(330, 120, 6);
        this.time.delayedCall(700, () => { this.tweens.add({ targets: h, scaleY: base * .6, duration: 110, yoyo: true }); attaque(400); });
        this.time.delayedCall(850, () => { this.onde(m, 640, 14, 600); this.halo(m, 560, 0xffc040, 10, 500); this.cameras.main.shake(260, .012); NM.sons.jouer('special_choc');
          for (let i = 0; i < 18; i++) { const b = i / 18 * 6.283; this.grandeFlamme(m + Math.cos(b) * 260, 640 + Math.sin(b) * 90, 170); } });
        s.forEach(o => this.vaincre(o, 950, (o.x - m) * 1.3, (o.y - 560) * 1.3));
      },
      chercheuses: () => {
        const s = autour(440, 150, 5);
        this.time.delayedCall(700, () => { attaque(500); NM.sons.jouer('pelote'); });
        s.forEach((o, i) => {
          for (const k of [0, 1]) {
            const b = this.add.image(m, 540, 'sidonie-pelote').setScale(3.4).setTint(0xffa040).setDepth(800).setVisible(false), courbe = (k ? 1 : -1) * 170, u = { v: 0 };
            this.tweens.add({ targets: u, v: 1, delay: 750 + i * 60 + k * 90, duration: 620, ease: 'Sine.easeIn',
              onUpdate: () => { b.setVisible(true).setPosition(m + (o.x - m) * u.v, 540 + (o.y - 540) * u.v - Math.sin(u.v * 3.14) * courbe).setAngle(u.v * 720); this.flammes.emitParticleAt(b.x, b.y, 1); },
              onComplete: () => b.destroy() });
          }
          this.vaincre(o, 1400 + i * 60, (o.x - m) * .4, -90, true);
        });
      },
      double: () => {
        const s = [-430, 430].map(dx => this.spectre(m + dx, 600));
        s.forEach((o, i) => {
          const sens = i ? 1 : -1, depart = 700 + i * 600;
          this.time.delayedCall(depart, () => {
            attaque(300); NM.sons.jouer('pelote');
            for (const dy of [-42, 42]) { const b = this.add.image(m + sens * 80, 540 + dy, 'sidonie-pelote').setScale(3.4).setTint(0xffa040).setDepth(800); this.tweens.add({ targets: b, x: o.x - sens * 40, angle: sens * 900, duration: 420, onUpdate: () => this.flammes.emitParticleAt(b.x, b.y, 1), onComplete: () => b.destroy() }); }
          });
          this.vaincre(o, depart + 420, sens * 220, -90, true);
        });
      },
      cafe: () => {
        const s = [-260, 0, 260].map(dx => this.spectre(m + dx, 640));
        s.forEach(o => o.setVisible(false));
        this.image = ['cote', 'marche']; h.setFlipX(false);
        h.x = m - 480;
        let dernier = h.x - 60;
        this.tweens.add({ targets: h, x: m + 480, duration: 1500,
          onUpdate: () => {
            if (h.x - dernier < 60) return;
            dernier = h.x;
            const tache = this.add.ellipse(h.x, 644, 100, 52, 0x5c2408, .85).setStrokeStyle(5, 0xff7a20, .9).setDepth(100);
            this.flammes.explode(5, h.x, 636);
            this.tweens.add({ targets: tache, alpha: 0, delay: 900, duration: 700, onComplete: () => tache.destroy() });
          },
          onComplete: () => { this.image = ['bas', 'repos']; this.tweens.add({ targets: h, x: m, delay: 600, duration: 200 }); } });
        s.forEach((o, i) => { this.time.delayedCall(1500, () => o.setVisible(true)); this.vaincre(o, 1900 + i * 120, 0, -140, true); });
      },
      dash: () => {
        const s = [-380, 380, -200].map((dx, i) => this.spectre(m + dx, 600 + i * 20));
        const arrets = [m - 480, m + 480, m - 300, m + 360, m - 420, m];
        h.setFlipX(false);
        arrets.forEach((x, i) => this.time.delayedCall(600 + i * 220, () => {
          const x0 = h.x, sens = x > x0 ? 1 : -1;
          this.image = ['cote', 'marche']; h.setFlipX(sens < 0); NM.sons.jouer('esquive');
          this.tweens.add({ targets: h, x, duration: 170, onComplete: () => { if (i === arrets.length - 1) { this.image = ['bas', 'repos']; h.setFlipX(false); } } });
          for (let k = 1; k <= 5; k++) this.time.delayedCall(k * 30, () => this.grandeFlamme(x0 + (x - x0) * k / 5, 640, 160));
        }));
        s.forEach((o, i) => this.vaincre(o, 700 + i * 220, 0, -140, true));
      },
    })[this.cle]();
  }

  update(_, ms) {
    this.t += Math.min(ms, 50) / 1000;
    const [dir, anim] = this.image, n = Math.floor(this.t * (anim === 'marche' ? 13 : anim === 'attaque' ? 10 : 6)) % (anim === 'attaque' ? 4 : 8);
    this.heros.setTexture(`${this.chat}-${dir}-${anim}-${n}`);
    /* Les lignes s'écrivent l'une après l'autre */
    const moments = [2, 2.4, 3.1, 4, 4.9];
    while (this.etape < moments.length && this.t >= moments[this.etape]) this.tweens.add({ targets: this.textes[this.etape++], alpha: 1, duration: 350 });
    const complet = this.t >= 5.4;
    this.invite.setVisible(complet);
    const e = NM.entrees.lire();
    if (this.parti || !e.valider || this.t < 2.2) return;
    /* Un premier appui montre tout le texte, le suivant continue */
    if (!complet) { this.t = 5.4; return; }
    this.parti = true; NM.sons.jouer('valider');
    this.scene.start('Cinematique', this.suite);
  }
};
