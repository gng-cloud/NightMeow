/* La cinématique qui précède un monde. A, ou un contact, la passe. */
NM.scenes.Cinematique = class extends Phaser.Scene {
  constructor() { super('Cinematique'); }
  init(suite) { this.suite = suite; }

  create() {
    const fabrique = NM.listeMondes[this.suite.monde].cinematique, chat = this.suite.chat;
    /* Un niveau qui apporte un nouveau pouvoir commence par le cadeau */
    const monde = this.suite.monde;
    if (this.suite.cadeau !== monde && NM.pouvoirsDe(chat, monde).length > NM.pouvoirsDe(chat, monde - 1).length) return this.scene.start('Pouvoir', { ...this.suite, cadeau: monde });
    if (!fabrique) return this.scene.start('Combat', this.suite);
    const image = n => this.textures.get(`${chat}-bas-repos-${n}`).getSourceImage();
    this.film = fabrique([image(0), image(2)], NM.chats[chat].nom);
    if (this.textures.exists('film')) this.textures.remove('film');
    this.toile = this.textures.addCanvas('film', this.film.canvas);
    this.image = this.add.image(0, 0, 'film');
    const cadrer = () => {
      this.cameras.main.setSize(NM.ecran.l, NM.H);
      this.image.setPosition(NM.ecran.l / 2, NM.H / 2).setScale(Math.min(NM.ecran.l / 480, NM.H / 270));
    };
    cadrer(); NM.ecran.ecouter(this, cadrer);
    NM.texte(this, NM.ecran.l - 40, NM.H - 30, NM.tactile ? 'Touche pour passer' : 'A pour passer', '#8a84b8', 9, 2.4).setOrigin(1, .5);
    this.t = 0; this.parti = false; this.son = 0;
    NM.sons.musique('cinematique');
    this.input.on('pointerdown', () => NM.entrees.presser('valider'));
    NM.entrees.vider();
  }

  update(_, ms) {
    if (this.parti) return;
    this.t += Math.min(ms, 50) / 1000;
    this.film.dessiner(this.t); this.toile.refresh();
    const sons = this.film.sons ?? [];
    while (this.son < sons.length && this.t >= sons[this.son][0]) NM.sons.jouer(sons[this.son++][1]);
    const e = NM.entrees.lire();
    if ((e.valider && this.t > .4) || this.t >= this.film.duree) { this.parti = true; this.scene.start('Combat', this.suite); }
  }
};
