# Signification compositional {#compositional}

L’onglet **Compositional** code la manière dont les éléments de l’image
s’organisent en un tout : l’information value, la salience, le framing et
le reading path (*Reading Images*, chap. 6). L’en-tête de l’onglet
indique **Compositional · Chap. 6**. La couleur, la materiality et le
texte verbal sont calculés dans la même analyse et disposent de leurs
propres onglets (voir [Colour](#colour), [Materiality](#materiality),
[Texte verbal et image](#text)).

![L’onglet Compositional avec les calques Grille sémiotique, Reading path et Carte de saliency activés.](img/07-compositional-tab.png)

## Ce que montre l’onglet {#compositional-tab}

- **Composition** : l’étiquette principale, avec **Confirmer** et
  **Modifier…**.
- **Information value par zone** : une case par zone de la grille
  (3 × 3 ou 2 × 2, à définir dans Réglages), ombrée selon la salience.
  Chaque case indique son rôle dans la composition (*Given*, *New*,
  *Ideal*, *Real*, *Centre*), son poids, et *personne* lorsqu’une figure
  humaine s’y trouve. Survolez une case, ou atteignez-la au clavier, pour
  mettre la zone en évidence sur l’image.
- **Reading path** : la forme du parcours, avec **Confirmer** et
  **Modifier…**, et le nombre de pics de salience qu’il parcourt.
- **Framing** : deux barres, **Connexion** et **Déconnexion**, et les
  décomptes qui les sous-tendent : **Lignes de cadre**, **Ruptures de
  couleur**, **Espace vide**, **Rimes de couleur**, **Rimes de forme**,
  **Vectors transversaux**.
- **Interprétation** et **Entre metafunctions**.

Les calques **Grille sémiotique**, **Reading path**, **Lignes de
cadre** et **Carte de saliency** montrent les mêmes éléments sur l’image ;
le curseur **Opacité de la carte**, sous la liste des calques, règle
l’intensité avec laquelle la carte la recouvre (voir [Calques](#layers)).

## La salience et la carte de saliency {#compositional-salience}

Tout, dans cet onglet, part d’une *carte de saliency* : une estimation,
pour chaque point de l’image, de la force avec laquelle il attire le
regard. Le livre traite la salience comme une affaire de taille, de
netteté, de contraste tonal et chromatique, de position au premier plan et
de présence de personnes (2e éd., p. 202 ; 3e éd., p. 211). Un modèle de
saliency en donne une approximation, et non la lecture d’un spectateur
particulier.

Choisissez la méthode sous **Saliency** dans [Réglages](#settings) :

- **Résidu spectral** (par défaut) : une méthode rapide qui signale ce qui
  se détache de la texture régulière de l’image.
- **Itti–Koch** : le modèle classique fondé sur les contrastes de couleur,
  d’intensité et d’orientation.
- **Apprise (UNISAL, oculométrie ; modèle facultatif)** : un réseau de
  neurones entraîné sur des données d’oculométrie. Il est facultatif ; la
  vue **Modèles** indique s’il est chargé.

> **Remarque.** Si vous choisissez la méthode apprise alors qu’UNISAL n’est
> pas installé, l’analyse utilise le résidu spectral et la carte **Information
> value par zone** le signale : *Le modèle de saliency appris
> n’est pas installé : le résidu spectral a été utilisé.* La ligne
> **Saliency apprise (facultative)** dans **Modèles** indique s’il est
> chargé.

Pour chaque zone, SemioVis calcule aussi un *poids visuel* qui ajoute à la
saliency moyenne la densité des contours, le contraste tonal et la
netteté, et enregistre les autres facteurs nommés par le livre (contraste
chromatique, part de premier plan d’après la carte de profondeur, nombre
d’objets, figures humaines). Les pondérations sont un choix de SemioVis.
Les cases de **Information value par zone** affichent ce poids.

## Information value {#compositional-information-value}

L’étiquette **Composition** détermine d’abord si l’image est *centred*
ou *polarized* (dans la 3e édition, *oppositional*), puis son sous-type.
Règles complètes :
[le document des règles](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Compositional meaning*.

### Compositions centred {#compositional-centred}

L’image est centred lorsque la zone centrale concentre nettement plus de
salience que la périphérie, ou lorsqu’un triptych est détecté (2e éd.,
p. 194–196 ; 3e éd., p. 198–202). Sous-types :

- **Centred · centre–margin** : un Centre contient le noyau de
  l’information, les Margins en dépendent (2e éd., p. 194–196 ; 3e éd.,
  p. 198–202).
- **Centred · triptych** : un Mediator au centre fait le lien entre deux
  éléments latéraux (2e éd., p. 198–200 ; 3e éd., p. 202–204). SemioVis le
  repère sous la forme de trois bandes saillantes séparées par deux creux,
  ou de deux longues lignes de cadre divisant trois panneaux,
  horizontalement ou verticalement.
- **Centred · circular** : des éléments disposés tout autour du Centre,
  détectés lorsque toutes les zones de marge sont remplies de manière
  égale (2e éd., p. 209). La 3e édition ne compte plus la composition
  circular parmi les types de composition, mais seulement comme une forme
  du reading path (3e éd., p. 215). Lorsque la 3e édition est
  sélectionnée, une disposition circulaire est signalée comme
  centre–margin, et le menu présente l’option sous la forme *Centred ·
  circular (2e éd.)*.

### Compositions polarized (oppositional) {#compositional-polarized}

Dans le cas contraire, l’image est polarized, selon un axe ou les deux :

- **Given–New** : la gauche est le Given, le point de départ familier ; la
  droite est le New, le message (2e éd., p. 181 ; 3e éd., p. 185–190).
- **Ideal–Real** : le haut est l’Ideal, la promesse généralisée ; le bas
  est le Real, concret et pratique (2e éd., p. 186–187 ; 3e éd.,
  p. 190–198).
- **Given–New et Ideal–Real** : les deux à l’œuvre (2e éd., p. 197 ;
  3e éd., p. 202–203).

Un axe est présent lorsque la salience se situe dans un tiers extérieur
plutôt qu’au milieu, ou lorsqu’un côté l’emporte nettement sur l’autre. Les
rapports retenus sont des choix de SemioVis.

### Lecture de droite à gauche {#compositional-rtl}

Pour les cultures qui lisent de droite à gauche, le livre note que le Given
et le New changent de côté (2e éd., p. 181). Réglez **Sens de lecture**
sur **De droite à gauche (arabe, hébreu)** dans Réglages. Les étiquettes de
zone placent alors le New à gauche et le Given à droite, le reading path
linéaire vers l’avant va de droite à gauche, et l’étiquette Given–New
texte–image de l’onglet **Text** est elle aussi inversée. Comme pour tout
réglage d’analyse, un changement marque les résultats comme périmés.

## Reading path {#compositional-path}

Le reading path (2e éd., p. 204–208 ; 3e éd., p. 211–215) est
prédit à partir de la carte de saliency : jusqu’à dix pics de salience,
éloignés du bord, parcourus du plus élevé au plus faible. Le calque
**Reading path** dessine le parcours et numérote les neuf premiers
points.

SemioVis en nomme la forme :

- **gauche → droite**, **droite → gauche**, **haut → bas** : la plupart des
  étapes conservent une même direction ;
- **Z pattern** : le parcours descend en revenant au moins deux fois sur
  lui-même d’un côté à l’autre ;
- **circular** : le parcours se termine près de son point de départ ;
- **irregular** : aucun des cas ci-dessus.

Le menu sous **Modifier…** propose aussi **Spiral (défini par vous ; non
détecté)** : SemioVis ne l’attribue jamais, l’option est là pour
l’analyste. Les proportions utilisées pour qualifier un parcours de
linéaire ou de circular sont des choix de SemioVis.

## Framing {#compositional-framing}

Le framing est le degré auquel les éléments sont déconnectés ou
connectés (2e éd., p. 203–204 ; 3e éd., p. 204–210). SemioVis compte :

- les moyens de **déconnexion** : longues **Lignes de cadre**, régions
  d’**Espace vide** et **Ruptures de couleur** (différences de couleur
  marquées entre zones voisines) ;
- les moyens de **connexion** : **Rimes de couleur** (couleur semblable
  d’une zone à l’autre), **Rimes de forme** (contours semblables dans
  différentes zones) et **Vectors transversaux** entre les zones.

Les deux barres en font la somme sous la forme d’un score de connexion et
d’un score de déconnexion, de 0 à 1. Le framing n’a pas d’étiquette à
confirmer : lisez les deux scores en regard du calque **Lignes de cadre**.

![La carte Framing à côté de l’image, avec le calque Lignes de cadre activé.](img/07-framing.png)

## Réviser l’onglet {#compositional-review}

1. Activez **Carte de saliency** et vérifiez si les zones chaudes
   correspondent à ce qui attire votre regard. Si ce n’est pas le cas,
   essayez une autre méthode de saliency avant de réviser les étiquettes.
2. Révisez **Composition**. Utilisez **Modifier…** pour choisir l’une des
   six options ; l’interprétation est réécrite selon votre choix. Les cases
   des zones conservent les étiquettes de l’analyse automatique.
3. Activez **Reading path** et révisez sa forme de la même manière.

## Erreurs typiques {#compositional-errors}

- **La salience n’est pas l’attention.** Un modèle de saliency réagit au
  contraste et à la texture. Un ciel lumineux, un fond à motifs ou une
  bordure blanche peuvent l’emporter sur la figure qu’un spectateur regarde
  en premier. Les visages et le texte attirent davantage le regard que ces
  modèles ne le prévoient.
- **Centred par défaut.** Un sujet unique au milieu d’un fond uni relève,
  selon la règle, de la composition centre–margin, même lorsqu’il se lit
  comme un portrait symbolic sans véritables Margins.
- **Des axes nés d’un déséquilibre.** Un seul côté chargé suffit à créer un
  axe Given–New. Vérifiez que les deux côtés sont des éléments
  distincts, et non une seule figure décentrée.
- **Des triptychs nés de cadres.** Deux longues lignes verticales
  (encadrements de porte, colonnes) peuvent produire un triptych. Vérifiez
  qu’il y a bien trois unités d’information.
- **La taille de la grille compte.** La décision entre centred et polarized
  ne dépend pas de la grille, mais la grille 2 × 2 n’a pas de case
  centrale : ses zones portent les étiquettes Given/New et Ideal/Real
  même dans une image centred, et la composition circular n’y est jamais
  détectée. Utilisez la grille 3 × 3 pour les compositions centred.
- **L’ordre du reading path.** La numérotation suit la salience, et
  non l’ordre qu’un lecteur suivrait dans une mise en page comportant du
  texte ; considérez-la comme une prédiction.
