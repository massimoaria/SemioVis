# L’espace de travail {#workspace}

La fenêtre de SemioVis comporte trois parties fixes : l’**en-tête** en
haut, la **barre latérale** le long du bord gauche, et la zone principale,
qui affiche la vue choisie dans la barre latérale. L’essentiel du travail
se fait dans la vue **Analyse**, divisée en trois colonnes : **Calques** à
gauche, l’image au centre avec le bandeau de miniatures en dessous, et
l’**Inspecteur** à droite.

![La vue Analyse avec une image chargée : en-tête, barre latérale, panneau Calques, image avec ses surcouches, bandeau de miniatures et Inspecteur.](img/04-workspace.png)

## L’en-tête {#header}

De gauche à droite, l’en-tête affiche :

- le nom SemioVis et le nom de fichier de l’image à l’écran ;
- six onglets, **Représentationnelle**, **Interactive**,
  **Compositionnelle**, **Couleur**, **Matérialité** et **Texte**, qui
  déterminent ce qu’affiche l’[Inspecteur](#inspector). Cliquer sur un
  onglet depuis une autre vue vous ramène à **Analyse**. Une icône qui
  tourne sur un onglet signale que son analyse est en cours ; un point rouge
  signale qu’elle a échoué. Couleur, Matérialité et Texte sont calculés par
  l’analyse compositionnelle et partagent donc son état ;
- un bouton d’état du moteur d’interprétation. Il affiche **Aucun modèle
  local**, **Démarrage du modèle local**, **Téléchargement du modèle** avec
  un pourcentage, **Modèle local prêt**, ou **Texte à base de règles**
  lorsque vous avez choisi les règles uniquement dans Réglages. Cliquez
  dessus pour ouvrir la vue **Modèles** ;
- **Exporter le rapport**, qui ouvre la vue **Rapport** pour l’image à
  l’écran (voir [Rapports](#reports)).

## La barre latérale {#rail}

La barre latérale contient une icône par vue. Pointez une icône pour voir
son nom.

| Icône | Ouvre |
|---|---|
| **Analyse** | l’image, ses surcouches et l’Inspecteur (ce chapitre) |
| **Corpus** | toutes les images de la session dans un seul tableau, avec filtres, comparaison et exports ([Travailler avec un corpus](#corpus)) |
| **Fiabilité** | l’accord entre codeurs ([Fiabilité](#reliability)) |
| **Rapport** | le rapport de l’image à l’écran ([Rapports](#reports)) |
| **Modèles** | le modèle de langage local et l’état des modèles de vision ([Modèles](#models)) |
| **Guide** | ce manuel, avec son sommaire et un champ de recherche ([L’aide dans l’application](#help)) |
| **Réglages** (en bas) | la boîte de dialogue Réglages ([Réglages](#settings)) |

**Réglages** est une boîte de dialogue qui s’affiche par-dessus la vue en
cours, et non une vue distincte.

## Calques {#layers}

Le panneau **Calques** active et désactive les surcouches dessinées sur
l’image. Chaque calque comporte une case à cocher et un petit carré de la
couleur de sa métafonction. Les calques ne changent que ce que vous voyez à
l’écran et dans l’export **PNG** ; ils ne modifient pas l’analyse.

| Calque | Métafonction | Actif au départ | Ce qu’il dessine |
|---|---|---|---|
| **Participants** | représentationnelle | oui | un cadre autour de chaque participant (*participant*), avec son nom et ses rôles |
| **Vecteurs de processus** | représentationnelle | oui | les vecteurs (*vectors*) qui réalisent un processus : actions, lignes du regard, lignes reliant des participants |
| **Lignes diagonales** | représentationnelle | non | les autres lignes marquées trouvées dans l’image, qui ne relient aucun participant |
| **Visages et regard** | interactive | oui | un cadre autour de chaque visage, étiqueté *Demande* ou *Offre* (*demand*, *offer*) avec la rotation de la tête en degrés, et une flèche indiquant la direction de la tête |
| **Point de fuite** | interactive | non | un réticule sur le point de fuite, lorsqu’il se trouve dans l’image |
| **Grille sémiotique** | compositionnelle | oui | la grille 3 × 3 ou 2 × 2, avec l’étiquette de chaque zone (par exemple *Centre*, *Donné*, *Idéal* ; *Centre*, *Given*, *Ideal*) |
| **Parcours de lecture** | compositionnelle | oui | les points saillants, numérotés à partir du plus saillant |
| **Lignes de cadre** | compositionnelle | non | les lignes qui divisent l’image en régions distinctes |
| **Carte de saillance** | compositionnelle | non | la carte de saillance en surcouche colorée |
| **Texte verbal** | compositionnelle | oui | un contour en pointillés autour de chaque bloc de texte lu dans l’image |

Le curseur **Opacité de la carte**, sous la liste, règle l’intensité avec
laquelle la carte de saillance recouvre l’image (60 % au départ).

Lorsque l’onglet Représentationnelle, Interactive ou Compositionnelle est
sélectionné, les surcouches des deux autres métafonctions sont estompées,
afin que celle que vous lisez ressorte.

## L’image {#stage}

La colonne centrale affiche l’image en pleine résolution, surmontée des
surcouches.

- **Zoom** : faites défiler au-dessus de l’image pour zoomer, jusqu’à
  800 %. Le niveau de zoom apparaît en bas à droite avec l’indication
  *double-clic pour ajuster*.
- **Déplacement** : une fois l’image agrandie, faites-la glisser pour la
  déplacer.
- **Ajustement** : double-cliquez sur l’image pour revenir à la vue
  d’ensemble.
- **Mise en évidence** : pointer un participant, un vecteur, un visage ou
  une zone dans l’Inspecteur le met en évidence sur l’image.
- **PNG** (en haut à droite) enregistre l’image en taille réelle avec les
  surcouches visibles à ce moment-là, sous le nom
  `<image name>_semiovis.png`. Activez ou désactivez d’abord les calques
  pour choisir ce que montre l’image.

Lorsque l’onglet Représentationnelle est sélectionné, une barre d’outils en
haut à gauche propose **Observer**, **Participant**, **Action** et
**Regard**. **Observer** est le mode normal ; les trois autres permettent de
dessiner sur l’image pour corriger la lecture représentationnelle. Voir
[L’éditeur](#editor).

Vous pouvez déposer des fichiers image n’importe où dans la vue Analyse
pour les ajouter à la session : le message *Déposez pour ajouter les
images* confirme la zone de dépôt.

## Le bandeau de miniatures {#filmstrip}

Sous l’image, le bandeau de miniatures affiche une vignette de chaque image
de la session, dans l’ordre où elles ont été ajoutées.

- Cliquez sur une vignette pour ouvrir l’image correspondante. Toute
  analyse qui lui manque, ou dont les réglages ont changé depuis son
  exécution, démarre aussitôt.
- Une icône qui tourne sur une vignette signale une analyse en cours ; une
  icône d’avertissement rouge signale un échec. Ouvrez l’image pour voir
  l’erreur et cliquez sur **Réessayer**.
- Pointez une vignette et cliquez sur la petite croix dans son coin pour
  retirer l’image de la session. Ses analyses en cours sont annulées. Cette
  action est irréversible.
- Le bouton **+** (**Ajouter des images**) ajoute des fichiers ; le bouton
  dossier situé à côté (**Ajouter un dossier d’images**) ajoute toutes les
  images d’un dossier. Voir [Ajouter de nombreuses
  images](#adding-images).

Les problèmes d’import (un fichier qui n’est pas une image, un fichier de
plus de 50 Mo) sont listés à côté des boutons ; cliquez sur la croix pour
les masquer.

## Réglages d’analyse {#analysis-settings}

Le bloc **Réglages d’analyse**, dans le panneau Calques, affiche les
réglages dont dépendent les résultats en cours :

- **Lecture** : *Gauche → droite* ou *Droite → gauche* ;
- **Codage** : l’orientation de codage (*coding orientation* : Naturaliste,
  Sensoriel, Technologique, Abstrait) ;
- **Grille** : 3 × 3 ou 2 × 2 ;
- **Saillance** : la méthode de saillance (Résidu spectral, Itti–Koch ou
  Apprise (UNISAL)).

**Modifier…** ouvre la boîte de dialogue Réglages. L’édition du livre n’est
pas indiquée ici ; elle se trouve dans la même boîte de dialogue. Le rôle
de chaque réglage est décrit dans [Réglages](#settings).

## Contexte pour l’interprète {#context}

Une fois une image ouverte, le panneau Calques se termine par une zone de
texte, **Contexte pour l’interprète**. Écrivez-y ce que l’image seule ne
peut pas dire : où elle a été publiée, qui l’a faite, pour qui, quand. Par
exemple : *Première page d’un quotidien national, mars 2020, pendant le premier
confinement.*

- Le contexte est transmis au moteur d’interprétation avec les
  caractéristiques mesurées, afin que le texte puisse situer l’image dans
  son cadre. Il ne modifie aucune étiquette.
- Il est envoyé avec chaque nouvelle analyse et chaque texte réécrit. Pour
  l’appliquer aux textes déjà rédigés, cliquez sur **Régénérer** dans leurs
  cartes **Interprétation**.
- Il est conservé dans les fichiers de projet et dans la colonne `context`
  de l’export CSV.
- Si vous utilisez un moteur cloud, le contexte est envoyé au fournisseur
  avec l’image.

## L’aide dans l’application {#help}

Ce manuel fait partie de l’application. On y accède de trois façons :

- le bouton **?** placé à côté du titre de chaque onglet de l’Inspecteur,
  du panneau **Calques**, de la barre d’outils d’édition et de chaque vue
  (**Corpus**, **Fiabilité**, **Rapport**, **Modèles**, **Réglages**) ouvre
  le manuel dans un panneau à droite, à la section consacrée à cette partie
  de l’écran ;
- **F1**, ou **Cmd+?** sur macOS et **Ctrl+?** sur Windows, fait de même
  pour l’endroit où vous vous trouvez : l’onglet affiché dans **Analyse**,
  la vue, ou la boîte de dialogue Réglages lorsqu’elle est ouverte ;
- la vue **Guide** de la barre latérale affiche le manuel complet avec son
  sommaire et un champ de recherche.

Dans le panneau d’aide, les liens vers d’autres sections les ouvrent dans
le panneau, et la flèche en haut permet de revenir en arrière. **Ouvrir le
manuel** affiche la même section dans la vue **Guide** ; **Échap** ferme le
panneau. Un PDF du manuel est joint à chaque version sur la page GitHub du
projet ; la vue **Guide** y renvoie.

![Le panneau d’aide ouvert depuis le bouton **?** de l’onglet Texte.](img/04-help.png)

## L’Inspecteur {#inspector}

L’Inspecteur, à droite, affiche les résultats de l’onglet sélectionné dans
l’en-tête. Sa première ligne nomme l’onglet et les chapitres du livre sur
lesquels il s’appuie, par exemple *Représentationnelle · Chap. 2–3*.

| Onglet | Chapitres | Contenu principal |
|---|---|---|
| **Représentationnelle** | 2–3 | Structure, Participants, Vecteurs, Interprétation |
| **Interactive** | 4–5 | Contact, Visages et leur Regard, Distance sociale, Angle vertical et horizontal, Validité (Modalité) avec l’Orientation de codage, Interprétation |
| **Compositionnelle** | 6 | Composition, Valeur informationnelle par zone, Parcours de lecture, Encadrement, Interprétation |
| **Couleur** | 5–7 | Couleurs dominantes, Traits distinctifs de la couleur, Température par zone |
| **Matérialité** | 7 | Technologie de production, Ce que montre le fichier, Surface |
| **Texte** | 6 | Texte dans la composition, ses quatre étiquettes de placement, Relation image–texte |

Les trois premiers onglets se terminent aussi par une carte **Entre
métafonctions** : une ligne pour la structure, le contact, la distance,
l’angle, la composition et le parcours de lecture, après votre révision.
Cliquez sur une ligne pour aller à l’onglet correspondant.

### Progression, erreurs et résultats périmés {#run-states}

Le haut de l’Inspecteur indique l’état de l’analyse dont dépend l’onglet :

- *Analyse de la métafonction …* avec **Annuler** pendant la première
  exécution ; *Mise à jour…* avec **Annuler** lorsqu’elle s’exécute à
  nouveau sur un résultat antérieur.
- *En attente…* avec un bouton **Analyser** lorsque l’analyse n’a pas été
  lancée, par exemple après que vous l’avez annulée.
- **L’analyse a échoué**, la raison, et **Réessayer**.
- *Les réglages ont changé depuis cette analyse.* avec un bouton **Mettre à
  jour** lorsque le résultat a été calculé avec d’autres réglages ou une
  autre édition. L’ancien résultat reste affiché jusqu’à ce que vous le
  mettiez à jour.

Vos confirmations et vos modifications sont conservées lorsqu’une analyse
s’exécute à nouveau : elles sont appliquées au nouveau résultat, et son
texte est réécrit en conséquence. Voir [Réviser et corriger les
étiquettes](#review).

### La carte Interprétation {#inspector-interpretation}

La carte **Interprétation** affiche le texte de la métafonction. Une ligne
sous le texte indique quel moteur l’a rédigé : le modèle local, les règles,
un fournisseur cloud, ou *le meilleur moteur disponible* lorsque le moteur
est réglé pour choisir lui-même. Après que vous avez modifié une étiquette,
la carte affiche *Réécrit après vos modifications.* **Régénérer** rédige à
nouveau le texte : il le réécrit à partir de vos étiquettes corrigées si
vous en avez modifié, sinon il relance l’analyse. Voir [La carte
Interprétation](#interpretation-card) dans le chapitre [Texte
d’interprétation](#interpretation).
