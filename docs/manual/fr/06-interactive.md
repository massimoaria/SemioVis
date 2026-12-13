# Signification interactive et validity {#interactive}

L’onglet **Interactive** code la relation que l’image établit entre les
personnes représentées et le spectateur : le contact, la social distance,
le vertical angle et le horizontal angle (*Reading Images*, chap. 4), et la
modality, que la 3e édition appelle *validity* (chap. 5). L’en-tête de
l’onglet indique **Interactive · Chap. 4–5**.

![L’onglet Interactive pour la photographie de trois personnes en conversation, avec les calques Visages et regard et Point de fuite activés.](img/06-interactive-tab.png)

## Ce que montre l’onglet {#interactive-tab}

- **Contact** : *Demand* ou *Offer* en grands caractères, suivi du nombre
  de visages qui vous regardent (« 2 visages sur 3 vous regardent ») ou de
  *aucun visage*, et de la définition avec sa page.
- **Visages** : un bloc par visage, le plus grand en premier. Chacun
  commence par une ligne comme « Visage 1 · close-up shot · tête tournée
  de 12° · semble heureux » (l’expression n’est affichée que si le modèle
  d’expressions est assez sûr de lui), suivie d’un champ **Regard** à
  confirmer ou à modifier. Survoler un bloc met le visage en évidence sur
  l’image.
- **Social distance (figure principale)**, **Vertical angle** et
  **Horizontal angle**, chacun avec **Confirmer** et **Modifier…**. Le
  vertical angle porte sa relation de power (*viewer power*, *equality*,
  *subject power*), le horizontal angle son involvement (*high
  involvement*, *low involvement*).
- **Modality** (2e édition) ou **Validity** (3e édition) : un score, un
  radar à huit axes des marqueurs et le menu **Coding orientation**.
- **Interprétation** et **Entre metafunctions**, comme dans les autres
  onglets.

Sur l’image, **Visages et regard** entoure chaque visage, d’un trait bleu
plein pour une demand et d’un pointillé gris pour une offer, avec une
pastille indiquant le regard et la rotation de la tête (par exemple
« Demand · 8° »), et **Point de fuite** marque le point utilisé pour
le vertical angle lorsqu’il a été trouvé (voir [Calques](#layers)).

## Contact {#interactive-contact}

Le contact est codé **visage par visage** et résumé pour l’image. Un
visage relève de la *demand* lorsque la tête fait face au spectateur, de
l’*offer* dans le cas contraire (2e éd., p. 118 et p. 119–120 ; 3e éd.,
p. 117 et p. 118–119). Le contact de l’image est celui de la majorité des
visages : demand seulement lorsque plus de la moitié des visages sont des
demands. Une image sans visage est présentée comme une offer.

Le livre définit la demand comme un regard qui croise celui du spectateur
et ne donne aucun angle. SemioVis estime l’orientation de la tête, non la
direction des yeux, et considère un visage comme frontal dans une marge de
rotation et d’inclinaison qui relève d’un choix de SemioVis (valeurs dans
[le document des règles](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Interactive meaning*).

Pour réviser, définissez le **Regard** de chaque visage. L’intitulé
**Contact** suit vos choix ; il n’a pas de boutons propres.

## Social distance {#interactive-distance}

La social distance se lit d’après le *plan* (*shot*), c’est-à-dire la
part du corps de la figure principale que montre le cadre (2e éd.,
p. 124–129 ; 3e éd., p. 123–129). La figure principale est la personne
dont le visage est le plus grand ou, en l’absence de visage, la plus
grande personne. SemioVis repère la partie visible la plus basse du corps
(tête, épaules, taille, genoux, chevilles) à partir des points clés de la
posture et fait correspondre le plan à une distance :

| Plan | Distance |
|---|---|
| extreme close-up | intimate |
| close-up, medium close | personal |
| medium, medium long | social |
| long | public |
| very long | very public |

Lorsque la figure est entièrement visible, sa hauteur dans le cadre
distingue les plans medium long, long et very long. Sans points clés,
c’est la hauteur du cadre de la personne qui est utilisée ; sans corps, la
taille du visage. La correspondance entre les plans et les cinq distances
du livre, ainsi que les limites de hauteur, sont des choix de SemioVis.

Le champ n’est affiché que si l’image contient un visage ou une personne.
Révisez-le avec **Modifier…** : les options sont **Intimate**,
**Personal**, **Social**, **Public**, **Very public**.

## Vertical angle {#interactive-vertical}

Le vertical angle réalise le power (2e éd., p. 140 ; 3e éd., p. 138–140) :
le **High angle** donne le pouvoir au spectateur (viewer power), l’**Eye
level** exprime l’equality, le **Low angle** donne le pouvoir au
participant (subject power).

SemioVis cherche le point où convergent les lignes presque verticales. Des
lignes convergeant sous l’image indiquent que l’appareil regardait vers le
bas (high angle) ; au-dessus, vers le haut (low angle) ; un point très
éloigné, ou des verticales parallèles, indiquent un angle eye level. Les
contours des personnes elles-mêmes sont écartés. Lorsqu’il y a trop peu de
lignes verticales, c’est l’inclinaison des visages tournés vers le
spectateur qui est utilisée ; sans eux, le résultat est « eye level ». Le
nombre de lignes requis et la distance considérée comme « éloignée » sont
des choix de SemioVis.

## Horizontal angle {#interactive-horizontal}

Le horizontal angle réalise l’involvement (2e éd., p. 136 ; 3e éd.,
p. 133–138) : **Frontal** pour l’involvement, **Oblique** pour le
détachement (*detachment*). SemioVis utilise, dans l’ordre, la rotation
médiane des visages, la rotation du torse de la personne principale
(d’après le rapport entre la largeur des épaules et la longueur du torse)
et, dans les scènes sans personnes, la position horizontale du point de
fuite. Les limites entre frontal et oblique sont des choix de SemioVis.

## Modality ou validity {#interactive-modality}

La 3e édition rebaptise la modality *validity* ; l’application suit
l’édition choisie dans [Réglages](#edition). SemioVis mesure les huit
marqueurs du livre (2e éd., p. 160–161 ; 3e éd., p. 156–158) sur une
échelle de 0 à 1. Sur le radar, ils sont étiquetés :

- **Saturation**, **Differentiation**, **Modulation** (les trois marqueurs
  de couleur) ;
- **Contexte** (contextualization), **Détail** (representation),
  **Depth**, **Illumination**, **Brightness**.

Les marqueurs sont présentés sous forme de profil, sans être additionnés,
car ils peuvent évoluer en sens opposés dans une même image. Le contour bleu
plein correspond à *cette image* ; le contour en pointillés indique, pour
chaque marqueur, la valeur la plus réelle selon la coding orientation en
vigueur.

### Coding orientations {#interactive-coding}

Ce qui compte comme « réel » dépend de la coding orientation (2e éd.,
p. 165–166 ; 3e éd., p. 159–165). Choisissez-la dans le menu
**Coding orientation** en bas de la carte, ou dans Réglages :

- **Naturalistic** : le critère du réalisme photographique ; le score est
  le plus élevé lorsque les marqueurs se situent près d’un niveau
  photographique typique.
- **Sensory** : plus est plus réel (images saturées, profondes, richement
  modulées, comme dans la publicité alimentaire ou celle des parfums).
- **Technological** : moins est plus réel (l’aspect dépouillé d’un schéma
  ou d’un plan technique).
- **Abstract** : la réduction de la couleur, du contexte, du détail et de
  la profondeur compte comme plus réelle (images scientifiques et
  artistiques).

Le **score** est calculé pour l’orientation choisie. Les formules et la
norme photographique sont des choix de SemioVis qui suivent la forme des
échelles du livre ; ce ne sont pas des valeurs tirées du livre (voir [le document des règles](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Modality /
validity*).

Changer d’orientation marque les résultats interactifs de l’image comme
périmés : l’inspecteur affiche **Les réglages ont changé depuis cette
analyse.** avec un bouton **Mettre à jour**. L’orientation est un réglage
d’analyse : elle s’applique donc à toute la session, et non à une seule
image (voir [Réglages d’analyse](#analysis-settings)).

> **Remarque.** Le score de modality et la coding orientation n’ont pas
> de boutons **Confirmer** ou **Modifier…**. Choisissez l’orientation qui
> convient au contexte de l’image ; le profil lui-même est une mesure, non
> une étiquette.

![Le radar de validity (modality) : le profil de cette image comparé à la validity maximale pour la coding orientation.](img/06-modality-radar.png)

## Erreurs typiques {#interactive-errors}

- **Les yeux ou la tête.** Une tête de trois quarts dont les yeux fixent
  l’objectif est une demand au sens du livre, mais peut être codée comme
  une offer ; une tête de face dont les yeux regardent ailleurs peut être
  codée comme une demand. Vérifiez chaque visage.
- **Visages manqués.** Les profils, les visages très petits, ceux qui sont
  dans l’ombre et les visages dessinés ne sont souvent pas détectés ; le
  contact est alors déterminé par les visages trouvés, ou fixé à « offer ».
  Le calcul de fiabilité considère qu’une image sans visage détecté n’a pas
  d’étiquette de contact (voir [Fiabilité](#reliability)).
- **Corps recadrés.** Une figure coupée par le bord du cadre, ou cachée
  derrière une table, peut être lue comme un plan plus serré que prévu.
- **Plusieurs personnes.** La distance n’est codée que pour la figure
  principale. Dans les scènes de groupe, décidez sur quelle figure la
  lecture doit reposer.
- **Architecture et appareil incliné.** Les verticales convergentes des
  bâtiments sont un bon indice ; un appareil pivoté ou une scène sans
  verticales ne l’est pas, et le recours à l’inclinaison des visages est un
  indice faible.
- **Orientation laissée par défaut.** Le score est relatif à
  l’orientation. Un schéma évalué selon l’orientation naturalistic paraît
  faible en modality pour une mauvaise raison.
