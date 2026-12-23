/* L'endroit unique qui joue les sons.
   Le jeu appelle NM.sons.jouer('nom') aux bons moments. Rien ne sort pour l'instant :
   musique et bruitages s'ajouteront ici, sans toucher au reste du jeu. */
NM.sons = {
  noms: ['valider', 'baffe', 'esquive', 'impact', 'special', 'special_pret', 'ultime', 'ultime_pret', 'coup_recu', 'chat_ko',
    'spectre_apparait', 'spectre_vaincu', 'encre', 'bonus', 'reveil_sonne', 'dormeur_touche',
    'vague', 'victoire', 'defaite', 'boss'],
  jouer(nom) {
    if (!this.noms.includes(nom)) console.warn('Son inconnu :', nom);
  },
  musique(nom) {},
};
