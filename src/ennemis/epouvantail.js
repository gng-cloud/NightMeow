/* L'épouvantail, boss du cauchemar du jardin. Trois attaques, toujours dans le même ordre, une seule à la fois avec une
   pause entre deux, et chacune avec sa consigne à l'écran :
   1. il se glisse dans le dos du chat et avance : en se retournant vers lui, on le fige ;
   2. il lâche un mur de corbeaux avec un trou où se glisser ;
   3. il s'enfonce dans la terre, une ombre grandit : on s'écarte avant qu'il surgisse.
   Il reste alors étourdi deux secondes : c'est là qu'on frappe. Le reste du temps sa paille encaisse presque tout. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const SAC = ['#3a2414', '#6a4828', '#a07c48', '#d0b070', '#f0dca0'], MANTEAU = ['#14102c', '#28204c', '#3c3474', '#5c509c', '#8478c0'], PAILLE = ['#6a4808', '#b08818', '#e8c038', '#fff088'];
  const PART_ULTIME = .2, BONUS_ULTIME = 2.4;
  const ARMURE = .3, ETOURDI = 2.4, PELOTE = .7, DUREE_ETOURDI = 2;
  /* L'approche dans le dos */
  const APPROCHE = 5, ALLURE = 330, ALLURE_ENRAGE = 420;
  /* Il attend avant de se mettre en marche, et renonce après avoir été regardé ce temps-là en tout */
  const ELAN = 1.2, LASSE = 1.6;
  const PAUSE = 1.6, PAUSE_ENRAGE = 1.2;
  /* Demi-angle du regard du chat : le cône dessiné au sol est exactement celui qui fige */
  const REGARD = 1.2;
  /* La rafale */
  const TROU = 130, PAS = 82, VOL = 640;
  const SOUFFLE = 185;

  /* Le chat regarde-t-il l'épouvantail ? Il faut lui faire à peu près face. */
  const regarde = (c, s) => Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(s.y - c.y, s.x - c.x) - c.angle)) < REGARD;

  /* Un endroit dans le dos du chat, assez loin ; contre un mur, le plus loin possible */
  function derriere(combat) {
    const c = combat.chat, l = combat.decor.limites;
    const essais = [0, .5, -.5, 1, -1, 1.5, -1.5].map(a => {
      const u = c.angle + Math.PI + a, x = Phaser.Math.Clamp(c.x + Math.cos(u) * 540, l.x0, l.x1), y = Phaser.Math.Clamp(c.y + Math.sin(u) * 540, l.y0, l.y1);
      return { x, y, d: Math.hypot(x - c.x, y - c.y), dos: !regarde(c, { x, y }) };
    });
    return essais.find(p => p.dos && p.d > 380) ?? essais.filter(p => p.dos).sort((a, b) => b.d - a.d)[0] ?? essais.sort((a, b) => b.d - a.d)[0];
  }

  const reapparaitre = (s, combat, x, y) => {
    combat.effets.poudre(s.x, s.y, 16); s.x = x; s.y = y; combat.effets.poudre(x, y, 16); combat.effets.halo(x, y - 150, 0x9050e0, 5, 400, 1);
  };

  /* La consigne de l'attaque en cours : une seule à l'écran, en grand les deux premières fois */
  function consigne(s, combat, cle, mot, couleur = '#ffe066') {
    s.consigne?.destroy();
    s.dit ??= {}; const fois = s.dit[cle] = (s.dit[cle] ?? 0) + 1;
    const t = s.consigne = NM.texte(combat, NM.ecran.l / 2, 300, mot, couleur, 16, 1).setDepth(NM.PROF.ecran).setScrollFactor(0);
    t.setScale(Math.min(fois > 2 ? 3 : 5, NM.ecran.l * .8 / t.width));
  }
  const taire = s => { s.consigne?.destroy(); s.consigne = null; };

  /* Un mot au-dessus de sa tête, tant que son état dure */
  function etiquette(s, combat, mot, couleur) {
    if (!mot) { s.etiquette?.destroy(); s.etiquette = null; return; }
    s.etiquette ??= NM.texte(combat, 0, 0, mot, couleur, 16, 4).setDepth(NM.PROF.textes + 1);
    const vue = combat.cameras.main.worldView;
    s.etiquette.setText(mot).setColor(couleur).setPosition(Phaser.Math.Clamp(s.x, vue.x + 420, vue.right - 420), Math.max(vue.y + 230, s.y - 540));
  }

  /* Pendant qu'il approche : le regard du chat au sol, et, s'il lui tourne le dos, une flèche et un « ! » vers lui */
  function montrerRegard(s, combat, vu) {
    const c = combat.chat, g = s.regard ??= combat.add.graphics().setDepth(NM.PROF.effetsSol + 4);
    g.clear().fillStyle(vu ? 0x70d8ff : 0xffe066, .26).slice(c.x, c.y - 20, 330, c.angle - REGARD, c.angle + REGARD).fillPath();
    if (vu) return;
    const a = Math.atan2(s.y - c.y, s.x - c.x), r = 150 + Math.sin(s.temps2 * 12) * 18;
    const p = (d, e) => [c.x + Math.cos(a) * d - Math.sin(a) * e, c.y - 40 + Math.sin(a) * d + Math.cos(a) * e];
    g.fillStyle(0xff3050, 1).lineStyle(6, 0xffffff, 1);
    const [x0, y0] = p(r + 70, 0), [x1, y1] = p(r, 48), [x2, y2] = p(r, -48);
    g.fillTriangle(x0, y0, x1, y1, x2, y2).strokeTriangle(x0, y0, x1, y1, x2, y2);
    if (Math.floor(s.temps2 * 6) % 2) g.fillRect(c.x - 9, c.y - 230, 18, 46).fillRect(c.x - 9, c.y - 172, 18, 18);
  }
  const cacherRegard = s => { s.regard?.destroy(); s.regard = null; };

  const ATTAQUES = {
    approche: {
      debut(s, combat) {
        const p = derriere(combat); reapparaitre(s, combat, p.x, p.y); s.temps2 = 0; s.fige = false; s.vuDepuis = 0;
        consigne(s, combat, 'approche', 'Retourne-toi !'); NM.sons.jouer('boss');
      },
      pendant(s, dt, combat) {
        const c = combat.chat, vu = regarde(c, s);
        if (vu !== s.fige) { s.fige = vu; NM.sons.jouer(vu ? 'special_pret' : 'paille'); if (vu) combat.effets.halo(s.x, s.y - 200, 0x70d8ff, 6, 350, .9); }
        montrerRegard(s, combat, vu);
        /* Figé : arrêt net, tout bleu */
        s.teinte = vu ? 0x60b0ff : null;
        s.consigne?.setText(vu ? 'FIGÉ !' : 'Retourne-toi !').setColor(vu ? '#8fe4ff' : '#ffe066');
        s.haut = 0;
        if (vu) { if ((s.vuDepuis += dt) >= LASSE) return true; }
        else if (s.temps2 > ELAN) {
          const dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
          s.vers(dx / d, dy / d, dt, (s.enrage ? ALLURE_ENRAGE : ALLURE) / s.allure);
          s.haut = Math.abs(Math.sin(s.temps * 14)) * 22;
        }
        if (!vu && s.toucheChat(combat, -20) && combat.blesserChat(s.x, s.y)) return true;
        return s.temps2 > APPROCHE;
      },
    },
    corbeaux: {
      debut(s, combat) {
        const c = combat.chat, l = combat.decor.limites;
        s.temps2 = 0; s.lache = 0; s.vagues = s.enrage ? 2 : 1; s.sensVol = c.x >= s.x ? 1 : -1;
        consigne(s, combat, 'corbeaux', 'Passe par le trou !', '#8cff9c'); NM.sons.jouer('croa');
        ATTAQUES.corbeaux.annoncer(s, combat);
      },
      /* Les bandes rouges disent où passeront les corbeaux ; le trou est marqué en vert */
      annoncer(s, combat) {
        const c = combat.chat, l = combat.decor.limites, cote = Math.random() < .5 ? -1 : 1;
        let y = c.y + cote * Phaser.Math.Between(150, 230);
        if (y < l.y0 + 70 || y > l.y1 - 70) y = c.y - (y - c.y);
        s.trou = Phaser.Math.Clamp(y, l.y0 + 70, l.y1 - 70);
        const bande = (y0, y1, couleur, a) => y1 > y0 ? combat.add.rectangle(l.x0 - 100, y0, l.x1 - l.x0 + 200, y1 - y0, couleur, a).setOrigin(0).setDepth(NM.PROF.effetsSol) : null;
        s.bandes = [bande(l.y0 - 60, s.trou - TROU, 0xff3050, .22), bande(s.trou + TROU, l.y1 + 60, 0xff3050, .22), bande(s.trou - TROU + 30, s.trou + TROU - 30, 0x60ff90, .4)].filter(Boolean);
        for (const x of [-420, 0, 420]) s.bandes.push(NM.texte(combat, Phaser.Math.Clamp(combat.chat.x + x, l.x0 + 120, l.x1 - 120), s.trou, s.sensVol > 0 ? '> > >' : '< < <', '#d8ffe0', 16, 3).setDepth(NM.PROF.effetsSol + 1));
      },
      lacher(s, combat) {
        const l = combat.decor.limites, x = s.sensVol > 0 ? l.x0 - 120 : l.x1 + 120;
        /* Les bandes restent sous les corbeaux le temps qu'ils passent */
        for (let y = l.y0 - 40, i = 0; y <= l.y1 + 40; y += PAS, i++) {
          if (Math.abs(y - s.trou) < TROU) continue;
          const image = combat.add.image(x, y - 60, 'spectre-corbeau').setScale(1.3).setDepth(y);
          s.vol.push({ x: x - (i % 2) * 40 * s.sensVol, y, sens: s.sensVol, image, n: i });
        }
        NM.sons.jouer('croa'); NM.sons.jouer('ruee');
      },
      pendant(s, dt, combat) {
        if (s.lache === 0 && s.temps2 >= 1) { s.lache = 1; ATTAQUES.corbeaux.lacher(s, combat); s.vagues--; s.temps2 = 0; return false; }
        if (s.lache === 1 && s.temps2 > .5 && !s.vol.length) {
          s.bandes?.forEach(b => b.destroy()); s.bandes = null;
          if (!s.vagues) return true;
          s.lache = 0; s.temps2 = 0; s.sensVol = -s.sensVol; ATTAQUES.corbeaux.annoncer(s, combat);
        }
        return false;
      },
    },
    terre: {
      debut(s, combat) {
        s.temps2 = 0; s.sous = false; consigne(s, combat, 'terre', "Sors de l'ombre !", '#ff90a0'); NM.sons.jouer('terre');
        combat.effets.poudre(s.x, s.y, 24);
      },
      pendant(s, dt, combat) {
        const c = combat.chat, suit = s.enrage ? 1.1 : 1.4;
        if (!s.sous) {
          /* Il s'enfonce */
          s.haut = -s.temps2 * 500; s.voile = Math.max(0, 1 - s.temps2 * 2);
          if (s.temps2 < .5) return false;
          s.sous = true; s.absent = true; s.voile = 0; s.temps2 = 0; s.x = c.x; s.y = c.y;
          s.tache = combat.add.ellipse(s.x, s.y, 100, 60, 0x0c0418, .75).setStrokeStyle(8, 0xff5a78, .9).setDepth(NM.PROF.effetsSol);
          return false;
        }
        /* L'ombre suit le chat, puis s'arrête : c'est le moment de s'écarter */
        if (s.temps2 < suit) {
          const dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy), pas = Math.min(d, 430 * dt);
          if (d) { s.x += dx / d * pas; s.y += dy / d * pas; }
          if (Math.random() < dt * 20) combat.effets.poudre(s.x + Phaser.Math.Between(-60, 60), s.y, 1);
        } else if (!s.verrou) { s.verrou = true; s.tache.setStrokeStyle(12, 0xffffff, 1); NM.sons.jouer('special_pret'); }
        const u = Math.min(1, s.temps2 / (suit + .7));
        s.tache.setPosition(s.x, s.y).setScale(1 + u * (SOUFFLE * 2 / 100 - 1), 1 + u * (SOUFFLE * 1.5 / 60 - 1));
        if (u < 1) return false;
        s.tache.destroy(); s.tache = null; s.verrou = false; s.absent = false; s.voile = 1; s.haut = 0;
        NM.sons.jouer('special_choc'); NM.sons.jouer('terre'); combat.effets.onde(s.x, s.y, 2.6); combat.effets.poudre(s.x, s.y, 30); combat.effets.secouer(1.6);
        if (c.hauteur < 40 && Math.hypot(c.x - s.x, (c.y - s.y) / .75) < SOUFFLE) combat.blesserChat(s.x, s.y);
        /* Le choc le sonne */
        s.sonne = DUREE_ETOURDI; taire(s); NM.sons.jouer('ultime_pret');
        return true;
      },
    },
  };
  const SALVE = ['approche', 'corbeaux', 'terre'];

  const effacer = s => { taire(s); cacherRegard(s); s.etiquette?.destroy(); s.etiquette = null; s.teinte = null; s.anneau?.destroy(); s.anneau = null; s.bandes?.forEach(b => b.destroy()); s.bandes = null; s.tache?.destroy(); s.tache = null; s.etoiles?.forEach(e => e.destroy()); s.etoiles = null; };

  NM.spectres.epouvantail = {
    nom: "L'ÉPOUVANTAIL", devise: 'Personne ne sort du jardin !', boss: true, vie: 1150, vitesse: 70, rayon: 120, poids: 60, tenace: true, echelle: 3, lueur: 0xb060ff,
    toile: [170, 190],
    entree: { mots: 'Qui ose piétiner\nmon potager ?', voix: 'voix_epouvantail', parole: 4.2, tampon: 'BOUH !' },
    triomphe: { avant: 'JARDIN HANTÉ', apres: 'EN FLEURS !', texte: "L'épouvantail est tombé. Le jardin est à vous !" },
    /* Pas d'annonce à l'arrivée : chaque attaque a sa consigne */
    annonce: '',
    dessiner(q) {
      const x = 85, y = 95;
      lueur(x, y, 90, '#501880', .9);
      /* Le piquet et les bras en croix */
      R(x - 5, y + 40, 10, 52, '#3a1c10'); R(x - 3, y + 40, 3, 52, '#8a5430');
      R(x - 76, y - 12, 152, 8, '#3a1c10'); R(x - 76, y - 11, 152, 3, '#8a5430');
      /* La paille qui dépasse des manches et du bas */
      const brins = (bx, by, a, n) => { for (let i = 0; i < n; i++) { const u = a + (i - n / 2) * .16, L = 16 + (i * 7) % 11; q.strokeStyle = PAILLE[1 + i % 3]; q.lineWidth = 3; q.beginPath(); q.moveTo(bx, by); q.lineTo(bx + Math.cos(u) * L, by + Math.sin(u) * L); q.stroke(); } };
      brins(x - 66, y - 8, Math.PI, 11); brins(x + 66, y - 8, 0, 11);
      for (const dx of [-26, -9, 9, 26]) brins(x + dx, y + 52, Math.PI / 2, 7);
      /* Le manteau rapiécé */
      q.drawImage(sculpter(150, 100, [
        P([[52, 4], [98, 4], [116, 92], [102, 82], [92, 98], [78, 84], [66, 98], [54, 84], [34, 94]], MANTEAU, .55),
        P([[54, 6], [8, 12], [10, 36], [22, 30], [28, 40], [58, 30]], MANTEAU, .6), P([[96, 6], [142, 12], [140, 36], [128, 30], [122, 40], [92, 30]], MANTEAU, .5),
        E(75, 34, 26, 30, MANTEAU)], '#06040e'), x - 75, y - 24);
      for (const [px, py, c] of [[-20, 22, '#a04858'], [10, 36, '#3f8a7a']]) { R(x + px, y + py, 14, 13, c); for (let i = 0; i < 14; i += 4) { R(x + px + i, y + py - 2, 2, 4, '#f0dca0'); R(x + px + i, y + py + 11, 2, 4, '#f0dca0'); } }
      R(x - 24, y + 14, 48, 6, '#6a4828'); brins(x, y - 16, Math.PI / 2, 9);
      /* La tête en toile de sac, la couture du sourire */
      q.drawImage(sculpter(70, 66, [E(35, 34, 28, 29, SAC), P([[18, 56], [52, 56], [46, 66], [24, 66]], SAC, .4)], '#140a04'), x - 35, y - 74);
      for (const d of [-1, 1]) { disc(x + d * 12, y - 45, 9, 8, '#140408'); disc(x + d * 12, y - 45, 4.5, 4.5, '#ffb020'); disc(x + d * 12, y - 45, 2, 2, '#fff8c0'); lueur(x + d * 12, y - 45, 18, '#ff8020', .8); }
      q.strokeStyle = '#140408'; q.lineWidth = 3; q.beginPath();
      for (let i = -4; i <= 4; i++) q.lineTo(x + i * 5, y - 28 + (i % 2 ? 4 : -1) - Math.abs(i));
      q.stroke(); for (let i = -3; i <= 3; i += 2) R(x + i * 5 - 1, y - 33, 2, 10, '#140408');
      /* Le chapeau de paille, de travers */
      q.save(); q.translate(x, y - 66); q.rotate(-.12);
      q.drawImage(sculpter(104, 46, [E(52, 34, 50, 10, PAILLE), P([[30, 34], [34, 8], [52, 2], [70, 8], [74, 34]], PAILLE, .6)], '#140a04'), -52, -36);
      R(-21, -9, 42, 6, '#c04050'); q.restore();
    },

    encaisser(s, degats, coup) {
      degats *= s.sonne > 0 ? ETOURDI : ARMURE;
      if (coup?.adapte && !coup.ultime && s.combat.chat.cle === 'sidonie') degats *= PELOTE;
      degats = Math.max(1, Math.round(degats));
      if (coup?.ultime) {
        if (s.sort !== coup.ultime) { s.sort = coup.ultime; s.reste = Math.round(s.vieMax * PART_ULTIME); }
        degats = Math.min(Math.round(degats * BONUS_ULTIME), s.reste); s.reste -= degats;
      }
      s.vie -= degats;
      return degats;
    },

    maj(s, dt, combat) {
      s.enrage = s.vie < s.vieMax / 2;
      s.rang ??= 0; s.repos ??= 1.9; s.vol ??= []; s.sonne ??= 0;
      const c = combat.chat;
      /* Les corbeaux de la rafale */
      for (const o of s.vol) {
        o.x += o.sens * VOL * dt;
        o.image.setPosition(o.x, o.y - 55 + Math.sin(o.x * .03 + o.n) * 6).setScale(1.3, 1.3 + Math.sin(o.x * .05 + o.n) * .23);
        if (c.hauteur < 40 && Math.hypot(o.x - c.x, (o.y - c.y) * 1.2) < 26 + c.fiche.rayon * .6) combat.blesserChat(o.x - o.sens * 50, o.y);
      }
      const l = combat.decor.limites;
      s.vol = s.vol.filter(o => (o.x > l.x0 - 220 && o.x < l.x1 + 220) || o.image.destroy());

      if (s.sonne > 0) {
        s.sonne -= dt; s.tremble = 3; s.haut = -30;
        /* Il clignote en jaune, un mot et une jauge qui se vide disent combien de temps il reste */
        s.teinte = Math.floor(s.temps * 8) % 2 ? 0xffe060 : null;
        etiquette(s, combat, 'ÉTOURDI : FRAPPE !', '#ffe066');
        const u = Math.max(0, s.sonne / DUREE_ETOURDI);
        (s.anneau ??= combat.add.graphics().setDepth(NM.PROF.textes)).clear().lineStyle(12, 0xffe066, 1).strokeEllipse(s.x, s.y, 330, 150);
        const m = s.etiquette;
        s.anneau.fillStyle(0x140e2c).fillRect(m.x - 154, m.y + 36, 308, 26).fillStyle(0xffe066).fillRect(m.x - 150, m.y + 40, 300 * u, 18);
        s.etoiles ??= [0, 1, 2].map(() => combat.add.image(s.x, s.y, 'etoile').setScale(1.1).setDepth(NM.PROF.effets + 2));
        s.etoiles.forEach((e, i) => { const a = s.temps * 5 + i * 2.09; e.setPosition(s.x + Math.cos(a) * 130, s.y - 430 + Math.sin(a) * 40).setAngle(s.temps * 200); });
        if (s.sonne <= 0) { effacer(s); s.haut = 0; s.repos = s.enrage ? PAUSE_ENRAGE : PAUSE; }
        return;
      }
      if (s.attaque) {
        s.temps2 += dt;
        if (ATTAQUES[s.attaque].pendant(s, dt, combat)) { s.attaque = null; s.repos = s.enrage ? PAUSE_ENRAGE : PAUSE; if (!(s.sonne > 0)) { effacer(s); s.haut = 0; } }
        return;
      }
      if ((s.repos -= dt) <= 0) {
        s.attaque = SALVE[s.rang++ % SALVE.length]; ATTAQUES[s.attaque].debut(s, combat);
        return;
      }
    },
    ranger(s) { effacer(s); s.vol?.forEach(o => o.image.destroy()); s.vol = []; },
  };
})();
