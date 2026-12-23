# Nightmeow

Le monde 1 en entier, le cauchemar de l'examen : intro, choix d'un des trois chats et de la difficulté, cinématique, puis la cuisine, le salon et la chambre, et enfin le monde des rêves, où l'on affronte Maître Zéro Pointé. Une amélioration est à choisir après chaque salle.

Puis le monde 2, le cauchemar du dentiste : la photo du diplômé, une cinématique, l'entrée, la salle de bain, la chambre et Docteur Quenotte. Sa faiblesse : sa roulette. Un trait rouge vise le chat puis devient blanc ; en s'écartant à ce moment-là, le docteur se coince au bord et encaisse double.

Pour essayer le monde 2 sans finir le premier : ajouter `?niveau=2` à l'adresse, `?niveau=2&salle=4` pour aller droit au boss (salles 1 à 4), `?niveau=2&salle=diplome` ou `?niveau=2&salle=sourire` pour les deux photos.

Puis le monde 3, le cauchemar de la cave : une cinématique, l'escalier, la réserve de bocaux, la chambre et la vieille chaudière. Les araignées engluent le chat (un dash le libère), les fantômes s'effacent par moments, les flaques de la serpillière vident les jauges puis coûtent un cœur. La chaudière (une proposition) crache de la vapeur et lance des braises, puis surchauffe : frapper du côté de sa vanne rouge.

Avant la cave, chaque chat reçoit un pouvoir qu'il garde ensuite, et il en recevra un nouveau tous les deux niveaux (dans `src/bonus/pouvoirs.js`) : Bouboule devient géant et écrase tout (F, 6 s, puis 20 s de recharge), Sidonie lance dix pelotes enflammées qui poursuivent les spectres (F, puis 14 s de recharge), Plume laisse une traînée de café en feu qui les brûle (F, 5 s, puis 12 s de recharge). Avant le niveau 5 vient le second, qui a sa propre barre : Bouboule frappe le sol d'une onde de choc (G, puis 12 s), Sidonie lance toute seule des paires de pelotes enflammées (G, 8 s, puis 16 s), Plume file tout seul partout à toute vitesse et enflamme ce qu'il touche (G, 3 s, puis 14 s). Un appui sur le bouton suffit.

Pour l'essayer : `?niveau=3` à l'adresse, `?niveau=3&salle=4` pour aller droit au boss (salles 1 à 4), `?niveau=3&salle=cave` pour la photo.

Puis le monde 4, le cauchemar du jardin : une cinématique, le jardin de nuit, le potager, la chambre et l'épouvantail. Les taupes surgissent des carottes (cercle rouge), les citrouilles éclatent en graines, les lucioles tirent le chat vers l'épouvantail. Le boss est indestructible, sauf figé : quand il avance dans le dos du chat, se tourner vers lui le pétrifie quelques secondes, et c'est là qu'on frappe. Entre deux, il lâche un mur de corbeaux avec un trou, puis s'enfonce en terre (s'écarter de l'ombre).

Pour l'essayer : `?niveau=4` à l'adresse, `?niveau=4&salle=4` pour aller droit au boss (salles 1 à 4), `?niveau=4&salle=jardin` pour l'image de fin.

Puis le monde 5, le cauchemar du grenier : une cinématique, l'escalier du grenier, le coin des vieux jouets, la chambre et le vieux coffre. Les mites volettent par saccades, les poupées avancent par bonds, la grosse araignée tisse sous les pattes, le mannequin n'avance que dans le dos, les ombres de manteaux ne se touchent qu'une fois déployées, la boîte à musique attire le chat. Le boss est intouchable fermé : après une attaque (pluie de jouets, toupies ou ronde de cubes), il reste ouvert, à bout de souffle.

Pour l'essayer : `?niveau=5` à l'adresse, `?niveau=5&salle=4` pour aller droit au boss (salles 1 à 4), `?niveau=5&salle=grenier` pour l'image de fin.

Enfin le monde 6, la nuit du Dévoreur : le courant saute, le Dévoreur de rêves enlève le dormeur, et le chat le poursuit par le jardin, l'entrée, le salon, la chambre puis le monde des rêves. Pas de jauge de sommeil, seuls les cœurs du chat comptent. Chaque pièce reprend les spectres d'un ancien monde. Le boss n'est blessé qu'au bon moment, en trois temps : sa griffe coincée dans le sol, ses yeux ouverts dans le noir, puis la cage quand il reprend son souffle après son rugissement. À la fin, une explosion, le lever du soleil avec les trois chats, puis un album de photos qui se referme sur « Les matous reviendront bientôt ».

Pour l'essayer : `?niveau=6` à l'adresse, `?niveau=6&salle=5` pour aller droit au boss (salles 1 à 5), `?niveau=6&salle=aube` pour la dernière image, `&salle=album` pour l'album.

## Jouer

Ouvrir `index.html` dans un navigateur. Il n'y a rien à installer.

| | Manette Xbox | Clavier |
| --- | --- | --- |
| Se déplacer | stick ou croix | flèches ou ZQSD |
| Attaque (trois coups à la suite) | A | Espace |
| Attaque spéciale (à valider) | X | Maj |
| Dash, pour esquiver | B | E |
| Coup ultime, quand sa jauge est pleine | Y | R |
| Premier pouvoir offert (à partir de la cave) | LB | F |
| Second pouvoir offert (à partir du niveau 5) | RB | G |
| Pause | Menu | Échap |
| Couper le son | Affichage | M |

Sur téléphone : https://gng-cloud.github.io/NightMeow/ (page publique, mise à jour à chaque push). Ajoutée à l'écran d'accueil, elle s'ouvre sans la barre de Safari.

## Où sont les choses

- `src/chats/` : un fichier par chat (caractéristiques, images, attaques) et `liste.js`
- `src/ennemis/` : un fichier par spectre
- `src/bonus/liste.js` : les bonus que laissent les spectres, avec leur effet
- `src/decors/`, `src/mondes/` : un fichier par pièce, puis un fichier par monde (vagues, boss, cinématique) et `liste.js`
- `src/cinematiques/` : les cinématiques
- `src/bonus/ameliorations.js` : les améliorations proposées entre les salles
- `src/ecran.js` : l'adaptation à la forme du téléphone
- `src/sons.js` : l'endroit unique qui jouera les sons, avec les recettes des bruitages et la musique
- `src/scenes/`, `src/jeu/` : les écrans et le moteur
- `lib/` : Phaser 4.3.0
- `maquettes/` : les essais visuels

Pour régler la difficulté : les vagues sont dans `src/mondes/examen.js`, les trois difficultés dans `src/config.js`, le boss dans `src/ennemis/prof.js`, la vie et la vitesse des spectres dans `src/ennemis/`, les coups de chaque chat dans son fichier de `src/chats/`.

## Mise en ligne

À chaque mise en ligne, augmenter `NM.version` dans `src/config.js` et les `?v=` d'`index.html` : sinon le navigateur peut garder l'ancienne version pendant dix minutes. La version est affichée en bas à gauche de l'accueil.

## Voix

Les répliques des six boss (`sons/boss-devoreur-arrivee.mp3`, `sons/boss-devoreur-defaite.mp3`, `sons/boss-zero.mp3`, `sons/boss-dentiste.mp3`, `sons/boss-chaudiere.mp3`, `sons/boss-epouvantail.mp3` et `sons/boss-coffre.mp3`) et le cri « Night Meow ! » (`sons/night-meow.mp3`) ont été générés avec [Chatterbox](https://github.com/resemble-ai/chatterbox) (licence MIT) à partir d'un enregistrement de la base [CREMA-D](https://github.com/CheyneyComputerScience/CREMA-D), mise à disposition sous [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/). Ces voix imitent de vrais acteurs : les remplacer avant de vendre le jeu.

Les cris « Méga baffe ! » (`sons/mega-baffe.m4a`), « Tempête de pelotes ! » (`sons/tempete-de-pelotes.m4a`) et « Surdose de café ! » (`sons/surdose-de-cafe.m4a`) sont des enregistrements fournis par Gilbert.

> Voix générée avec Chatterbox (Resemble AI, licence MIT). Contains information from CREMA-D, which is made available under the Open Database License (ODbL).

## Musique

Les deux boucles 8 bits (la nuit et le boss) sont des compositions originales faites pour le jeu. Pour changer de morceau, déposer le fichier dans `sons/` et l'indiquer dans `MUSIQUES`, en haut de `src/sons.js`, avec sa durée exacte.
