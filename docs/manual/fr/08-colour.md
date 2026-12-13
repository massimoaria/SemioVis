# Couleur {#colour}

L’onglet **Couleur** décrit la couleur de l’image à l’aide des *traits
distinctifs* de la couleur (*distinctive features* of colour) exposés dans
*Reading Images*, chap. 7, *Materiality and meaning* (2e éd., p. 233–235 ;
3e éd., p. 244–247). Le livre ne traite pas la couleur comme une grammaire
à part : chaque couleur combine des valeurs sur plusieurs échelles, et
chaque échelle porte un potentiel de sens que le contexte réalise. L’en-tête
de l’onglet indique **Couleur · Chap. 5–7**, car la couleur intervient
aussi dans la modalité (*modality*, chap. 5) et dans l’encadrement
(*framing*, chap. 6).

L’onglet est rempli par l’analyse compositionnelle. Il n’a ni étiquette à
confirmer ou à modifier, ni texte d’interprétation propre : c’est une
description à lire en regard des autres onglets.

![L’onglet Couleur pour une affiche saturée, avec les couleurs dominantes et les échelles des traits.](img/08-colour-tab.png)

## Ce que montre l’onglet {#colour-tab}

- **Palette** : une bande des couleurs dominantes, chacune aussi large que
  sa part dans l’image.
- **Couleurs dominantes** : une ligne par couleur de la palette, avec son
  code hexadécimal, une courte description dans les termes du livre (par
  exemple « clair, intense, chaud, pur ») et sa part dans l’image.
- **Traits distinctifs de la couleur** : une échelle par trait, de 0 à 1,
  avec ses deux pôles, sa valeur et une définition d’une ligne accompagnée
  de la page.
- **Température par zone** : chaque zone de la grille qualifiée de
  *chaud*, *neutre* ou *froid* (*warm*, *neutral*, *cool*), et une phrase
  indiquant combien de paires de zones la couleur relie et sépare (voir
  [Encadrement](#compositional-framing)).

## Les traits distinctifs {#colour-features}

| Échelle | Pôles (de 0 à 1) | Ce que mesure SemioVis | Pages |
|---|---|---|---|
| **Valeur** (*value*) | de sombre à clair | Clarté moyenne | 2e éd., p. 233 ; 3e éd., p. 245 |
| **Saturation** (*saturation*) | de pâle, délavé à intense | Saturation moyenne | 2e éd., p. 233–234 ; 3e éd., p. 245 |
| **Pureté** (*purity*) | d’hybride à pur | Proximité des teintes avec une teinte désignée par un nom courant unique (rouge, orange, jaune, vert, bleu, violet, rose) ; les gris sont exclus | 2e éd., p. 234 ; 3e éd., p. 245–246 |
| **Modulation** (*modulation*) | de plat à modulé | Variation de la couleur à l’intérieur des régions | 2e éd., p. 234 ; 3e éd., p. 246 |
| **Différenciation** (*differentiation*) | de monochrome à palette variée | Nombre de teintes distinctes utilisées | 2e éd., p. 234–235 ; 3e éd., p. 247 |
| **Teinte** (*hue*) | de bleu, froid à rouge, chaud | Chaleur des teintes, du bleu au rouge orangé | 2e éd., p. 235 ; 3e éd., p. 247 |
| **Transparence** (*transparency*) | d’opaque à transparent | Non mesurée | 3e éd., p. 246 |
| **Luminosité** (*luminosity*) | de mat à lumineux | Part de pixels très clairs et saturés, les couleurs qui semblent briller | 3e éd., p. 246–247 |

La transparence et la luminosité sont des traits propres à la 3e édition :
l’onglet ne les affiche que lorsque la 3e édition est sélectionnée. La
transparence est listée mais toujours vide, car dans les pixels une couleur
transparente ne se distingue pas d’une couleur pâle.

La pureté et la teinte ne sont calculées que sur les pixels colorés. Dans
une image en noir et blanc ou presque grise, elles affichent un tiret et
*aucune couleur à mesurer*.

Chaque mesure, y compris la liste des teintes focales et l’échelle de
chaleur, est un choix de SemioVis : le livre définit les échelles mais ne
donne aucun moyen de les mesurer (détails dans [le document des règles](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Colour*).

> **Remarque.** **Saturation**, **Différenciation** et **Modulation** sont
> les mêmes valeurs que les trois marqueurs de couleur de la modalité ou de
> la validité dans l’onglet **Interactive**, de sorte que les deux onglets ne
> se contredisent jamais (voir [Modalité ou
> validité](#interactive-modality)).

## Lire l’onglet {#colour-reading}

1. Commencez par la palette et les couleurs dominantes : elles indiquent
   quelles couleurs portent l’image, et dans quelle proportion.
2. Lisez les échelles comme un profil. Une valeur proche du milieu d’une
   échelle dit peu de chose ; c’est aux extrêmes qu’un potentiel de sens a
   des chances d’être réalisé (saturation intense, palette monochrome,
   couleur en aplat).
3. Rapportez le profil au contexte. Les définitions placées sous chaque
   échelle énoncent le potentiel de sens ; qu’il s’applique ou non dépend du
   genre, de la culture et du reste de l’image.
4. Examinez **Température par zone** en même temps que l’onglet
   **Compositionnelle** : la couleur peut distinguer le Donné (*Given*) du
   Nouveau (*New*), ou faire rimer des zones entre elles et les lier.

## Erreurs typiques {#colour-errors}

- **Éclairage et balance des blancs.** Une dominante chaude due à une
  lumière au tungstène ou à un coucher de soleil fait monter l’échelle de
  teinte pour des raisons photographiques, et non de conception.
- **Compression et bruit.** Les artefacts JPEG et le bruit du capteur font
  monter la modulation ; un graphisme en aplats fortement compressé peut
  paraître modulé.
- **Bordures et fonds.** Une large bordure blanche ou noire entre dans
  toutes les mesures. Recadrez l’image si la bordure ne fait pas partie de
  ce que vous analysez.
- **Cyan et autres teintes mixtes.** Le cyan, le turquoise et les teintes
  semblables comptent comme hybrides sur l’échelle de pureté, conformément à
  l’exemple de couleur mélangée donné par le livre ; une couleur de marque de
  ce type n’est « impure » en aucun autre sens.
- **La luminosité n’est pas la brillance (*lustre*).** La mesure détecte les couleurs
  lumineuses, de type écran. Les surfaces réfléchissantes (métal, vernis) ne
  sont pas détectées.
