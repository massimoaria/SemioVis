# Signification compositionnelle {#compositional}

L’onglet **Compositionnelle** code la manière dont les éléments de l’image
s’organisent en un tout : la valeur informationnelle (*information value*),
la saillance (*salience*), l’encadrement (*framing*) et le parcours de
lecture (*reading path*) (*Reading Images*, chap. 6). L’en-tête de l’onglet
indique **Compositionnelle · Chap. 6**. La couleur, la matérialité et le
texte verbal sont calculés dans la même analyse et disposent de leurs
propres onglets (voir [Couleur](#colour), [Matérialité](#materiality),
[Texte verbal et image](#text)).

![L’onglet Compositionnelle avec les calques Grille sémiotique, Parcours de lecture et Carte de saillance activés.](img/07-compositional-tab.png)

## Ce que montre l’onglet {#compositional-tab}

- **Composition** : l’étiquette principale, avec **Confirmer** et
  **Modifier…**.
- **Valeur informationnelle par zone** : une case par zone de la grille
  (3 × 3 ou 2 × 2, à définir dans Réglages), ombrée selon la saillance.
  Chaque case indique son rôle dans la composition (*Donné*, *Nouveau*,
  *Idéal*, *Réel*, *Centre* ; *Given*, *New*, *Ideal*, *Real*, *Centre*),
  son poids, et *personne* lorsqu’une figure humaine s’y trouve. Survolez
  une case, ou atteignez-la au clavier, pour mettre la zone en évidence sur
  l’image.
- **Parcours de lecture** : la forme du parcours, avec **Confirmer** et
  **Modifier…**, et le nombre de points saillants qu’il parcourt.
- **Encadrement** : deux barres, **Connexion** et **Déconnexion**, et les
  décomptes qui les sous-tendent : **Lignes de cadre**, **Ruptures de
  couleur**, **Espace vide**, **Rimes de couleur**, **Rimes de forme**,
  **Vecteurs transversaux**.
- **Interprétation** et **Entre métafonctions**.

Les calques **Grille sémiotique**, **Parcours de lecture**, **Lignes de
cadre** et **Carte de saillance** montrent les mêmes éléments sur l’image ;
le curseur **Opacité de la carte**, sous la liste des calques, règle
l’intensité avec laquelle la carte la recouvre (voir [Calques](#layers)).

## La saillance et la carte de saillance {#compositional-salience}

Tout, dans cet onglet, part d’une *carte de saillance* : une estimation,
pour chaque point de l’image, de la force avec laquelle il attire le
regard. Le livre traite la saillance comme une affaire de taille, de
netteté, de contraste tonal et chromatique, de position au premier plan et
de présence de personnes (2e éd., p. 202 ; 3e éd., p. 211). Un modèle de
saillance en donne une approximation, et non la lecture d’un spectateur
particulier.

Choisissez la méthode sous **Saillance** dans [Réglages](#settings) :

- **Résidu spectral** (par défaut) : une méthode rapide qui signale ce qui
  se détache de la texture régulière de l’image.
- **Itti–Koch** : le modèle classique fondé sur les contrastes de couleur,
  d’intensité et d’orientation.
- **Apprise (UNISAL, oculométrie ; modèle facultatif)** : un réseau de
  neurones entraîné sur des données d’oculométrie. Il est facultatif ; la
  vue **Modèles** indique s’il est chargé.

> **Remarque.** Si vous choisissez la méthode apprise alors qu’UNISAL n’est
> pas installé, l’analyse utilise le résidu spectral et la carte **Valeur
> informationnelle par zone** le signale : *Le modèle de saillance appris
> n’est pas installé : le résidu spectral a été utilisé.* La ligne
> **Saillance apprise (facultative)** dans **Modèles** indique s’il est
> chargé.

Pour chaque zone, SemioVis calcule aussi un *poids visuel* qui ajoute à la
saillance moyenne la densité des contours, le contraste tonal et la
netteté, et enregistre les autres facteurs nommés par le livre (contraste
chromatique, part de premier plan d’après la carte de profondeur, nombre
d’objets, figures humaines). Les pondérations sont un choix de SemioVis.
Les cases de **Valeur informationnelle par zone** affichent ce poids.

## Valeur informationnelle {#compositional-information-value}

L’étiquette **Composition** détermine d’abord si l’image est *centrée*
(*centred*) ou *polarisée* (*polarized* ; dans la 3e édition,
*oppositionnelle*, *oppositional*), puis son sous-type. Règles complètes :
[le document des règles](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Compositional meaning*.

### Compositions centrées {#compositional-centred}

L’image est centrée lorsque la zone centrale concentre nettement plus de
saillance que la périphérie, ou lorsqu’un triptyque est détecté (2e éd.,
p. 194–196 ; 3e éd., p. 198–202). Sous-types :

- **Centrée · centre–marge** (*centre–margin*) : un Centre (*Centre*)
  contient le noyau de l’information, les Marges (*Margins*) en dépendent
  (2e éd., p. 194–196 ; 3e éd., p. 198–202).
- **Centrée · triptyque** (*triptych*) : un Médiateur (*Mediator*) au
  centre fait le lien entre deux éléments latéraux (2e éd., p. 198–200 ;
  3e éd., p. 202–204). SemioVis le repère sous la forme de trois bandes
  saillantes séparées par deux creux, ou de deux longues lignes de cadre
  divisant trois panneaux, horizontalement ou verticalement.
- **Centrée · circulaire** (*circular*) : des éléments disposés tout autour
  du Centre, détectés lorsque toutes les zones de marge sont remplies de
  manière égale (2e éd., p. 209). La 3e édition ne compte plus la
  composition circulaire parmi les types de composition, mais seulement
  comme une forme du parcours de lecture (3e éd., p. 215). Lorsque la
  3e édition est sélectionnée, une disposition circulaire est signalée
  comme centre–marge, et le menu présente l’option sous la forme *Centrée ·
  circulaire (2e éd.)*.

### Compositions polarisées (oppositionnelles) {#compositional-polarized}

Dans le cas contraire, l’image est polarisée, selon un axe ou les deux :

- **Donné–Nouveau** (*Given–New*) : la gauche est le Donné, le point de
  départ familier ; la droite est le Nouveau, le message (2e éd., p. 181 ;
  3e éd., p. 185–190).
- **Idéal–Réel** (*Ideal–Real*) : le haut est l’Idéal, la promesse
  généralisée ; le bas est le Réel, concret et pratique (2e éd.,
  p. 186–187 ; 3e éd., p. 190–198).
- **Donné–Nouveau et Idéal–Réel** : les deux à l’œuvre (2e éd., p. 197 ;
  3e éd., p. 202–203).

Un axe est présent lorsque la saillance se situe dans un tiers extérieur
plutôt qu’au milieu, ou lorsqu’un côté l’emporte nettement sur l’autre. Les
rapports retenus sont des choix de SemioVis.

### Lecture de droite à gauche {#compositional-rtl}

Pour les cultures qui lisent de droite à gauche, le livre note que le Donné
et le Nouveau changent de côté (2e éd., p. 181). Réglez **Sens de lecture**
sur **De droite à gauche (arabe, hébreu)** dans Réglages. Les étiquettes de
zone placent alors le Nouveau à gauche et le Donné à droite, le parcours de
lecture linéaire vers l’avant va de droite à gauche, et l’étiquette
Donné–Nouveau texte–image de l’onglet **Texte** est elle aussi inversée.
Comme pour tout réglage d’analyse, un changement marque les résultats comme
périmés.

## Parcours de lecture {#compositional-path}

Le parcours de lecture (2e éd., p. 204–208 ; 3e éd., p. 211–215) est
prédit à partir de la carte de saillance : jusqu’à dix pics de saillance,
éloignés du bord, parcourus du plus saillant au moins saillant. Le calque
**Parcours de lecture** dessine le parcours et numérote les neuf premiers
points.

SemioVis en nomme la forme :

- **gauche → droite**, **droite → gauche**, **haut → bas** : la plupart des
  étapes conservent une même direction ;
- **schéma en Z** (*Z pattern*) : le parcours descend en revenant au moins
  deux fois sur lui-même d’un côté à l’autre ;
- **circulaire** : le parcours se termine près de son point de départ ;
- **irrégulier** : aucun des cas ci-dessus.

Le menu sous **Modifier…** propose aussi **Spirale (défini par vous ; non
détecté)** : SemioVis ne l’attribue jamais, l’option est là pour
l’analyste. Les proportions utilisées pour qualifier un parcours de
linéaire ou de circulaire sont des choix de SemioVis.

## Encadrement {#compositional-framing}

L’encadrement est le degré auquel les éléments sont déconnectés ou
connectés (2e éd., p. 203–204 ; 3e éd., p. 204–210). SemioVis compte :

- les moyens de **déconnexion** : longues **Lignes de cadre**, régions
  d’**Espace vide** et **Ruptures de couleur** (différences de couleur
  marquées entre zones voisines) ;
- les moyens de **connexion** : **Rimes de couleur** (couleur semblable
  d’une zone à l’autre), **Rimes de forme** (contours semblables dans
  différentes zones) et **Vecteurs transversaux** entre les zones.

Les deux barres en font la somme sous la forme d’un score de connexion et
d’un score de déconnexion, de 0 à 1. L’encadrement n’a pas d’étiquette à
confirmer : lisez les deux scores en regard du calque **Lignes de cadre**.

![La carte Encadrement à côté de l’image, avec le calque Lignes de cadre activé.](img/07-framing.png)

## Réviser l’onglet {#compositional-review}

1. Activez **Carte de saillance** et vérifiez si les zones chaudes
   correspondent à ce qui attire votre regard. Si ce n’est pas le cas,
   essayez une autre méthode de saillance avant de réviser les étiquettes.
2. Révisez **Composition**. Utilisez **Modifier…** pour choisir l’une des
   six options ; l’interprétation est réécrite selon votre choix. Les cases
   des zones conservent les étiquettes de l’analyse automatique.
3. Activez **Parcours de lecture** et révisez sa forme de la même manière.

## Erreurs typiques {#compositional-errors}

- **La saillance n’est pas l’attention.** Un modèle de saillance réagit au
  contraste et à la texture. Un ciel lumineux, un fond à motifs ou une
  bordure blanche peuvent l’emporter sur la figure qu’un spectateur regarde
  en premier. Les visages et le texte attirent davantage le regard que ces
  modèles ne le prévoient.
- **Centrée par défaut.** Un sujet unique au milieu d’un fond uni relève,
  selon la règle, de la composition centre–marge, même lorsqu’il se lit
  comme un portrait symbolique sans véritables marges.
- **Des axes nés d’un déséquilibre.** Un seul côté chargé suffit à créer un
  axe Donné–Nouveau. Vérifiez que les deux côtés sont des éléments
  distincts, et non une seule figure décentrée.
- **Des triptyques nés de cadres.** Deux longues lignes verticales
  (encadrements de porte, colonnes) peuvent produire un triptyque. Vérifiez
  qu’il y a bien trois unités d’information.
- **La taille de la grille compte.** La décision entre centrée et polarisée
  ne dépend pas de la grille, mais la grille 2 × 2 n’a pas de case
  centrale : ses zones portent les étiquettes Donné/Nouveau et Idéal/Réel
  même dans une image centrée, et la composition circulaire n’y est jamais
  détectée. Utilisez la grille 3 × 3 pour les compositions centrées.
- **L’ordre du parcours de lecture.** La numérotation suit la saillance, et
  non l’ordre qu’un lecteur suivrait dans une mise en page comportant du
  texte ; considérez-la comme une prédiction.
