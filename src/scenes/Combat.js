/* Une pièce à défendre : vagues de spectres, coups, sommeil, victoire et défaite. */
NM.scenes.Combat = class extends Phaser.Scene {
  constructor() { super('Combat'); }

  init(choix) { this.choix = choix; }

  create() {
    const monde = NM.listeMondes[this.choix.monde];
    this.piece = monde.pieces[this.choix.piece];
    this.decor = NM.decors[this.piece.decor];
    /* Abandonner depuis la pause laisse l'horloge de la scène arrêtée : sans ceci, plus rien ne se déclenche à la partie suivante */
    this.time.paused = false;
    /* Les meubles changent de place à chaque partie */
    const { decalages, obstacles } = this.decor.disposer();
    this.obstacles = obstacles;
    this.meubles = NM.poserDecor(this, this.piece.decor, decalages);
    this.effets = new NM.Effets(this);
    this.chat = new NM.Chat(this, this.choix.chat, this.decor.depart.x, this.decor.depart.y);
    this.cafe = new NM.Cafe(this);
    /* Dans le noir, les yeux du chat éclairent un peu autour de lui */
    this.torche = this.decor.obscur ? this.add.image(this.chat.x, this.chat.y, 'halo').setTint(0x90a8ff).setScale(5).setAlpha(.32).setBlendMode('ADD').setDepth(NM.PROF.effetsSol - 2) : null;
    Object.assign(this, { spectres: [], encres: [], tirs: [], lent: 1, sorts: 0, bonus: [], sansBonus: 0, duGroupe: 0, patience: 0, sommeil: 100, flaques: [], trempe: 0, englue: 0, filet: null, vague: -1, file: [], attente: 1.2, gel: 0, pause: false, fin: null, tempsFin: 0, dernier: null, boss: null, entree: null, triomphe: null, sortie: null, parti: false });
    /* Ce que le chat garde d'une pièce à l'autre. Il reprend un cœur en passant la porte ; le sommeil, lui, ne remonte pas. */
    const etat = this.partie = this.choix.etat ?? NM.partieNeuve();
    this.difficulte = NM.difficultes[this.choix.difficulte ?? 1];
    const c = this.chat;
    c.vieMax = c.fiche.vie + etat.coeursPlus + this.difficulte.coeurs; c.dashs = (c.fiche.esquive.charges ?? 1) + etat.dashs; c.charges = c.dashs; c.ronron = 1 + .4 * etat.ronron;
    Object.assign(c, { vie: etat.vie === null ? c.vieMax : Math.min(c.vieMax, etat.vie + 1), niveaux: { ...etat.niveaux }, jauge: etat.jauge });
    this.sommeil = etat.sommeil;
    this.score = etat.score ?? 0; this.temps = etat.temps ?? 0; this.coups = etat.coups ?? 0; this.coupsPiece = 0; this.bilan = null; this.suiteCombo = 0; this.tempsCombo = 0; this.record = false;
    this.lit = this.meubles[this.decor.cible]; this.litX = this.lit?.x;
    this.time.addEvent({ delay: 1500, loop: true, callback: () => this.ronfler() });
    if (NM.tactile) {
      const cadrer = () => this.cameras.main.setSize(NM.ecran.l, NM.H).setZoom(NM.ecran.zoom);
      cadrer(); this.cameras.main.setBounds(0, 0, NM.L, NM.H).startFollow(this.chat.sprite, false, .12, .12);
      NM.ecran.ecouter(this, cadrer);
    }
    this.cameras.main.fadeIn(400, 5, 3, 15);
    this.annoncer(this.piece.nom.toUpperCase(), 210);
    /* La salle du boss reste silencieuse jusqu'à son arrivée, qui lance sa musique */
    this.monde = monde;
    NM.sons.musique(this.piece.boss && !this.piece.vagues.length ? null : this.piece.musique ?? monde.musique);
    NM.entrees.vider();
    this.scene.launch('Affichage', { combat: this });
    this.events.once('shutdown', () => { this.scene.stop('Affichage'); if (this.boss) NM.sons.musique(monde.musique); });
  }

  /* La partie reprend depuis la première pièce */
  recommencer() { this.scene.restart({ ...this.choix, piece: 0, etat: this.choix.depart ?? null }); }

  ronfler() {
    if (this.fin === 'defaite' || this.pause || this.decor.sansDormeur) return;
    const { x, y } = this.decor.lit, t = NM.texte(this, x + 50, y - 40, 'z', '#cfe0ff', 11, 1.6).setDepth(NM.PROF.effets);
    this.effets.ephemere(t, { x: x + 110, y: y - 170, scale: 3.2, alpha: 0 }, 2200, 'Sine.easeOut');
  }

  update(_, ms) {
    const e = NM.entrees.lire(), dt = Math.min(ms, 50) / 1000;
    if (this.fin) {
      this.tempsFin += dt;
      if (this.tempsFin > 1 && (e.esquive || e.valider)) {
        if (e.valider) NM.sons.jouer('valider');
        if (NM.score.qualifie(this.score)) this.scene.start('Classement', { choix: this.choix, bilan: this.bilan, suite: e.valider ? 'rejouer' : 'choix' });
        else if (e.valider) this.recommencer(); else this.scene.start('Choix');
        return;
      }
    } else if (e.pause) { this.pause = !this.pause; this.pause ? (this.tweens.pauseAll(), this.time.paused = true) : (this.tweens.resumeAll(), this.time.paused = false); }
    if (this.pause) {
      /* B pendant la pause : abandonner la partie */
      if (e.esquive) { this.scene.start('Choix'); }
      return;
    }
    /* Arrêt sur image à l'impact. Les appuis faits pendant ce temps comptent quand même. */
    if (this.gel > 0) { this.gel -= dt; if (e.attaque) this.chat.enchaine = true; for (const a of ['special', 'esquive', 'ultime', 'pouvoir', 'pouvoir2']) if (e[a]) NM.entrees.presser(a); return; }

    if (this.entree) return this.jouerEntree(dt);
    if (this.triomphe) return this.jouerTriomphe(dt);
    this.chat.maj(dt, this.fin ? { x: 0, y: 0 } : e);
    this.torche?.setPosition(this.chat.x, this.chat.y - 40);
    /* `lent` ralentit les spectres et l'encre, pas le chat */
    const ds = dt * this.lent;
    this.tempsCombo = Math.max(0, this.tempsCombo - dt);
    if (!this.fin) this.temps += dt;
    this.cafe.maj(dt);
    for (const s of this.spectres) if (!this.fin) s.maj(ds, this);
    for (const t of this.tirs) t.maj(dt, this);
    this.tirs = this.tirs.filter(t => t.vie > 0 || t.detruire());
    this.nettoyer();
    this.consumer(dt);
    if (!this.fin) this.cafe.bruler(ds);
    this.ecarter(dt);
    for (const g of this.encres) g.maj(ds, this);
    this.encres = this.encres.filter(g => g.vie > 0 || g.detruire());
    for (const b of this.bonus) b.maj(dt, this);
    this.bonus = this.bonus.filter(b => b.vie > 0 || b.detruire());
    for (const f of this.flaques) if ((f.vie -= ds) <= 0) f.image.destroy(); else f.image.setAlpha(Math.min(.75, f.vie));
    this.flaques = this.flaques.filter(f => f.vie > 0);
    this.tremper(dt);
    this.depetrer(dt);
    /* Le boss battu à cette image : c'est la mise en scène qui clôt la partie, sinon les points de victoire comptaient deux fois */
    if (!this.fin && !this.triomphe) { if (this.sortie) this.guetterSortie(); else this.conduireVagues(dt); }
  }

  /* --- vagues --- */
  conduireVagues(dt) {
    this.attente -= dt;
    if (this.file.length) {
      if (this.duGroupe <= 0) {
        /* Souffle entre deux groupes */
        this.patience -= dt;
        if (this.spectres.length > 2 && this.patience > 0) return;
        this.duGroupe = this.compter(this.piece.groupes?.[this.vague] ?? 99); this.patience = this.piece.patience ?? 0; this.attente = Math.max(this.attente, .9);
      }
      if (this.attente > 0 || this.spectres.length >= this.compter(this.piece.ensemble ?? 99)) return;
      this.attente = this.piece.rythme; this.duGroupe--; this.apparaitre(this.file.shift());
    } else if (!this.spectres.length && this.attente <= 0 && !this.chat.action?.intouchable) {
      if (this.vague + 1 >= this.piece.vagues.length) return this.finirPiece();
      this.vague++;
      this.file = Phaser.Utils.Array.Shuffle(Object.entries(this.piece.vagues[this.vague]).flatMap(([cle, n]) => Array(this.compter(n)).fill(cle)));
      this.duGroupe = this.compter(this.piece.groupes?.[this.vague] ?? 99); this.patience = this.piece.patience ?? 0;
      this.attente = 1.6; NM.sons.jouer('vague'); this.effets.debutVague();
      this.annoncer(this.vague + 1 === this.piece.vagues.length ? 'Dernière vague !' : `Vague ${this.vague + 1}`);
    }
  }

  /* Après la dernière vague : le boss, la porte vers la pièce suivante, ou la victoire */
  finirPiece() {
    if (this.piece.boss && !this.boss) return this.appelerBoss();
    if (this.choix.piece + 1 >= NM.listeMondes[this.choix.monde].pieces.length) return this.finir('victoire', 'Le dormeur dort sur ses deux oreilles');
    this.saluerSansFaute();
    const [x, y] = this.decor.lit.places[0];
    this.sortie = { x, y };
    NM.sons.jouer('victoire'); this.annoncer(this.piece.portail ? 'Entre dans le rêve !' : 'Passe la porte !');
    /* Le portail du rêve : des anneaux de lumière qui tournent */
    if (this.piece.portail) for (let i = 0; i < 3; i++) {
      const a = this.add.ellipse(x, y, 230 - i * 60, 150 - i * 40, 0x9060ff, .3).setStrokeStyle(8, [0xff80d0, 0x80d0ff, 0xffffff][i]).setDepth(NM.PROF.effetsSol);
      this.tweens.add({ targets: a, scale: 1.25, alpha: .4, duration: 500 + i * 130, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    }
    const fleche = this.add.triangle(x, y - 130, 0, 0, 90, 0, 45, 70, 0xffe066).setStrokeStyle(8, 0x1a0c14).setDepth(NM.PROF.textes);
    this.tweens.add({ targets: fleche, y: y - 90, duration: 350, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  }

  guetterSortie() {
    const c = this.chat;
    if (this.parti || Math.hypot(c.x - this.sortie.x, c.y - this.sortie.y) > 110) return;
    this.parti = true; NM.sons.jouer('valider');
    this.cameras.main.fadeOut(450, 5, 3, 15);
    const etat = { ...this.partie, vie: c.vie, niveaux: { ...c.niveaux }, jauge: c.jauge, sommeil: this.sommeil, score: this.score, temps: this.temps, coups: this.coups };
    this.time.delayedCall(500, () => this.scene.start('Amelioration', { ...this.choix, piece: this.choix.piece + 1, etat }));
  }

  appelerBoss() {
    const lit = this.decor.lit, s = new NM.Spectre(this, this.piece.boss, lit.x - 640, lit.y + 400);
    s.naissance = 0; s.haut = 1500;
    this.boss = s; this.spectres.push(s);
    /* La mise en scène : bandes de cinéma et pièce plongée dans le noir */
    const l = NM.ecran.l, P = NM.PROF;
    const noir = this.add.rectangle(0, 0, NM.L, NM.H, 0x0a0420, 0).setOrigin(0).setDepth(P.sol + 2);
    const bandes = [[-300, 0], [NM.H + 300, 1]].map(([y, o]) => this.add.rectangle(l / 2, y, l * 2, 300, 0x05030c).setOrigin(.5, o).setScrollFactor(0).setDepth(P.ecran + 1));
    this.entree = { t: 0, etape: 0, noir, bandes, textes: [] };
    if (NM.tactile) { this.cameras.main.stopFollow(); this.cameras.main.pan(s.x, s.y - 150, 500, 'Sine.easeInOut'); }
    NM.sons.musique(this.monde.musiqueBoss ?? 'boss'); NM.sons.jouer('boss'); this.cameras.main.shake(1400, .004);
  }

  /* L'arrivée du boss, réglée sur l'horloge du combat : personne ne bouge tant qu'elle dure */
  jouerEntree(dt) {
    const m = this.entree, s = this.boss, l = NM.ecran.l, P = NM.PROF, t = m.t += dt;
    const rien = { x: 0, y: 0 };
    this.chat.maj(dt, rien);
    /* Le temps de sa réplique, puis l'arrivée se referme */
    const fin = 3.9 + (s.fiche.entree.parole ?? 3.9);
    const ouvert = Math.min(1, t / .4) * Math.min(1, Math.max(0, (fin - t) / .4));
    m.noir.setAlpha(.6 * ouvert);
    m.bandes[0].y = -300 + 120 * ouvert; m.bandes[1].y = NM.H + 300 - 120 * ouvert;
    /* Il tombe de très haut, son ombre grossit avant lui */
    const chute = Math.min(1, Math.max(0, (t - 1) / .5));
    s.haut = 1500 * (1 - chute * chute); s.temps += dt; s.afficher();
    s.ombre.setScale(2 + 7 * Math.min(1, t / 1.5)).setAlpha(Math.min(1, t / .5));
    if (m.etape === 0 && t >= 1.5) {
      m.etape = 1; s.haut = 0; NM.sons.jouer('special_choc'); NM.sons.jouer('ultime_choc');
      this.effets.cataclysme(s.x, s.y, 420); this.effets.halo(s.x, s.y - 150, s.fiche.lueur, 11, 1600, 1); this.cameras.main.shake(600, .025, true);
    }
    if (m.etape === 1 && t >= 1.85) {
      m.etape = 2; NM.sons.jouer('boss');
      for (const [texte, y, taille, couleur] of [[s.fiche.nom + ' !', 215, 8, '#ff5a78'], [s.fiche.devise, 325, 3.6, '#ffe066']]) {
        const o = NM.texte(this, l / 2, y, texte, couleur, 16, 1).setDepth(P.ecran + 2).setScrollFactor(0);
        /* Un nom long rétrécit pour tenir sur un écran étroit */
        this.tweens.add({ targets: o, scale: Math.min(taille, l * .85 / o.width), duration: 220, ease: 'Back.easeOut' }); m.textes.push(o);
      }
    }
    /* Sa note, tamponnée en rouge */
    if (m.etape === 2 && t >= 2.4) {
      m.etape = 3; NM.sons.jouer('impact'); this.cameras.main.shake(200, .012);
      const x = l / 2 + Math.min(430, l * .28), o = NM.texte(this, x, 640, s.fiche.entree.tampon, '#ff3040', 16, 14).setAngle(-12).setDepth(P.ecran + 3).setScrollFactor(0);
      const rond = this.add.ellipse(x, 640, 400, 210).setStrokeStyle(14, 0xff3040).setAngle(-12).setDepth(P.ecran + 3).setScrollFactor(0).setScale(2);
      this.tweens.add({ targets: o, scale: 7, duration: 160, ease: 'Quad.easeIn' }); this.tweens.add({ targets: rond, scale: 1, duration: 160, ease: 'Quad.easeIn' });
      m.textes.push(o, rond);
    }
    for (const o of m.textes) o.setAlpha(Math.min(1, Math.max(0, (3.6 - t) / .3)));
    /* Puis il parle : sa menace s'écrit dans une bulle, lettre après lettre */
    if (m.etape === 3 && t >= 3.7) {
      m.etape = 4;
      const fond = this.add.graphics().setDepth(P.ecran + 2).setScrollFactor(0), large = Math.min(700, l * .42);
      /* À côté de sa tête, pour ne pas la cacher */
      const xb = Math.min(l - large / 2 - 30, l / 2 + 590), g = xb - large / 2;
      fond.fillStyle(0xffffff).lineStyle(12, 0x1a0c14);
      fond.fillRoundedRect(g, 180, large, 300, 80).strokeRoundedRect(g, 180, large, 300, 80);
      fond.fillTriangle(g + 8, 340, g + 8, 420, g - 100, 450);
      fond.lineBetween(g, 340, g - 100, 450).lineBetween(g - 100, 450, g + 4, 424);
      const mots = s.fiche.entree.mots;
      const o = NM.texte(this, xb, 330, mots, '#c01830', 14, 1).setStroke('#ffffff', 0).setShadow().setDepth(P.ecran + 3).setScrollFactor(0);
      o.setScale(Math.min(4.6, large * .86 / o.width, 240 / o.height)).setText('');
      m.bulle = { fond, o, mots };
      /* Le jeu baisse tout seul la musique pendant qu'une voix parle */
      if (s.fiche.entree.voix) NM.sons.jouer(s.fiche.entree.voix);
    }
    if (m.bulle) {
      m.bulle.o.setText(m.bulle.mots.slice(0, Math.floor((t - 3.8) * 17)));
      for (const o of [m.bulle.fond, m.bulle.o]) o.setAlpha(Math.min(1, Math.max(0, (fin - .2 - t) / .3)));
    }
    if (t < fin) return;
    if (m.bulle) { m.bulle.fond.destroy(); m.bulle.o.destroy(); }
    for (const o of [m.noir, ...m.bandes, ...m.textes]) o.destroy();
    if (NM.tactile) this.cameras.main.startFollow(this.chat.sprite, false, .12, .12);
    this.entree = null; this.effets.debutVague(); this.annoncer(s.fiche.annonce, 250);
  }

  /* Le boss s'évapore : tout ce qu'il avait appelé disparaît avec lui */
  vaincreBoss(s) {
    for (const o of this.spectres) if (o !== s) { o.vie = 0; o.parti = true; this.effets.dissiper(o); o.carotte?.destroy(); o.fil?.destroy(); }
    for (const g of this.encres) g.vie = 0;
    for (const f of this.flaques) f.image.destroy();
    this.flaques = [];
    s.fiche.ranger?.(s);
    this.nettoyer();
    this.cafe.vider();
    if (this.fin) return;
    for (const t of this.tirs) t.detruire();
    this.tirs = [];
    this.effets.megaImpact(s.x, s.y - 120); NM.sons.jouer('ultime_choc'); NM.sons.musique(null);
    /* Une copie du boss reste en scène le temps de la cinématique */
    const P = NM.PROF, l = NM.ecran.l;
    const corps = this.add.image(s.x, s.y - 4, s.sprite.texture.key).setOrigin(.5, .9).setScale(s.fiche.echelle).setDepth(s.y);
    const noir = this.add.rectangle(0, 0, NM.L, NM.H, 0x0a0420, 0).setOrigin(0).setDepth(P.sol + 2);
    const bandes = [[-300, 0], [NM.H + 300, 1]].map(([y, o]) => this.add.rectangle(l / 2, y, l * 2, 300, 0x05030c).setOrigin(.5, o).setScrollFactor(0).setDepth(P.ecran + 1));
    this.triomphe = { fiche: s.fiche.triomphe, t: 0, etape: 0, eclat: 0, fusee: 0, x: s.x, y: s.y, corps, noir, bandes, textes: [] };
    if (NM.tactile) { this.cameras.main.stopFollow(); this.cameras.main.pan(s.x, s.y - 150, 500, 'Sine.easeInOut'); }
  }

  /* Le boss est battu : il se fissure, explose, sa note est corrigée et le chat fête ça */
  jouerTriomphe(dt) {
    const m = this.triomphe, l = NM.ecran.l, P = NM.PROF, hasard = Phaser.Math.Between;
    this.chat.maj(dt, { x: 0, y: 0 });
    /* Le dernier boss dit sa dernière réplique avant d'exploser */
    if (m.fiche.mots && !m.parle) {
      if (m.avant === undefined) {
        m.avant = 0; NM.sons.jouer(m.fiche.voix);
        m.dernier = NM.texte(this, l / 2, 250, m.fiche.mots, '#ffffff', 14, 1).setDepth(P.ecran + 3).setScrollFactor(0);
        m.dernier.setScale(Math.min(5, l * .7 / m.dernier.width));
      }
      const u = m.avant += dt, ouvert = Math.min(1, u / .4);
      m.noir.setAlpha(.6 * ouvert); m.bandes[0].y = -300 + 120 * ouvert; m.bandes[1].y = NM.H + 300 - 120 * ouvert;
      m.corps.setPosition(m.x + hasard(-5, 5), m.y - 4);
      m.dernier.setText(m.fiche.mots.slice(0, Math.floor((u - .2) * 7)));
      if (u < 4.3) return;
      m.parle = true; m.t = .4; m.dernier.destroy();
    }
    const t = m.t += dt;
    const ouvert = Math.min(1, t / .4) * Math.min(1, Math.max(0, (6.2 - t) / .4));
    m.noir.setAlpha(.6 * ouvert);
    m.bandes[0].y = -300 + 120 * ouvert; m.bandes[1].y = NM.H + 300 - 120 * ouvert;
    const texte = (mot, x, y, couleur, taille, duree = 220) => {
      const o = NM.texte(this, x, y, mot, couleur, 16, 1).setDepth(P.ecran + 3).setScrollFactor(0);
      this.tweens.add({ targets: o, scale: Math.min(taille, l * .85 / o.width), duration: duree, ease: 'Back.easeOut' }); m.textes.push(o);
      return o;
    };
    /* Il tremble, clignote et des explosions le secouent, de plus en plus vite */
    if (t < 2.4) {
      m.corps.setPosition(m.x + hasard(-14, 14) * t / 2, m.y - 4 + hasard(-6, 6) - 40 * t / 2.4);
      if (Math.floor(t * (6 + 8 * t)) % 2) m.corps.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL); else m.corps.setTint(0xffffff).setTintMode(Phaser.TintModes.MULTIPLY);
      if ((m.eclat -= dt) <= 0) {
        m.eclat = .34 - .1 * t;
        const x = m.x + hasard(-130, 130), y = m.y - hasard(30, 300);
        this.effets.impact(x, y, 1.6); this.effets.halo(x, y, hasard(0, 1) ? 0xffa040 : 0xffffff, 3, 260, 1); NM.sons.jouer('special_choc'); this.cameras.main.shake(140, .008);
      }
    }
    if (m.etape === 0 && t >= 2.4) {
      m.etape = 1;
      this.effets.megaImpact(m.x, m.y - 150); NM.sons.jouer('ultime_choc'); NM.sons.jouer('boss'); this.cameras.main.shake(900, .03, true);
      this.effets.explosion(m.x, m.y, 320);
      for (let i = 0; i < 12; i++) this.effets.papiers.explode(14, m.x + hasard(-260, 260), m.y - hasard(0, 320));
      /* La grande explosion : l'écran blanchit et tout saute */
      if (m.fiche.grand) {
        this.cameras.main.flash(1100, 255, 250, 225); this.cameras.main.shake(2000, .04, true);
        for (let i = 0; i < 14; i++) this.time.delayedCall(i * 90, () => { this.effets.explosion(m.x + hasard(-650, 650), m.y - hasard(-150, 450), hasard(180, 330)); NM.sons.jouer('boum'); });
      }
      /* Il rétrécit en tourbillonnant jusqu'à disparaître */
      this.tweens.add({ targets: m.corps, scale: 0, angle: 1080, y: m.y - 320, duration: 900, ease: 'Cubic.easeIn', onComplete: () => this.effets.halo(m.x, m.y - 320, 0xffffff, 8, 500, 1) });
    }
    /* Son zéro est barré, et le dormeur récolte un 20 sur 20 */
    if (m.etape === 1 && t >= 3.3) {
      m.etape = 2; NM.sons.jouer('impact');
      m.note = texte(m.fiche.avant, l / 2, 560, '#ff3040', 14, 160);
    }
    if (m.etape === 2 && t >= 3.8) {
      m.etape = 3; NM.sons.jouer('impact'); this.cameras.main.shake(200, .012);
      m.note.setText(m.fiche.apres).setColor('#5cff7a').setScale(20).setAngle(-10);
      m.note.setScale(Math.min(20, l * 1.1 / m.note.width));
      this.tweens.add({ targets: m.note, scale: Math.min(14, l * .8 / m.note.width), duration: 180, ease: 'Quad.easeIn' });
      this.effets.halo(m.x, m.y - 100, 0x5cff7a, 7, 700);
    }
    if (m.etape === 3 && t >= 4.3) {
      m.etape = 4; NM.sons.jouer('fanfare_boss');
      texte('BOSS VAINCU !', l / 2, 270, '#ffe066', 8);
      this.tweens.add({ targets: this.chat.sprite, y: '-=90', duration: 220, yoyo: true, repeat: 3, ease: 'Quad.easeOut' });
    }
    /* Feu d'artifice */
    if (t > 4.3 && t < 5.8 && (m.fusee -= dt) <= 0) {
      m.fusee = .16;
      const x = m.x + hasard(-520, 520), y = m.y - hasard(120, 460);
      this.effets.etincelles.explode(40, x, y); this.effets.halo(x, y, [0xff60d0, 0x60d0ff, 0xffe066, 0x5cff7a][hasard(0, 3)], 3.5, 500, 1);
      NM.sons.jouer('bonus');
    }
    for (const o of m.textes) o.setAlpha(Math.min(1, Math.max(0, (6.1 - t) / .3)));
    if (t < 6.2) return;
    for (const o of [m.corps, m.noir, ...m.bandes, ...m.textes]) o.destroy();
    if (NM.tactile) this.cameras.main.startFollow(this.chat.sprite, false, .12, .12);
    this.triomphe = null; this.boss = null;
    this.cloreScore(true);
    /* Chaque niveau repart de zéro : ni bonus, ni améliorations, ni jauge gardés du précédent */
    const suite = NM.partieNeuve();
    if (m.fiche.aube) return this.scene.start('Aube', { choix: this.choix, score: this.score, record: this.record, bilan: this.bilan });
    this.scene.start('Fierte', { choix: this.choix, score: this.score, record: this.record, bilan: this.bilan, texte: m.fiche.texte, suite });
  }

  /* La difficulté change le nombre de spectres */
  compter(n) { return Math.max(1, Math.round(n * this.difficulte.nombre)); }

  apparaitre(cle) {
    const libres = this.decor.apparitions.filter(p => p !== this.dernier && Math.hypot(p[0] - this.chat.x, p[1] - this.chat.y) > 320);
    const [x, y] = this.dernier = Phaser.Utils.Array.GetRandom(libres);
    const s = new NM.Spectre(this, cle, x, y);
    this.spectres.push(s); this.effets.apparaitre(s); NM.sons.jouer('spectre_apparait');
  }

  /* Les spectres ne s'empilent pas */
  ecarter(dt) {
    const l = this.spectres;
    for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) {
      if (l[i].fiche.boss || l[j].fiche.boss) continue;
      const dx = l[j].x - l[i].x, dy = l[j].y - l[i].y, d = Math.hypot(dx, dy) || 1, trop = (l[i].rayon + l[j].rayon) * .8 - d;
      if (trop > 0) { const f = Math.min(1, dt * 6) * trop / 2 / d; l[i].x -= dx * f; l[i].y -= dy * f; l[j].x += dx * f; l[j].y += dy * f; }
    }
  }

  /* Une place libre au bord du lit, la plus proche si possible */
  placeAuLit(s) {
    const prises = this.spectres.map(o => o.place), d = p => Math.hypot(p[0] - s.x, p[1] - s.y);
    const places = [...this.decor.lit.places].sort((a, b) => d(a) - d(b));
    return places.find(p => !prises.includes(p)) ?? places[0];
  }

  spectreProche(chat, portee) {
    let mieux = null, min = portee;
    for (const s of this.spectres) {
      if (!s.actif) continue;
      const d = Math.hypot(s.x - chat.x, s.y - chat.y) - s.rayon;
      if (d < min) { min = d; mieux = s; }
    }
    return mieux;
  }

  /* --- coups --- */
  /* Les bonus du chat s'appliquent à tous ses coups */
  adapter(coup) {
    /* Le géant frappe plus fort et plus loin, sans que ses griffes grossissent à l'écran */
    const g = this.chat.geant > 0 ? NM.GEANT : { degats: 1, portee: 1 };
    const f = this.chat.force('degats') * g.degats;
    return { ...coup, portee: coup.portee && coup.portee * this.chat.force('portee') * g.portee, degats: Math.round(coup.degats * f), degatsLoin: coup.degatsLoin && Math.round(coup.degatsLoin * f) };
  }

  /* Un numéro par coup ultime : le boss limite ce qu'un même ultime peut lui enlever */
  nouveauSort() { return ++this.sorts; }

  lancer(tir) {
    const c = this.adapter(tir.coup);
    this.tirs.push(new NM.Tir(this, { ...tir, coup: { ...c, adapte: true }, distance: tir.distance * this.chat.force('portee') }));
  }

  /* Un coup porté à tout ce qui se trouve dans un arc ou un cercle */
  frapper(coup) {
    const c = this.adapter(coup);
    const dans = (o, r) => {
      const dx = o.x - c.x, dy = o.y - c.y, d = Math.hypot(dx, dy);
      return d < c.portee + r && (d < 60 || Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(dy, dx) - c.angle)) <= c.ouverture);
    };
    let touches = 0;
    for (const s of this.spectres) {
      if (!s.actif || !dans(s, s.rayon)) continue;
      /* Un spectre intouchable ne remplit pas la jauge du coup ultime */
      if (!s.fiche.invulnerable?.(s)) touches++;
      /* Certains coups font plus mal au centre qu'au bord */
      const degats = c.degatsLoin && Math.hypot(s.x - c.x, s.y - c.y) > c.portee * .5 ? c.degatsLoin : c.degats;
      this.toucher(s, c, Math.atan2(s.y - c.y, s.x - c.x), degats);
    }
    this.nettoyer();
    for (const g of this.encres) if (dans(g, 14)) { g.vie = 0; this.effets.eclabousser(g.x, g.y - 50); }

    if (!c.ultime && !c.ecrase) this.chat.chargerUltime(touches);
    if (c.onde) this.effets.halo(c.x, c.y, 0xffa040, 7, 420);
    if (!touches && !c.onde) return;
    NM.sons.jouer('impact');
    this.gel = c.arret ?? .045 * c.force;
    if (!c.onde) this.effets.onde(c.x + Math.cos(c.angle) * 90, c.y + Math.sin(c.angle) * 90, c.force * .8);
    if (c.mot) { this.effets.secouer(c.force); this.effets.mot(c.x + Math.cos(c.angle) * 60 * !c.onde, c.y - 210, c.mot, c.force); }
  }

  /* Un coup porté à un seul spectre (projectile, ruée) */
  coupDirect(s, coup, angle) {
    const c = coup.adapte ? coup : this.adapter(coup);
    this.toucher(s, c, angle, c.degats);
    if (!c.ultime && !s.fiche.invulnerable?.(s)) this.chat.chargerUltime(1);
    NM.sons.jouer('impact');
    this.gel = c.arret ?? .03 * c.force;
    if (c.mot) { this.effets.secouer(c.force); this.effets.mot(s.x, s.y - 210, c.mot, c.force); }
  }

  toucher(s, c, a, degats) {
    const feu = Math.max(this.chat.niveaux.griffes ?? 0, c.feu ?? 0);
    degats = s.encaisser(degats, c);
    if (c.etourdi && !s.fiche.boss) s.etourdi = c.etourdi;
    s.eclat = s.fiche.sansEclat?.(s) ? 0 : .12; s.recul(Math.cos(a) * c.recul, Math.sin(a) * c.recul);
    if (feu) Object.assign(s, { feu, resteFeu: 2, tic: .5 });
    if (s.etat !== 'plane' && !s.fiche.boss && (!s.fiche.tenace || c.force >= 1.5)) { s.etat = 'plane'; s.minuteur = 1.5; }
    this.effets.impact(s.x - Math.cos(a) * 20, s.y - 60, c.force); if (degats) this.effets.degats(s.x, s.y - 130, degats, c.force > 1.2);
    if (s.vie <= 0 && !s.parti) this.vaincre(s);
  }

  /* Retire les spectres vaincus */
  nettoyer() { this.spectres = this.spectres.filter(s => s.vie > 0 || s.detruire()); }

  /* Fige tous les spectres présents, même ceux qui sont en train d'apparaître */
  figer(duree) { for (const s of this.spectres) { s.naissance = Math.min(s.naissance, 0); s.etourdi = Math.max(s.etourdi ?? 0, duree); } }

  vaincre(s) {
    s.parti = true; this.effets.dissiper(s); NM.sons.jouer('spectre_vaincu');
    this.marquer(s);
    s.fiche.mourir?.(s, this);
    if (s.fiche.boss) this.vaincreBoss(s); else this.laisserBonus(s);
  }

  /* --- score --- */
  marquer(s) {
    const S = NM.score, facteur = S.FACTEURS[this.choix.difficulte ?? 1];
    this.suiteCombo = this.tempsCombo > 0 ? this.suiteCombo + 1 : 1; this.tempsCombo = S.DELAI;
    const combo = Math.min(S.MAX, this.suiteCombo), points = Math.round((s.fiche.boss ? S.BOSS : S.SPECTRE * combo) * facteur);
    this.score += points;
    const t = NM.texte(this, s.x, s.y - 190, combo > 1 && !s.fiche.boss ? `+${points}  x${combo}` : `+${points}`, combo > 2 ? '#ff90e0' : '#ffe066', 12, 2.4).setDepth(NM.PROF.textes);
    this.effets.ephemere(t, { y: s.y - 290, alpha: 0 }, 900, 'Quad.easeIn');
  }

  /* Une pièce nettoyée sans un coup reçu rapporte gros */
  saluerSansFaute() {
    if (this.coupsPiece) return;
    const S = NM.score, points = Math.round(S.SANS_FAUTE * S.FACTEURS[this.choix.difficulte ?? 1]);
    this.score += points; this.annoncer(`Sans une égratignure ! +${points}`, 420);
  }

  /* À la fin d'une partie : en cas de victoire, la vitesse, les cœurs et le sommeil qui restent comptent aussi */
  cloreScore(victoire) {
    const S = NM.score, f = S.FACTEURS[this.choix.difficulte ?? 1], lignes = [['Combat', this.score]];
    if (victoire) {
      if (!this.coupsPiece) lignes.push(['Boss sans faute', Math.round(S.SANS_FAUTE * f)]);
      lignes.push([`Vitesse (${S.duree(this.temps)})`, Math.round(Math.max(0, S.TEMPS_MAX - this.temps) * S.SECONDE * f)],
        ['Cœurs restants', Math.round(this.chat.vie * S.COEUR * f)]);
      if (this.monde.dormeur !== false) lignes.push(['Sommeil', Math.round(this.sommeil * S.SOMMEIL * f)]);
    }
    this.score = lignes.reduce((t, l) => t + l[1], 0);
    this.record = S.noter(this.score);
    this.bilan = { score: this.score, lignes, coups: this.coups, temps: this.temps, mention: S.mention(victoire, this.coups) };
  }


  /* Les spectres touchés par les Griffes de feu brûlent deux secondes. Une nouvelle baffe relance les flammes. */
  consumer(dt) {
    for (const s of this.spectres) {
      if (!(s.resteFeu > 0)) continue;
      if (s.fiche.invulnerable?.(s)) { s.resteFeu = 0; continue; }
      s.resteFeu -= dt; s.tic -= dt; s.fumee = (s.fumee ?? 0) - dt;
      if (s.fumee <= 0) { s.fumee = .05; this.effets.bruler(s, s.feu); }
      if (s.tic > 0) continue;
      s.tic += .5; const mal = s.feu * NM.bonus.griffes.effet.brulure;
      s.vie -= mal; this.effets.degats(s.x, s.y - 130, Math.ceil(mal), false);
      if (s.vie <= 0) this.vaincre(s);
    }
    this.nettoyer();
  }

  /* --- bonus --- */
  /* Un spectre sur quatre environ en laisse un, et jamais plus de trois d'affilée sans rien */
  laisserBonus(s) {
    if (++this.sansBonus < 4 && Math.random() > .25) return;
    const c = this.chat, possibles = Object.entries(NM.bonus).filter(([cle, f]) => f.effet.soin ? c.vie < c.vieMax : (c.niveaux[cle] ?? 0) < f.max);
    if (!possibles.length) return;
    /* Le cœur sort plus souvent quand le chat va mal */
    const poids = ([, f]) => f.effet.soin && c.vie <= c.vieMax / 2 ? f.poids * 3 : f.poids;
    let tirage = Math.random() * possibles.reduce((t, p) => t + poids(p), 0);
    const [cle] = possibles.find(p => (tirage -= poids(p)) < 0) ?? possibles[0];
    this.sansBonus = 0;
    this.bonus.push(new NM.Bonus(this, cle, ...this.solLibre(s.x, s.y)));
  }

  /* Le point le plus proche où le chat peut marcher, pour qu'aucun bonus ne tombe dans un meuble */
  solLibre(x, y) {
    const { limites: l } = this.decor, { obstacles } = this;
    const libre = (a, b) => a > l.x0 + 40 && a < l.x1 - 40 && b > l.y0 + 5 && b < l.y1 - 5 && !obstacles.some(([x0, y0, x1, y1]) => a > x0 - 30 && a < x1 + 30 && b > y0 - 15 && b < y1 + 22);
    for (let r = 0; r < 500; r += 20) for (let i = 0; i < 16; i++) { const a = x + Math.cos(i * .3927) * r, b = y + Math.sin(i * .3927) * r; if (libre(a, b)) return [a, b]; }
    return [this.decor.depart.x, this.decor.depart.y];
  }

  prendreBonus(b) {
    const c = this.chat, f = b.fiche;
    if (f.effet.soin) c.vie = Math.min(c.vieMax, c.vie + f.effet.soin);
    else c.niveaux[b.cle] = Math.min(f.max, (c.niveaux[b.cle] ?? 0) + 1);
    if (f.effet.special && c.fiche.special) c.recharge = c.fiche.special.recharge;
    this.gel = .09; NM.sons.jouer('bonus'); this.effets.ramasser(c, f);
  }

  /* Les meubles décollent du sol, l'un après l'autre en s'éloignant du choc. Le lit ne bouge pas. */
  sauterMeubles(x, y) {
    for (const [nom, i] of Object.entries(this.meubles)) {
      if (nom === this.decor.cible) continue;
      const d = Math.hypot(i.x + i.displayWidth / 2 - x, i.y + i.displayHeight - y), y0 = i.y0;
      this.tweens.killTweensOf(i); i.y = y0;
      this.tweens.add({ targets: i, y: y0 - Math.max(8, 46 - d * .03), delay: d * .12, duration: 110, yoyo: true, ease: 'Quad.easeOut' });
    }
  }

  tirer(x, y, angle, genre) { this.encres.push(new NM.Encre(this, x, y, angle, genre)); NM.sons.jouer(genre?.son ?? 'encre'); }

  /* Les flaques au sol : collantes (plaque dentaire), toiles d'araignée, ou eau de la serpillière */
  poser(x, y, image, vie, eau = false) {
    if (this.flaques.length >= 11) this.flaques.shift().image.destroy();
    this.flaques.push({ x, y, vie, eau, image: image.setDepth(NM.PROF.effetsSol) });
  }

  coller(x, y) { this.poser(x, y, this.add.ellipse(x, y, 190, 110, 0x9cb020, .75).setStrokeStyle(6, 0xd8e860, .8), 7); }
  mouiller(x, y) { this.poser(x, y, this.add.ellipse(x, y, 190, 110, 0x3090e0, .7).setStrokeStyle(6, 0xa0e0ff, .9), 8, true); }
  tisser(x, y) {
    const g = this.add.graphics({ x, y }).lineStyle(4, 0xeef6ff, .9);
    for (let i = 0; i < 8; i++) g.lineBetween(0, 0, Math.cos(i * .785) * 100, Math.sin(i * .785) * 58);
    for (const r of [.35, .65, .95]) g.strokeEllipse(0, 0, 200 * r, 116 * r);
    this.poser(x, y, g, 5);
  }

  surFlaque(f, x, y) { return Math.hypot(x - f.x, (y - f.y) * 1.7) < 100; }

  /* 1 sur sol propre, moins dans une flaque, bien moins englué */
  adherence(x, y) { return this.englue > 0 ? .3 : this.flaques.some(f => this.surFlaque(f, x, y)) ? .5 : 1; }

  /* La toile attrape le chat, sans le blesser. Un dash en cours passe au travers. */
  engluer() {
    if (this.fin || this.chat.action?.intouchable || this.chat.geant > 0) return false;
    this.englue = 1.8; NM.sons.jouer('englue'); this.chat.tasser(1.2, .8);
    this.effets.mot(this.chat.x, this.chat.y - 190, 'ENGLUÉ !', 1);
    return true;
  }

  depetrer(dt) {
    const c = this.chat;
    this.englue = c.action?.intouchable ? 0 : Math.max(0, this.englue - dt);
    if (this.englue > 0) {
      if (!this.filet) {
        this.filet = this.add.graphics().lineStyle(5, 0xeef6ff, .85);
        for (let i = 0; i < 4; i++) this.filet.lineBetween(Math.cos(i * .785) * -70, Math.sin(i * .785) * -70, Math.cos(i * .785) * 70, Math.sin(i * .785) * 70);
        this.filet.strokeCircle(0, 0, 34).strokeCircle(0, 0, 58);
      }
      this.filet.setPosition(c.x, c.y - 55).setDepth(c.y + 1);
    } else if (this.filet) { this.filet.destroy(); this.filet = null; }
  }

  /* L'eau vide les deux jauges ; au bout de deux secondes les pattes dedans, elle coûte un cœur */
  tremper(dt) {
    const c = this.chat, f = c.hauteur < 40 && !c.action?.intouchable && c.geant <= 0 && this.flaques.find(f => f.eau && this.surFlaque(f, c.x, c.y));
    if (!f || this.fin) { this.trempe = Math.max(0, this.trempe - dt); this.goutte = 0; return; }
    if (c.fiche.special) c.recharge = Math.max(0, c.recharge - dt * 4);
    if (c.fiche.ultime) c.jauge = Math.max(0, c.jauge - dt * c.fiche.ultime.touches * .12);
    if ((this.goutte -= dt) <= 0) {
      this.goutte = .6; NM.sons.jouer('plouf'); this.effets.eclabousser(c.x, c.y - 10);
      this.effets.ephemere(NM.texte(this, c.x, c.y - 170, '- énergie', '#6fd6ff', 11, 2.4).setDepth(NM.PROF.textes), { y: c.y - 230, alpha: 0 }, 550);
    }
    if ((this.trempe += dt) >= 2) { this.trempe = 0; this.blesserChat(f.x, f.y); }
  }

  blesserChat(x, y) {
    if (this.fin || this.triomphe || !this.chat.blesser(x, y)) return false;
    this.coups++; this.coupsPiece++; this.score = Math.max(0, this.score - NM.score.COUP); this.suiteCombo = 0; this.tempsCombo = 0;
    NM.sons.jouer('coup_recu'); this.gel = .08; this.effets.secouer(1.4); this.effets.halo(this.chat.x, this.chat.y - 50, 0xff3050, 2.5, 300);
    if (this.chat.vie <= 0) { NM.sons.jouer('chat_ko'); this.finir('defaite', 'Bouboule est K.O.'.replace('Bouboule', this.chat.fiche.nom)); }
    return true;
  }

  troubler(n) {
    n = Math.round(n * (this.piece.fragilite ?? 1) * this.difficulte.sommeil * (this.partie.calme ? .7 : 1) * 10) / 10;
    if (this.fin || this.decor.sansDormeur) return;
    this.sommeil = Math.max(0, this.sommeil - n); NM.sons.jouer('dormeur_touche');
    this.tweens.killTweensOf(this.lit); this.lit.x = this.litX;
    this.tweens.add({ targets: this.lit, x: this.litX + 7, duration: 45, yoyo: true, repeat: 2 });
    this.effets.halo(this.decor.lit.x, this.decor.lit.y + 90, 0xff4060, 3, 350, .55);
    if (this.sommeil <= 0) this.finir('defaite', "Le dormeur s'est réveillé !");
  }

  annoncer(texte, y = 300) {
    const t = NM.texte(this, NM.ecran.l / 2, y, texte, '#ffe066', 16, 1).setDepth(NM.PROF.ecran).setScrollFactor(0);
    this.tweens.chain({ targets: t, tweens: [{ scale: Math.min(5, NM.ecran.l * .92 / t.width), duration: 180, ease: 'Back.easeOut' }, { alpha: 0, delay: 800, duration: 300 }], onComplete: () => t.destroy() });
  }

  finir(fin, texte) { if (this.fin) return; this.cloreScore(fin === 'victoire'); this.fin = fin; this.texteFin = texte; NM.sons.jouer(fin); }
};
