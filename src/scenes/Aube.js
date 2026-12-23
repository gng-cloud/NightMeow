/* La dernière image du jeu : le soleil se lève, le dormeur dort dans son lit avec Bouboule, Sidonie et Plume. */
NM.scenes.Aube = class extends Phaser.Scene {
  constructor() { super('Aube'); }

  init(donnees) { this.donnees = donnees; }

  /* Peinte en 480 x 270, puis agrandie */
  peindre() {
    const { toile, cible, R, disc, lueur, encre } = NM.dessin, { P, E, L } = encre;
    const [c, q] = toile(480, 270); cible(q);
    /* le mur doré et la fenêtre sur le soleil levant */
    R(0, 0, 480, 270, '#c87878'); for (let x = 6; x < 480; x += 24) R(x, 0, 8, 200, 'rgba(255,240,200,.14)');
    R(150, 14, 180, 112, '#8a5444');
    const ciel = q.createLinearGradient(0, 20, 0, 120); ciel.addColorStop(0, '#8a78d0'); ciel.addColorStop(.55, '#ff9a70'); ciel.addColorStop(1, '#ffe080'); q.fillStyle = ciel; q.fillRect(156, 20, 168, 100);
    disc(240, 120, 34, 34, '#fff4b0'); for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; q.strokeStyle = '#fff0a0'; q.lineWidth = 3; q.beginPath(); q.moveTo(240 + Math.cos(a) * 42, 120 + Math.sin(a) * 42); q.lineTo(240 + Math.cos(a) * 62, 120 + Math.sin(a) * 62); q.stroke(); }
    for (let x = 156; x < 324; x += 6) disc(x, 122, 8, 6 + (x % 18) / 3, '#6a5a78'); R(156, 120, 168, 6, '#6a5a78');
    R(238, 20, 4, 106, '#8a5444'); R(150, 126, 180, 7, '#a86c50');
    for (const x of [132, 322]) for (let i = 0; i < 26; i++) R(x + i, 8, 1, 130, i % 8 < 4 ? '#e86878' : '#c04a64');
    /* le lit */
    R(36, 100, 408, 70, '#6a3c38'); R(36, 100, 408, 8, '#a86c50'); R(46, 150, 388, 120, '#f4eef8');
    disc(240, 150, 76, 22, '#ffffff'); disc(240, 154, 68, 16, '#e4dcf0');
    /* le dormeur, paisible */
    E(240, 130, 30, 30, '#f2b286', 1.5); E(210, 133, 5, 7, '#f2b286', 1); E(270, 133, 5, 7, '#f2b286', 1);
    P('M209 128 C206 94 232 98 240 101 C262 94 280 108 271 130 C262 112 254 114 246 110 C234 122 218 114 209 128 Z', '#321a28', 1.5);
    L('M222 132 Q228 137 234 132 M246 132 Q252 137 258 132', '#2a1020', 2); L('M230 147 Q240 156 250 147', '#8a3a40', 2);
    disc(219, 141, 5, 3, '#e87878'); disc(261, 141, 5, 3, '#e87878');
    P('M46 168 Q140 148 240 162 Q340 148 434 168 L440 270 L40 270 Z', '#3c5cb0', 1.5); P('M46 168 Q140 148 240 162 Q340 148 434 168 L434 182 Q340 162 240 176 Q140 162 46 182 Z', '#f4eef8', 1);
    for (let y = 196; y < 270; y += 26) for (let x = 66 + (y % 52 ? 0 : 18); x < 430; x += 40) disc(x, y, 4, 4, '#5a82d0');

    /* les trois chats endormis en boule : Bouboule, Sidonie, Plume */
    const chat = (x, y, k, poil, ombre, patte, museau, gros) => {
      q.save(); q.translate(x, y); q.scale(k, k);
      disc(0, 24, 46 * gros, 8, 'rgba(20,8,50,.35)');
      E(8, 2, 38 * gros, 24 * gros, poil, 1.6);
      P(`M${40 * gros} 4 Q${52 * gros} 28 8 26 Q-10 26 -14 20 Q10 18 ${30 * gros} 12 Z`, ombre, 1.4);
      /* la tête posée sur les pattes */
      P('M-40 -8 L-38 -34 L-22 -18 Z', ombre, 1.4); P('M-2 -18 L14 -34 L16 -6 Z', ombre, 1.4);
      E(-12, 2, 24, 21, poil, 1.6); E(-12, 11, 11, 8, museau, 0);
      L('M-27 0 Q-21 6 -15 0 M-8 0 Q-2 6 4 0', '#1a0c14', 2.2); E(-12, 8, 3, 2.2, '#f08898', 0); L('M-16 13 Q-12 16 -12 12 Q-12 16 -8 13', '#1a0c14', 1.2);
      L('M-32 9 L-46 7 M-32 13 L-45 16 M8 9 L22 7 M8 13 L21 16', '#fff6e2', .9);
      E(-24, 22, 10, 6, patte, 1.2); E(0, 22, 10, 6, patte, 1.2);
      q.restore();
    };
    chat(94, 196, 1.15, '#b87a3e', '#8a5428', '#fff2d8', '#fff2d8', 1.15);
    chat(396, 192, 1, '#f6e4c4', '#3a2028', '#3a2028', '#5a3a40', 1);
    chat(250, 226, .9, '#e8e04a', '#b8a820', '#f8bca4', '#fff8c0', .9);

    /* les rayons du matin */
    q.save(); q.globalCompositeOperation = 'lighter'; q.fillStyle = 'rgba(255,200,90,.13)';
    for (const [a, b] of [[0, 90], [170, 300], [380, 480]]) { q.beginPath(); q.moveTo(196, 24); q.lineTo(284, 24); q.lineTo(b, 270); q.lineTo(a, 270); q.fill(); }
    q.restore(); lueur(240, 100, 150, '#ff9030', .3);
    return c;
  }

  create() {
    const l = NM.ecran.l, m = l / 2;
    this.cameras.main.setSize(l, NM.H);
    NM.ecran.ecouter(this, () => this.scene.restart(this.donnees));
    if (!this.textures.exists('aube')) this.textures.addCanvas('aube', this.peindre());
    this.add.rectangle(0, 0, l, NM.H, 0x1a0c14).setOrigin(0);
    const image = this.add.image(m, 540, 'aube').setScale(Math.max(l / 480, 4) * 1.04);
    this.tweens.add({ targets: image, scale: Math.max(l / 480, 4), duration: 6000, ease: 'Sine.easeOut' });
    this.add.particles(m, 420, 'etincelle', { x: { min: -l / 2, max: l / 2 }, y: { min: -300, max: 500 }, speedY: { min: -30, max: -8 }, lifespan: 3500, frequency: 140, scale: 1.8, alpha: { values: [0, .8, 0] }, tint: [0xfff0a0, 0xffc060] });
    for (const [x, y, d] of [[-150, 330, 0], [-540, 610, 700], [590, 590, 1400], [70, 760, 2100]]) {
      const z = NM.texte(this, m + x, y, 'z', '#fff6e2', 12, 2.4).setAlpha(0);
      this.tweens.add({ targets: z, y: y - 120, x: m + x + 50, alpha: { from: 1, to: 0 }, scale: 4.5, delay: d, duration: 2400, repeat: -1 });
    }
    NM.texte(this, m, 70, 'LE JOUR SE LÈVE', '#ffe066', 16, 5.5);
    const { score, record } = this.donnees;
    if (score !== undefined) NM.texte(this, m, 135, `SCORE ${NM.score.ecrire(score)}${record ? '  -  NOUVEAU RECORD !' : ''}`, '#ffffff', 14, 3.2);
    this.invite = NM.texte(this, m, 1032 - (NM.ecran.bas || 0), NM.tactile ? "Touche l'écran pour continuer" : 'A pour continuer', '#ffe066', 11, 2.4).setVisible(false);
    this.cameras.main.fadeIn(1400, 255, 250, 230);
    NM.sons.musique(null); NM.sons.jouer('victoire');
    this.time.delayedCall(1800, () => { NM.sons.musique('cinematique'); NM.sons.jouer('miaou'); });
    this.t = 0; this.parti = false;
    this.input.on('pointerdown', () => NM.entrees.presser('valider'));
    NM.entrees.vider();
  }

  update(_, ms) {
    const e = NM.entrees.lire();
    this.t += ms / 1000;
    if (this.parti || this.t < 3) return;
    this.invite.setVisible(true);
    if (!e.valider) return;
    this.parti = true; NM.sons.jouer('valider'); NM.sons.musique(null);
    this.scene.start('Album', this.donnees);
  }
};
