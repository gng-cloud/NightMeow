/* Un chat en jeu. Il ne connaît que sa fiche (src/chats/...), jamais un chat précis. */
NM.Chat = class {
  constructor(combat, cle, x, y) {
    const f = NM.chats[cle];
    Object.assign(this, { combat, cle, fiche: f, x, y, vie: f.vie, angle: Math.PI / 2, dir: 'bas', hauteur: 0, image: null, action: null, coup: 0, resteSuite: 0, enchaine: false, recharge: f.special?.recharge ?? 0, repit: 0, attenteEsquive: 0, vieMax: f.vie, dashs: f.esquive.charges ?? 1, ronron: 1, charges: f.esquive.charges ?? 1, recharged: 0, px: 0, py: 0, vx: 0, vy: 0, temps: 0, sx: 1, sy: 1, eclat: 0, niveaux: {}, options: {}, trace: 0, jauge: 0 });
    /* Les pouvoirs offerts à ce niveau, dans l'ordre reçu. Ils arrivent prêts dans chaque salle. */
    this.pouvoirs = new Set(NM.pouvoirsDe(cle, combat.choix.monde).map(p => p.cle));
    this.actifs = [...this.pouvoirs].filter(p => NM.ACTIFS[p]).map(cle => ({ cle, reste: 0, charge: NM.ACTIFS[cle].recharge }));
    Object.assign(this, { taille: 1, pas: 0 });
    this.ombre = combat.add.image(x, y, 'ombre').setScale(2.6).setDepth(NM.PROF.sol + 1);
    this.sprite = combat.add.image(x, y, `${cle}-bas-repos-0`).setOrigin(...f.origine);
  }

  /* Déplacement avec arrêt contre les murs et les meubles, axe par axe pour glisser le long */
  avancer(dx, dy) {
    const { limites: l } = this.combat.decor, { obstacles } = this.combat, r = this.fiche.rayon * .7;
    const libre = (x, y) => !obstacles.some(([x0, y0, x1, y1]) => x > x0 - r && x < x1 + r && y > y0 - r * .4 && y < y1 + r * .5);
    const nx = Phaser.Math.Clamp(this.x + dx, l.x0 + r, l.x1 - r), ny = Phaser.Math.Clamp(this.y + dy, l.y0, l.y1);
    if (libre(nx, this.y)) this.x = nx;
    if (libre(this.x, ny)) this.y = ny;
  }

  /* Multiplicateur donné par les bonus ramassés : 1 sans bonus */
  force(effet) {
    let m = 1;
    for (const [cle, n] of Object.entries(this.niveaux)) m += (NM.bonus[cle].effet[effet] ?? 0) * n;
    return m;
  }

  /* Les pouvoirs ramassés tournent autour du chat, comme les options d'un shoot'em up, et ceux qui changent sa course laissent une traînée */
  montrerPouvoirs(dt) {
    const cles = Object.keys(this.niveaux), effets = this.combat.effets;
    cles.forEach((cle, i) => {
      const o = this.options[cle] ??= this.combat.add.image(0, 0, 'bonus-' + cle), a = this.temps * 2.4 + i / cles.length * 6.283, s = Math.sin(a);
      o.setPosition(this.x + Math.cos(a) * 105, this.y - 50 - this.hauteur + s * 38).setScale(1.6 + .3 * this.niveaux[cle]).setDepth(this.y + (s > 0 ? 1 : -1)).setVisible(this.vie > 0);
    });
    this.trace -= dt;
    if (this.force('vitesse') > 1 && this.image?.[0] === 'marche' && !this.action && this.trace <= 0) { this.trace = .07; effets.trainee(this.sprite, NM.bonus.croquettes.couleur); }
  }

  tasser(sx, sy) { this.sx = sx; this.sy = sy; }

  orienter(a) {
    this.angle = a;
    const c = Math.cos(a), s = Math.sin(a);
    this.dir = Math.abs(c) >= Math.abs(s) - .01 ? (c >= 0 ? 'droite' : 'gauche') : (s > 0 ? 'bas' : 'haut');
  }

  attaquer(n) {
    const c = this.fiche.simple.coups[n], proche = this.combat.spectreProche(this, c.portee * this.force('portee') + 70);
    if (proche) this.orienter(Math.atan2(proche.y - this.y, proche.x - this.x));
    this.coup = n; this.enchaine = false;
    const simple = this.fiche.simple;
    NM.sons.jouer(simple.son ?? 'baffe');
    let t = 0, porte = false;
    return {
      maj: (dt, e) => {
        t += dt;
        if (e.attaque) this.enchaine = true;
        const elan = (simple.elan ?? 340) * Math.max(0, 1 - t / c.duree), v = simple.marche ? this.fiche.vitesse * simple.marche : 110;
        this.avancer((Math.cos(this.angle) * elan + e.x * v) * dt, (Math.sin(this.angle) * elan + e.y * v) * dt);
        const u = t - c.elan;
        this.image = ['attaque', u < 0 ? 0 : u < .05 ? 1 : u < .12 ? 2 : 3];
        if (u >= 0 && !porte) {
          porte = true;
          /* Un chat qui attaque à distance fournit `porter` ; les autres griffent devant eux */
          if (simple.porter) simple.porter(this.combat, this, c, n);
          else {
            this.combat.effets.griffure(this, c.force * this.force('portee'), n % 2 === 1, this.niveaux.griffes);
            this.combat.frapper({ x: this.x, y: this.y, angle: this.angle, ...c });
          }
        }
        return t >= c.duree;
      },
      fin: () => {
        const suivant = (n + 1) % this.fiche.simple.coups.length;
        if (this.enchaine) return this.attaquer(suivant);
        this.coup = suivant; this.resteSuite = this.fiche.simple.suite;
        return null;
      },
    };
  }

  /* Dash : traverse les spectres et l'encre sans être touché, et interrompt une baffe en cours */
  esquiver(e) {
    const f = this.fiche.esquive, effets = this.combat.effets;
    if (Math.hypot(e.x, e.y) > .15) this.orienter(Math.atan2(e.y, e.x));
    const a = this.angle;
    let t = 0, trace = 0;
    if (this.charges === this.dashs) this.recharged = f.duree + f.recharge;
    this.charges--; this.attenteEsquive = f.duree + .05; this.tasser(1.35, .75);
    effets.poudre(this.x, this.y, 7); NM.sons.jouer('esquive');
    return {
      intouchable: true,
      maj: dt => {
        t += dt; trace -= dt;
        this.avancer(Math.cos(a) * f.vitesse * dt, Math.sin(a) * f.vitesse * dt);
        this.image = ['marche', 2];
        if (trace <= 0) { trace = .035; effets.trainee(this.sprite, 0x90c8ff); }
        return t >= f.duree;
      },
    };
  }

  ultimePret() { return !!this.fiche.ultime && this.jauge >= this.fiche.ultime.touches; }

  /* La jauge du coup ultime monte à chaque spectre touché */
  chargerUltime(n) {
    if (!this.fiche.ultime || !n || this.ultimePret()) return;
    this.jauge = Math.min(this.fiche.ultime.touches, this.jauge + n * this.ronron);
    if (this.ultimePret()) { NM.sons.jouer('ultime_pret'); this.combat.effets.halo(this.x, this.y - 50, 0xff60d0, 6, 700, 1); }
  }

  specialPret() { return this.fiche.special && this.recharge >= this.fiche.special.recharge; }

  /* Secondes qui restent à un pouvoir en cours, 0 sinon */
  reste(cle) { return Math.max(0, this.actifs.find(p => p.cle === cle)?.reste ?? 0); }

  get geant() { return this.reste('geant'); }

  pouvoirPret(p) { return p.reste <= 0 && p.charge >= NM.ACTIFS[p.cle].recharge; }

  declencher(p) {
    const effets = this.combat.effets;
    p.reste = NM.ACTIFS[p.cle].duree; p.charge = 0;
    const annonce = {
      cafe: ['CAFÉ EN FEU !', 0xff7a20, 'miaou_plume'], chercheuses: ['CHERCHEUSES !', 0xff60a0, 'diva_pelote'],
      onde: ['ONDE DE CHOC !', 0xffc040, 'miaou_bouboule'], double: ['DOUBLE PELOTE !', 0xff60a0, 'diva_pelote'], dash: ['DASH EN FEU !', 0xff7a20, 'miaou_plume'],
    }[p.cle];
    /* Un pouvoir qui agit d'un coup est décrit dans la fiche du chat */
    this.fiche.pouvoir?.(this.combat, this, p.cle);
    NM.sons.jouer('pouvoir_' + p.cle);
    if (p.cle === 'dash') this.action = this.rueeDeFeu();
    if (annonce) {
      const [mot, couleur, son] = annonce;
      effets.mot(this.x, this.y - 190, mot, 1); effets.halo(this.x, this.y - 50, couleur, 4, 500, .9); NM.sons.jouer(son);
      return;
    }
    this.pas = .25; this.tasser(.6, 1.4);
    effets.mot(this.x, this.y - 330, 'CHAT-OURS !', 1.5); effets.halo(this.x, this.y - 90, 0xffc040, 8, 700, 1); effets.onde(this.x, this.y, 2);
    NM.sons.jouer('ultime'); NM.sons.jouer('grognement');
  }

  /* Le dash enflammé, tout seul dès l'appui : il file partout dans l'écran à toute vitesse, d'un spectre à l'autre et
     d'un bout à l'autre de la pièce, et enflamme tout ce qu'il touche. Un même spectre n'est frappé que trois fois. */
  rueeDeFeu() {
    const VITESSE = 2700, c = this.combat, duree = NM.ACTIFS.dash.duree, brules = new Set(), coups = new Map();
    let t = 0, etape = 0, reste = 0, trace = 0;
    const viser = () => {
      const l = c.decor.limites, v = c.cameras.main.worldView, x0 = Math.max(l.x0, v.x + 60), x1 = Math.min(l.x1, v.right - 60);
      /* Une course sur deux va sur un spectre et le dépasse, l'autre traverse la pièce */
      const proies = c.spectres.filter(s => s.actif && (coups.get(s) ?? 0) < 3), s = etape % 2 === 0 && Phaser.Utils.Array.GetRandom(proies);
      let x, y, essais = 0;
      if (s) ({ x, y } = s);
      else do { x = Phaser.Math.Between(x0, x1); y = Phaser.Math.Between(l.y0, l.y1); } while (Math.hypot(x - this.x, y - this.y) < 600 && ++essais < 8);
      etape++; brules.clear();
      this.orienter(Math.atan2(y - this.y, x - this.x));
      reste = (Math.hypot(x - this.x, y - this.y) + (s ? 160 : 0)) / VITESSE;
      this.tasser(1.5, .7); NM.sons.jouer('course_feu'); c.effets.halo(this.x, this.y - 50, 0xff7a20, 3.5, 250, .9);
    };
    return {
      intouchable: true,
      maj: dt => {
        t += dt; trace -= dt; this.image = ['marche', 2];
        if (reste <= 0) viser();
        reste -= dt;
        this.avancer(Math.cos(this.angle) * VITESSE * dt, Math.sin(this.angle) * VITESSE * dt);
        if (trace <= 0) { trace = .018; c.effets.trainee(this.sprite, 0xff7a20); }
        c.effets.flammes[1].explode(5, this.x, this.y - 40);
        this.embraser(brules, coups);
        if (t < duree) return false;
        this.repit = .8; this.tasser(1.4, .6); c.effets.poudre(this.x, this.y, 14);
        return true;
      },
    };
  }

  /* Il laisse du feu au sol et brûle au passage tout spectre traversé, une fois par course */
  embraser(brules, coups) {
    const c = this.combat;
    c.cafe.semer(this.x, this.y);
    for (const s of [...c.spectres]) {
      if (!s.actif || brules.has(s) || (coups.get(s) ?? 0) >= 3 || Math.hypot(s.x - this.x, s.y - this.y) > s.rayon + 75) continue;
      brules.add(s); coups.set(s, (coups.get(s) ?? 0) + 1);
      c.coupDirect(s, { degats: 22, recul: 250, force: 1, feu: 1, arret: 0 }, this.angle);
    }
    c.nettoyer();
  }

  /* La durée de chaque pouvoir s'écoule, puis il se recharge. Le géant, lui, écrase tout ce qui se trouve sous lui, plus fort quand il marche. */
  animerPouvoir(dt) {
    const c = this.combat;
    for (const p of this.actifs) {
      const a = NM.ACTIFS[p.cle];
      if (p.reste <= 0) { p.charge = Math.min(a.recharge, p.charge + dt); if (this.pouvoirPret(p) && !p.annonce) NM.sons.jouer('special_pret'); p.annonce = this.pouvoirPret(p); }
      /* « Double pelote » : elle lance toute seule tant que le pouvoir dure */
      else if (p.cle === 'double' && (this.cadence = (this.cadence ?? 0) - dt) <= 0 && p.reste > dt) { p.reste -= dt; this.cadence = .15; this.fiche.salve?.(c, this); }
      else if ((p.reste -= dt) <= 0) { if (p.cle === 'geant') { this.tasser(1.4, .6); c.effets.poudre(this.x, this.y, 14); } }
      else if (p.cle === 'geant' && (this.pas -= dt) <= 0) {
        const marche = Math.hypot(this.vx, this.vy) > 60;
        this.pas = .34;
        c.frapper({ x: this.x, y: this.y, angle: this.angle, portee: 120, ouverture: Math.PI, degats: marche ? 18 : 10, recul: 750, force: 1.2, etourdi: .4, arret: 0, ecrase: true });
        /* Il aplatit aussi les flaques et les toiles */
        c.flaques = c.flaques.filter(f => Math.hypot(this.x - f.x, this.y - f.y) > 170 || f.image.destroy());
        if (marche) { c.effets.poudre(this.x, this.y, 6); c.effets.secouer(.4); c.sauterMeubles(this.x, this.y); NM.sons.jouer('boum'); }
      }
    }
    this.taille += ((this.geant > 0 ? NM.GEANT.taille : 1) - this.taille) * Math.min(1, dt * 12);
  }

  blesser(x, y) {
    if (this.geant > 0 || this.repit > 0 || this.action?.intouchable || this.vie <= 0) return false;
    this.vie--; this.repit = 1.1; this.eclat = .14; this.action = null; this.tasser(1.25, .75);
    const a = Math.atan2(this.y - y, this.x - x);
    this.px = Math.cos(a) * 620; this.py = Math.sin(a) * 620;
    return true;
  }

  maj(dt, e) {
    this.temps += dt; this.repit -= dt; this.attenteEsquive -= dt; this.eclat -= dt; this.resteSuite -= dt; this.image = null;
    const x0 = this.x, y0 = this.y, esquive = this.fiche.esquive;
    /* Les dashs reviennent un par un */
    if (this.charges < this.dashs && (this.recharged -= dt) <= 0) { this.charges++; this.recharged = esquive.recharge; }
    if (this.vie > 0) {
      const avant = this.recharge;
      if (this.fiche.special) this.recharge = Math.min(this.fiche.special.recharge, this.recharge + dt * this.force('recharge'));
      if (avant < this.recharge && this.specialPret()) NM.sons.jouer('special_pret');
      if (!this.action?.intouchable && e.ultime && this.ultimePret()) {
        this.jauge = 0; this.action = this.fiche.ultime.lancer(this.combat, this); NM.sons.jouer(this.fiche.ultime.son ?? 'ultime');
      } else if (!this.action?.intouchable && e.special && this.specialPret()) {
        this.recharge = 0; this.action = this.fiche.special.lancer(this.combat, this); NM.sons.jouer(this.fiche.special.son ?? 'special');
      } else if (!this.action?.intouchable && e.esquive && this.attenteEsquive <= 0 && this.charges > 0) this.action = this.esquiver(e);
      else if (!this.action && e.attaque) this.action = this.attaquer(this.resteSuite > 0 ? this.coup : 0);

      /* F ou LB : le premier pouvoir ; G ou RB : le second (le premier tant qu'il n'y en a qu'un) */
      const voulu = e.pouvoir2 ? this.actifs[1] ?? this.actifs[0] : e.pouvoir ? this.actifs[0] : null;
      if (voulu && this.pouvoirPret(voulu) && !this.action?.intouchable) this.declencher(voulu);

      const bouge = Math.hypot(e.x, e.y) > .15;
      if (this.action) {
        const a = this.action;
        if (a.maj(dt, e) && this.action === a) this.action = a.fin?.() ?? null;
      } else if (bouge) {
        this.orienter(Math.atan2(e.y, e.x));
        const v = this.fiche.vitesse * this.force('vitesse') * this.combat.adherence(this.x, this.y) * dt;
        this.avancer(e.x * v, e.y * v);
        this.image = ['marche', Math.floor(this.temps * 13) % 8];
      }
    }
    this.avancer(this.px * dt, this.py * dt);
    /* Vitesse réelle, que les spectres utilisent pour viser devant lui */
    if (dt > 0) { this.vx = (this.x - x0) / dt; this.vy = (this.y - y0) / dt; }
    if (this.vie > 0) this.animerPouvoir(dt);
    const f = Math.exp(-9 * dt); this.px *= f; this.py *= f;
    const g = Math.exp(-11 * dt); this.sx = 1 + (this.sx - 1) * g; this.sy = 1 + (this.sy - 1) * g;
    this.afficher(); this.montrerPouvoirs(dt);
  }

  afficher() {
    const [anim, n] = this.image ?? ['repos', Math.floor(this.temps * 6) % 8], cote = this.dir === 'gauche' || this.dir === 'droite';
    const e = this.fiche.echelle * this.taille, s = this.sprite;
    s.setTexture(`${this.cle}-${this.geant > 0 ? this.fiche.formeGeante ?? '' : ''}${cote ? 'cote' : this.dir}-${anim}-${n}`).setFlipX(this.dir === 'gauche')
      .setPosition(this.x, this.y - this.hauteur).setScale(e * this.sx, e * this.sy).setDepth(this.y)
      .setAlpha(this.vie > 0 && this.repit > 0 && Math.floor(this.repit * 14) % 2 ? .45 : 1);
    if (this.vie <= 0) s.setAngle(90).setOrigin(.5, .6);
    if (this.eclat > 0) s.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL); else s.setTint(0xffffff).setTintMode(Phaser.TintModes.MULTIPLY);
    this.ombre.setPosition(this.x, this.y + 2).setScale(2.6 * this.taille * (1 - .45 * Math.min(1, this.hauteur / 420)));
  }
};
