/* L'épouvantail, boss du cauchemar du jardin. Trois attaques, toujours dans le même ordre :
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
  /* La rafale */
  const TROU = 130, PAS = 82, VOL = 640;
  const SOUFFLE = 185;

  /* Le chat regarde-t-il l'épouvantail ? Il faut lui faire à peu près face. */
  const regarde = (c, s) => Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(s.y - c.y, s.x - c.x) - c.angle)) < 1.2;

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

  const ATTAQUES = {
    approche: {
      debut(s, combat) {
        const p = derriere(combat); reapparaitre(s, combat, p.x, p.y); s.temps2 = 0; s.fige = false;
        combat.annoncer('Retourne-toi !', 400); NM.sons.jouer('boss');
      },
      pendant(s, dt, combat) {
        const c = combat.chat, vu = regarde(c, s);
        if (vu !== s.fige) { s.fige = vu; if (vu) { NM.sons.jouer('special_pret'); combat.effets.bulle(s, 'FIGÉ !'); } else NM.sons.jouer('paille'); }
        /* Un court instant avant qu'il se mette en marche, pour comprendre */
        if (!vu && s.temps2 > .7) {
          const dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
          s.vers(dx / d, dy / d, dt, (s.enrage ? ALLURE_ENRAGE : ALLURE) / s.allure);
          s.tremble = 4; s.haut = Math.abs(Math.sin(s.temps * 14)) * 22;
        } else s.haut = 0;
        if (s.toucheChat(combat, -20) && !vu && combat.blesserChat(s.x, s.y)) return true;
        return s.temps2 > APPROCHE;
      },
    },
    corbeaux: {
      debut(s, combat) {
        const c = combat.chat, l = combat.decor.limites;
        s.temps2 = 0; s.lache = 0; s.vagues = s.enrage ? 2 : 1; s.sensVol = c.x >= s.x ? 1 : -1;
        combat.effets.bulle(s, 'CROA CROA !'); NM.sons.jouer('croa');
        ATTAQUES.corbeaux.annoncer(s, combat);
      },
      /* Les bandes rouges disent où passeront les corbeaux ; le trou est marqué en vert */
      annoncer(s, combat) {
        const c = combat.chat, l = combat.decor.limites, cote = Math.random() < .5 ? -1 : 1;
        let y = c.y + cote * Phaser.Math.Between(150, 230);
        if (y < l.y0 + 70 || y > l.y1 - 70) y = c.y - (y - c.y);
        s.trou = Phaser.Math.Clamp(y, l.y0 + 70, l.y1 - 70);
        const bande = (y0, y1, couleur, a) => y1 > y0 ? combat.add.rectangle(l.x0 - 100, y0, l.x1 - l.x0 + 200, y1 - y0, couleur, a).setOrigin(0).setDepth(NM.PROF.effetsSol) : null;
        s.bandes = [bande(l.y0 - 60, s.trou - TROU, 0xff3050, .22), bande(s.trou + TROU, l.y1 + 60, 0xff3050, .22), bande(s.trou - TROU + 30, s.trou + TROU - 30, 0x60ff90, .22)].filter(Boolean);
      },
      lacher(s, combat) {
        const l = combat.decor.limites, x = s.sensVol > 0 ? l.x0 - 120 : l.x1 + 120;
        s.bandes?.forEach(b => b.destroy()); s.bandes = null;
        for (let y = l.y0 - 40, i = 0; y <= l.y1 + 40; y += PAS, i++) {
          if (Math.abs(y - s.trou) < TROU) continue;
          const image = combat.add.image(x, y - 60, 'spectre-corbeau').setScale(1).setDepth(y);
          s.vol.push({ x: x - (i % 2) * 40 * s.sensVol, y, sens: s.sensVol, image, n: i });
        }
        NM.sons.jouer('croa'); NM.sons.jouer('ruee');
      },
      pendant(s, dt, combat) {
        if (s.lache === 0 && s.temps2 >= 1) { s.lache = 1; ATTAQUES.corbeaux.lacher(s, combat); s.vagues--; s.temps2 = 0; return false; }
        if (s.lache === 1 && s.temps2 >= (s.vagues ? 1.5 : 1.9)) {
          if (!s.vagues) return true;
          s.lache = 0; s.temps2 = 0; s.sensVol = -s.sensVol; ATTAQUES.corbeaux.annoncer(s, combat);
        }
        return false;
      },
    },
    terre: {
      debut(s, combat) {
        s.temps2 = 0; s.sous = false; combat.effets.bulle(s, 'SOUS TERRE...'); NM.sons.jouer('terre');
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
        NM.sons.jouer('special_choc'); NM.sons.jouer('terre'); combat.effets.cataclysme(s.x, s.y, SOUFFLE);
        if (c.hauteur < 40 && Math.hypot(c.x - s.x, (c.y - s.y) / .75) < SOUFFLE) combat.blesserChat(s.x, s.y);
        /* Le choc le sonne */
        s.sonne = DUREE_ETOURDI; combat.effets.mot(s.x, s.y - 470, 'ÉTOURDI !', 1.6); NM.sons.jouer('ultime_pret');
        return true;
      },
    },
  };
  const SALVE = ['approche', 'corbeaux', 'terre'];

  const effacer = s => { s.bandes?.forEach(b => b.destroy()); s.bandes = null; s.tache?.destroy(); s.tache = null; s.etoiles?.forEach(e => e.destroy()); s.etoiles = null; };

  NM.spectres.epouvantail = {
    nom: "L'ÉPOUVANTAIL", devise: 'Personne ne sort du jardin !', boss: true, vie: 1150, vitesse: 70, rayon: 120, poids: 60, tenace: true, echelle: 3, lueur: 0xb060ff,
    toile: [170, 190],
    /* PROPOSITION de réplique, écrite seulement : pas de voix sans accord */
    entree: { mots: 'Reste donc\nau jardin...\nLes corbeaux\nont faim !', parole: 3.6, tampon: 'BOUH !' },
    triomphe: { avant: 'JARDIN HANTÉ', apres: 'EN FLEURS !', texte: "L'épouvantail est tombé. Le jardin est à vous !" },
    annonce: "Frappe-le quand il est étourdi !",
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
        o.image.setPosition(o.x, o.y - 55 + Math.sin(o.x * .03 + o.n) * 6).setScale(1, 1 + Math.sin(o.x * .05 + o.n) * .18);
        if (c.hauteur < 40 && Math.hypot(o.x - c.x, (o.y - c.y) * 1.2) < 26 + c.fiche.rayon * .6) combat.blesserChat(o.x - o.sens * 50, o.y);
      }
      const l = combat.decor.limites;
      s.vol = s.vol.filter(o => (o.x > l.x0 - 220 && o.x < l.x1 + 220) || o.image.destroy());

      if (s.sonne > 0) {
        s.sonne -= dt; s.tremble = 3; s.haut = -30;
        s.etoiles ??= [0, 1, 2].map(() => combat.add.image(s.x, s.y, 'etoile').setScale(1.1).setDepth(NM.PROF.effets + 2));
        s.etoiles.forEach((e, i) => { const a = s.temps * 5 + i * 2.09; e.setPosition(s.x + Math.cos(a) * 130, s.y - 430 + Math.sin(a) * 40).setAngle(s.temps * 200); });
        if (s.sonne <= 0) { effacer(s); s.haut = 0; s.repos = .7; combat.effets.bulle(s, 'GRRR...'); }
        return;
      }
      if (s.attaque) {
        s.temps2 += dt;
        if (ATTAQUES[s.attaque].pendant(s, dt, combat)) { s.attaque = null; s.repos = s.enrage ? .6 : 1.1; if (!s.sonne) s.haut = 0; }
        return;
      }
      if ((s.repos -= dt) <= 0) {
        s.attaque = SALVE[s.rang++ % SALVE.length]; ATTAQUES[s.attaque].debut(s, combat);
        /* Énervé, il appelle aussi deux lucioles à chaque tour */
        if (s.attaque === 'corbeaux' && s.enrage && combat.spectres.filter(o => o.cle === 'luciole').length === 0) for (let i = 0; i < 2; i++) combat.apparaitre('luciole');
        return;
      }
      const dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy);
      if (d > 360) s.vers(dx / d, dy / d, dt);
    },
    ranger(s) { effacer(s); s.vol?.forEach(o => o.image.destroy()); s.vol = []; },
  };
})();
