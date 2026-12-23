/* Le cadeau : le chat reçoit un nouveau pouvoir, avant la cinématique du niveau suivant. */
NM.scenes.Pouvoir = class extends Phaser.Scene {
  constructor() { super('Pouvoir'); }

  init(suite) { this.suite = suite; }

  create() {
    const l = NM.ecran.l, m = l / 2, { chat, monde } = this.suite, f = NM.chats[chat], p = NM.pouvoirsDe(chat, monde).at(-1);
    this.cameras.main.setSize(l, NM.H);
    NM.ecran.ecouter(this, () => this.scene.restart(this.suite));
    const teinte = h => parseInt(h.slice(1), 16);
    this.add.rectangle(0, 0, l, NM.H, teinte(f.fond[0])).setOrigin(0);
    const rayons = this.add.graphics({ x: m, y: 470 }).fillStyle(teinte(f.fond[1]));
    for (let k = 0; k < 20; k++) { const a = k * Math.PI / 10; rayons.fillTriangle(0, 0, 2600 * Math.cos(a), 2600 * Math.sin(a), 2600 * Math.cos(a + .15), 2600 * Math.sin(a + .15)); }
    this.tweens.add({ targets: rayons, angle: 360, duration: 24000, repeat: -1 });

    NM.texte(this, m, 100, 'NOUVEAU POUVOIR !', '#ffe066', 16, 5.5);
    const portrait = this.add.image(m, 440, 'portrait-' + chat).setScale(.3);
    this.tweens.add({ targets: portrait, scale: 2.2, duration: 600, ease: 'Back.easeOut' });
    NM.texte(this, m, 730, p.nom.toUpperCase(), '#ffffff', 16, 4.4);
    NM.texte(this, m, 850, p.texte, '#fff2d8', 12, 2.8);
    NM.texte(this, m, 955, p.aide, '#6fe6ff', 11, 2.4);
    this.add.particles(m, 440, 'etincelle', { x: { min: -420, max: 420 }, y: { min: -300, max: 300 }, lifespan: 900, frequency: 60, scale: { start: 4, end: 0 }, tint: [0xfffadc, 0xffe066, 0xff90e0] });
    this.invite = NM.texte(this, m, 1030 - (NM.ecran.bas || 0), NM.tactile ? "Touche l'écran pour continuer" : 'A pour continuer', '#ffe066', 11, 2.4).setVisible(false);

    NM.sons.jouer('ultime_pret'); NM.sons.jouer('miaou');
    this.cameras.main.fadeIn(400, 5, 3, 15);
    this.t = 0; this.parti = false;
    this.input.on('pointerdown', () => NM.entrees.presser('valider'));
    NM.entrees.vider();
  }

  update(_, ms) {
    const e = NM.entrees.lire();
    this.t += ms / 1000;
    if (this.parti || this.t < 1.5) return;
    this.invite.setVisible(true);
    if (!e.valider) return;
    this.parti = true; NM.sons.jouer('valider');
    this.scene.start('Cinematique', this.suite);
  }
};
