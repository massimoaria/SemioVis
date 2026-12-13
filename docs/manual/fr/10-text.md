# Texte verbal et image {#text}

De nombreuses images associent une image et de l’écrit : affiches, publicités,
couvertures, infographies, mèmes. *Reading Images* traite l’écrit comme l’un
des éléments de la page, lu avec les trois mêmes systèmes que le reste de la
composition : l’information value, la salience et le framing
(*Composition and the multimodal
text*, 2e éd., pp. 177–178 ; 3e éd., pp. 182–184). L’onglet **Text** applique
ce principe à l’écrit que SemioVis trouve dans l’image, puis vous permet de
coder la relation entre le texte et l’image. L’en-tête de l’onglet indique
**Text · Chap. 6**.

L’onglet est rempli par l’analyse compositional.

![L’onglet Text pour une affiche, avec le calque Texte verbal activé et la relation image–texte codée.](img/10-text-tab.png)

## Lire le texte (OCR) {#text-ocr}

SemioVis lit l’écrit avec un modèle de reconnaissance optique de caractères,
PP-OCRv6 small, sur votre ordinateur : rien n’est envoyé en ligne à cette
étape. Le calque **Texte verbal** entoure chaque bloc trouvé, numéroté dans
l’ordre de lecture (voir [Calques](#layers)).

La carte **Texte dans la composition** donne la part de l’image couverte par
du texte, le nombre de blocs et le texte de chaque bloc. Les blocs lus avec
une faible confiance apparaissent en gris ; survolez un bloc pour voir sa
confiance.

SemioVis ne considère que l’image contient du texte que s’il y en a assez :
au moins 3 caractères et une part minimale de l’image (seuils choisis par
SemioVis, voir [le document des règles](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Verbal text and image*). Sinon, l’onglet
affiche **Aucun texte verbal trouvé**, soit parce qu’aucune écriture n’a été
détectée, soit parce que seuls quelques caractères ont été lus.

> **Remarque.** Le texte est affiché à titre indicatif. Vous ne pouvez pas le
> corriger dans l’application : corrigez plutôt les étiquettes. L’OCR lit le
> mieux le texte imprimé net ; l’écriture manuscrite, le lettrage courbe ou
> décoratif, le texte en perspective et les très petits caractères sont
> souvent manqués ou mal lus.

## Les quatre étiquettes de composition {#text-labels}

Chaque étiquette dispose de **Confirmer** et **Modifier…** comme dans les
autres onglets. SemioVis compare le centre du texte au centre de l’image, ce
dernier étant le centre de la salience hors du texte.

| Étiquette | Options | Pages |
|---|---|---|
| **Ideal–Real** | **Image Ideal (en haut), texte Real (en bas)** ; **Texte Ideal (en haut), image Real (en bas)** ; **Aucun au-dessus de l’autre** | 2e éd., pp. 186–187 ; 3e éd., pp. 190–191 |
| **Given–New** | **Image Given (à gauche), texte New (à droite)** ; **Texte Given (à gauche), image New (à droite)** ; **Aucun à côté de l’autre** | 2e éd., p. 183 |
| **Framing entre texte et image** | **Segregated : une ligne les sépare** ; **Separated : un espace vide entre eux** ; **Integrated : texte posé sur l’image** | 2e éd., p. 178 ; 3e éd., pp. 183, 204–208 |
| **Élément de plus forte salience** | **L’image** ; **Le texte** | 2e éd., p. 205 ; 3e éd., pp. 211–215 |

En résumé :

- **Ideal–Real** et **Given–New** : lorsque les deux centres sont assez
  éloignés sur l’axe vertical (ou horizontal), celui du haut (ou de gauche)
  est l’Ideal (ou le Given). Sinon, la réponse est *aucun*. La distance est
  un choix de SemioVis.
- **Framing** : *segregated* lorsqu’une longue ligne de
  cadre passe entre le texte et l’image ; sinon *separated*
  lorsque le fond autour du texte est uni ; sinon *integrated*,
  le texte étant posé sur l’image. Ce qui compte comme une ligne longue et un
  fond uni est un choix de SemioVis.
- **Élément de plus forte salience** : *le texte* lorsque le point le plus fort de
  la carte de saliency tombe sur un bloc de texte, ou lorsque le texte
  concentre au moins la moitié de toute la salience ; sinon *l’image*.

Le passage sur l’image et le texte comme Given et New ne figure que dans
la 2e édition. Lorsque la 3e édition est sélectionnée, l’étiquette apparaît
toujours, avec la référence *(2e éd., p. 183)*.

Lorsque **Sens de lecture** est réglé de droite à gauche, l’étiquette
Given–New est inversée : le Given est à droite, et les options
l’indiquent, par exemple **Image Given (à droite), texte New (à
gauche)**.

## La relation image–texte {#text-relation}

La carte **Relation image–texte** enregistre la manière dont le texte et
l’image sont liés par le sens. Ces catégories **ne font pas partie de
*Reading Images***, et aucune règle de SemioVis ne les fixe : c’est vous qui
les codez.

- **Statut** (*status*), d’après Martinec & Salway (2005) : le texte et
  l’image sont-ils égaux, ou l’un dépend-il de l’autre ? Options : **Equal ·
  independent**, **Equal · complementary**, **Unequal · image subordonnée au
  texte**, **Unequal · texte subordonné à l’image**.
- **Relation logico-sémantique**, d’après Martinec & Salway (2005) : comment
  l’un développe l’autre. Options : **Elaboration · exposition**,
  **Elaboration · exemplification**, **Extension**, **Enhancement ·
  temps**, **Enhancement · lieu**, **Enhancement · cause ou but**,
  **Projection · locution (parole)**, **Projection · idea (pensée)**.
- **Barthes** : **Anchorage**, lorsque le texte fixe lequel des
  sens possibles de l’image est visé, ou **Relay**, lorsque le
  texte et l’image portent chacun une partie du message. Ce sont des termes
  de Roland Barthes, que le livre discute (2e éd., p. 18 ; 3e éd.,
  pp. 20–21).

Chaque menu commence à **Non défini**. Les trois champs n’entrent dans aucun
texte d’interprétation.

Référence : Martinec, R., & Salway, A. (2005). A system for image–text
relations in new (and old) media. *Visual Communication*, 4(3), 337–371.

### Le bouton Suggérer {#text-suggest}

Si un modèle de langage est disponible, **Suggérer** lui demande de proposer
les trois valeurs, avec une justification d’une phrase. Pendant qu’il
travaille, le bouton affiche **Interrogation du modèle…**. La suggestion
apparaît dans un encadré intitulé *Suggéré par … : vérifiez avant
d’accepter* :

1. Lisez le statut, la relation et la valeur barthésienne proposés, ainsi
   que la justification.
2. Cliquez sur **Accepter** pour fixer les trois, ou sur **Masquer** pour les
   écarter.
3. Après acceptation, la carte indique *Suggéré par …, accepté par vous*, et
   le rapport précise quel modèle a suggéré les étiquettes.
4. Si vous modifiez ensuite à la main l’une des trois valeurs, la mention
   disparaît : le codage est le vôtre.

Le modèle doit répondre avec des valeurs tirées des listes ci-dessus ; toute
autre réponse est rejetée avec un message, et vous pouvez réessayer ou coder
la relation vous-même.

**Suggérer** utilise les mêmes moteurs, dans le même ordre, que le texte
d’interprétation (voir [Les moteurs](#engines)). Sans le modèle local et sans
clé cloud, ou avec le moteur réglé sur **Règles uniquement (rapide, sans
modèle)**, le bouton est remplacé par la ligne *Pour obtenir une suggestion,
installez le modèle local (Modèles) ou ajoutez une clé cloud (Réglages).*

### Ce qui est envoyé quand un modèle cloud répond {#text-suggest-privacy}

Lorsque la suggestion vient d’un fournisseur cloud (Anthropic, OpenAI, Gemini
ou Mistral), une requête part vers ce fournisseur avec :

- l’image, sous forme de JPEG de la copie que SemioVis analyse (au plus
  1600 px sur le grand côté) ;
- le texte lu par l’OCR, tous les blocs réunis, tronqué à 1 500 caractères ;
- le texte que vous avez saisi dans **Contexte pour l’interprète**, le cas
  échéant ;
- des instructions fixes qui définissent les trois ensembles de valeurs.

Rien d’autre du projet n’est envoyé : ni les autres étiquettes, ni la
révision, ni le nom du fichier. Avec le modèle local, la même requête reste
sur votre ordinateur.

## Erreurs typiques {#text-errors}

- **Texte à l’intérieur de l’image.** Les panneaux, les étiquettes de
  produits et les inscriptions sur les vêtements sont lus comme du texte, et
  peuvent faire d’une photographie une image « avec texte ». Décidez si cet
  écrit fait partie de la mise en page que vous analysez.
- **Titres manqués.** Les caractères de titrage stylisés sont souvent le
  texte de plus forte salience et le plus susceptible d’être manqué, ce qui déplace
  tous les centres.
- **Texte réparti sur la page.** Lorsque du texte se trouve à la fois
  au-dessus et au-dessous de l’image, les centres peuvent coïncider, ce qui
  donne *aucun* sur les deux axes. Codez vous-même la disposition dominante.
- **Framing sur un fond chargé.** Un texte sur un panneau uni posé sur
  une photographie peut être lu comme *separated* ou comme *integrated* ; vérifiez
  ce que la conception vise.
- **Suggestions du modèle.** Un modèle de langage peut mal lire la relation,
  en particulier en cas d’ironie, de métaphore ou de texte qui renvoie
  hors de l’image.
  Traitez chaque suggestion comme un brouillon.
