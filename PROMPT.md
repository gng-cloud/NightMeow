# Prompt de Nightmeow

Crée un jeu roguelite en JavaScript avec Phaser, jouable dans un navigateur. Un chat protège son propriétaire endormi contre les spectres qui troublent son sommeil.

## Vue et caméra

Le jeu se voit du dessus, avec une légère inclinaison à la manière d'un Zelda : on voit le sol, le haut des personnages et un peu leur visage. Les chats et les spectres ont des animations dans les quatre directions. La pièce tient à l'écran sur ordinateur ; sur téléphone, la caméra peut zoomer un peu.

Le chat mesure environ un dixième de la hauteur de l'écran. Le boss est beaucoup plus gros, à peu près la moitié de la hauteur de la pièce.

## Style

Pixel art HD détaillé, proche du HD-2D (référence : Final Fantasy Resonance), avec éclairage dynamique, particules, profondeur de champ, ombres bleu violet et lumières orangées. L'ambiance est douillette et un peu inquiétante. Les chats sont des caricatures de dessin animé, drôles, dessinés en pixel art.

## Intro et écran titre

Au lancement, une courte animation dans l'esprit des vieux jeux comme Street Fighter II, environ douze secondes : le dormeur dans sa chambre, les spectres et le boss qui se lèvent dans le noir, les trois chats qui entrent un par un en claquant avec leur nom, puis le titre qui s'écrase à l'écran avec un flash, une secousse et une gerbe d'étincelles. L'écran titre affiche ensuite « Appuie sur A ». Une touche permet de passer l'intro.

Titre du jeu : « Nightmeow », contraction de « nightmare » (cauchemar) et « meow » (miaou).

Logo en pixel art, dans l'esprit des bornes d'arcade des années 90 : lettres souples et arrondies, liées comme au pinceau, en dégradé jaune et rouge avec du relief, un long trait en forme de queue de chat sous « Meow », une lune violette derrière et trois coups de griffes.

## Les chats

Le choix du chat détermine la façon de jouer. L'écran de sélection affiche « Choisis ton gardien ! ».

- Bouboule, maine coon : robuste, corps à corps, grosses baffes. C'est le premier chat à réaliser.
- Sidonie, siamoise : diva agile à collier de perles, attaque à distance avec une pelote.
- Plume, chat sans poils : rapide mais fragile, survolté par le café, bondit toutes griffes dehors.

Animations de chaque chat : repos (respiration et queue), marche avec un petit rebond, attaque avec élan, réaction quand il est touché.

## Attaques

Chaque chat a deux attaques courantes et un coup ultime. Les deux courantes :

- une attaque simple, sans attente, qui s'enchaîne en trois coups en appuyant plusieurs fois ;
- une attaque spéciale, plus forte, suivie d'un temps de recharge. Une barre sous les cœurs se remplit, et il faut qu'elle soit pleine pour recommencer.

Chaque chat a aussi un dash pour esquiver, qui dépend de lui : Bouboule, le plus gros, a un seul dash suivi d'une courte recharge ; Plume, le plus rapide, pourra en enchaîner plusieurs.

Attaques proposées, à valider :

| Chat | Simple | Spéciale |
| --- | --- | --- |
| Bouboule | Enchaînement de baffes, la troisième plus large | Saut écrasant qui repousse tous les spectres autour |
| Sidonie | Lancers de pelote à distance | Grande pelote qui ricoche de spectre en spectre |
| Plume | Coups de griffes très rapides | Ruée éclair à travers les spectres |

Le coup ultime fait énormément de dégâts. Il a sa propre jauge, qui se remplit chaque fois que le chat touche un spectre, et elle se vide après usage. Contre le boss, il enlève une grosse part de sa vie sans le tuer d'un coup.

- Bouboule, « la Méga Baffe » (nom validé) : une patte géante tombe du plafond et écrase la pièce.
- Sidonie, « la Tempête de pelotes » (nom proposé) : une pluie de pelotes s'abat sur tous les spectres.
- Plume, « la Surdose de café » (nom proposé) : le temps ralentit et il frappe tous les spectres à la suite.

Les durées de recharge et les dégâts seront réglés en testant le jeu. Les mots de bande dessinée et le tremblement d'écran accompagnent surtout l'attaque spéciale.

## Effets de frappe

Quand le chat frappe, le coup doit se sentir : trois griffures de feu, une étoile d'impact, une onde de choc au sol et des étincelles. Le spectre clignote et recule, des bouts de papier volent, l'image se fige une fraction de seconde.

Les dégâts s'affichent en chiffres. Les gros coups ajoutent un tremblement d'écran et un mot de bande dessinée (« PAF ! », « BIM ! », « BOUM !! »). Ils sont réservés aux gros coups pour ne pas fatiguer.

La caméra reste à sa taille de jeu normale : les effets sont à l'échelle des personnages, sans zoom.

## Déroulement

Chaque monde est un cauchemar du dormeur (l'examen, puis les factures par exemple), précédé d'une cinématique. Dans le niveau 1, le cauchemar de l'examen, le chat se réveille dans la cuisine, traverse le salon et arrive dans la chambre, où le boss s'en prend au dormeur. L'ordre des pièces est fixe ; la place des meubles et l'arrivée des spectres changent à chaque partie.

Après chaque salle, le joueur choisit une amélioration. Un boss termine chaque monde. À la mort, on recommence.

Trois niveaux de difficulté modifient le nombre, les points de vie et la vitesse des spectres, ainsi que la perte de sommeil.

## Spectres du niveau 1

- Copie hantée (notée 0) : fonce sur le dormeur.
- Stylo rouge : tire de l'encre à distance.
- Réveil : tourne autour du chat.
- Pile de manuels : lente et résistante.
- Boss, le Prof : toque, lunettes et règle ; il attaque le dormeur et a sa propre barre de vie.

## Décor

La chambre doit ressembler à une vraie chambre, peu chargée et non symétrique : lit décalé à droite contre le mur, une table de chevet avec lampe, une fenêtre, des cadres de travers, une armoire, une bibliothèque, un bureau, un tapis en biais et des copies notées 0 par terre.

## Affichage à l'écran

Cœurs en haut à gauche, barre de sommeil en haut au centre, monde et salle en haut à droite, amélioration en cours en bas à gauche, barre de vie du boss en bas au centre.

## Commandes et code

Sur ordinateur, le jeu se joue avec une manette Xbox. Sur téléphone, des boutons semi-transparents s'affichent à l'écran. Le jeu tient sur une seule page web, avec le code séparé en plusieurs fichiers : un par scène, les chats et les ennemis à part, chargés depuis un index.

## Ajouter un chat

L'architecture doit permettre d'ajouter un chat facilement. Chaque chat a son propre fichier, qui réunit ses caractéristiques (vie, vitesse, portée), ses images et animations, son attaque simple, son attaque spéciale et son ultime.

Le reste du jeu lit la liste des chats : pour en ajouter un, on crée son fichier et on l'inscrit dans cette liste. L'écran de sélection l'affiche alors sans autre modification.

## Ajouter un niveau

Les niveaux suivent le même principe. Chaque monde a son propre fichier, qui réunit sa cinématique, ses pièces et leur ordre, son décor, ses spectres, son boss et sa musique.

Le jeu lit la liste des mondes dans l'ordre : pour en ajouter un, on crée son fichier et on l'inscrit dans cette liste.

## Ordre de construction et son

Construire d'abord un premier prototype jouable, sans musique ni bruitages. Prévoir dès le départ, dans le code, un endroit unique qui joue les sons : le jeu l'appelle aux bons moments (frappe, coup reçu, ultime, boss), même s'il ne produit encore rien.

La musique et les bruitages s'ajoutent ensuite à cet endroit, sans toucher au reste du jeu.
