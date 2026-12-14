# Texte d’interprétation et modèles {#interpretation}

Chacune des trois metafunctions est accompagnée d’un court texte
d’interprétation, affiché dans la carte **Interprétation** au bas des
onglets **Representational**, **Interactive** et **Compositional**. Le
texte met en mots les étiquettes et les mesures, dans les termes de
l’édition choisie. C’est un brouillon à lire de manière critique : il est
rédigé à partir des mêmes indices automatiques que les étiquettes, et un
modèle de langage peut ajouter des éléments que l’image ne montre pas.

Les étiquettes ne dépendent jamais du texte. SemioVis calcule chaque
étiquette avec ses propres règles et modèles de vision ; le texte ne fait
que les décrire.

## La carte Interprétation {#interpretation-card}

- Le texte lui-même.
- **Régénérer** : rédige à nouveau le texte. Tant que vous n’avez modifié
  aucune étiquette, cela relance l’analyse de la metafunction ; après une
  modification, le texte est réécrit à partir de vos étiquettes corrigées.
- *Réécrit après vos modifications.* apparaît lorsque le texte suit votre
  révision ; *Impossible de réécrire le texte après vos modifications.*
  lorsque la réécriture a échoué.
- Une ligne indiquant le moteur qui a rédigé ce texte, par exemple *Rédigé
  sur cet ordinateur par le modèle local · rien n’est envoyé en ligne.* ou
  *Rédigé par Google Gemini (cloud) : les caractéristiques extraites et
  l’image ont été envoyées au fournisseur.* Lorsqu’un modèle de langage a été
  choisi mais qu’aucun n’a répondu, la ligne indique que le texte a été
  rédigé à partir de règles et pourquoi, par exemple *Rédigé à partir de
  règles sur cet ordinateur : Anthropic Claude, le moteur choisi, n’a pas
  répondu.* Les textes provenant de projets enregistrés avec SemioVis 2.1 ou
  antérieur n’enregistrent pas le moteur : pour eux, la ligne décrit le
  réglage.

Lorsque vous modifiez une étiquette avec **Modifier…**, le texte de cette
metafunction est réécrit automatiquement (voir [Confirmer ou modifier une
étiquette](#confirm-change)). Les champs de materiality et la relation
image–texte n’entrent dans aucun texte : les modifier ne réécrit donc rien.

![La carte Interprétation après la modification d’une étiquette, avec la mention de texte réécrit et la ligne du moteur.](img/16-interpretation-card.png)

## Les moteurs {#engines}

SemioVis peut rédiger le texte avec trois types de moteur. Avec le réglage
par défaut, il les essaie dans cet ordre et utilise le premier qui répond :

1. **Le modèle local** : un modèle vision-langage (Qwen3.5) qui tourne sur
   votre ordinateur, si vous l’avez téléchargé dans **Modèles**. Rien ne
   quitte votre ordinateur.
2. **Un modèle cloud**, si vous avez saisi votre propre clé API dans les
   Réglages : Anthropic Claude, OpenAI, Google Gemini ou Mistral, essayés
   dans cet ordre parmi ceux qui ont une clé. L’image et les
   caractéristiques mesurées sont envoyées à ce fournisseur (voir [Ce qui est
   envoyé](#interpretation-sent)).
3. **Les règles** : un texte structuré assemblé à partir des étiquettes par
   SemioVis lui-même, toujours disponible, sur votre ordinateur.

Si un moteur échoue (pas de réponse, une erreur, un délai dépassé), le
suivant est essayé ; vous obtenez toujours un texte.

L’en-tête de la fenêtre affiche l’état du modèle local dans un petit
bouton : *Modèle local prêt*, *Démarrage du modèle local*, *Téléchargement
du modèle … %*, *Aucun modèle local*, ou *Texte à base de règles* lorsque
le moteur est réglé sur les règles. Cliquez dessus pour ouvrir **Modèles**.

### Choisir le moteur {#interpretation-engine}

Dans **Réglages**, sous **Interprétation**, le menu **Moteur** propose :

- **Le meilleur disponible (modèle local, puis cloud, puis règles)** :
  l’ordre par défaut décrit ci-dessus.
- **Modèle local uniquement**.
- **Règles uniquement (rapide, sans modèle)**.
- **Anthropic Claude (cloud, clé requise)**, **Google Gemini (cloud, clé
  requise)**, **OpenAI (cloud, clé requise)**, **Mistral (cloud, clé
  requise)** : un seul fournisseur.

Lorsqu’un seul moteur est choisi, le texte à base de règles reste la
solution de repli si ce moteur ne peut pas répondre ; la carte le signale
alors. Choisissez **Règles uniquement** lorsque vous avez besoin de textes
identiques à chaque fois, ou lorsque l’image ne doit être traitée par aucun
modèle de langage.

Le même réglage de moteur sert au bouton **Suggérer** de l’onglet **Text**
(voir [Le bouton Suggérer](#text-suggest)). Avec **Règles uniquement**, il
n’y a pas de suggestion.

### Le texte à base de règles {#interpretation-rules}

Les règles transforment chaque étiquette en une ou plusieurs phrases dans
les termes du livre, par exemple la structure et les rôles, le contact et la
distance, ou la composition et le reading path, et ajoutent le texte
verbal lorsqu’il est présent. Elles sont rédigées dans les termes de la
2e édition et réécrites pour la 3e édition lorsque celle-ci est
sélectionnée. Elles ne regardent pas l’image au-delà des mesures et ne
peuvent rien remarquer de ce que les étiquettes manquent.

### Ce que l’on demande à un modèle de langage {#interpretation-prompt}

Les modèles locaux et cloud reçoivent la même requête : les
caractéristiques mesurées de la metafunction sous forme de données
structurées, le texte que vous avez saisi dans **Contexte pour
l’interprète** (voir [Contexte](#context)), une indication sur les termes de
quelle édition utiliser, et la consigne de rédiger environ 150 à 200 mots
de prose académique dans la langue de l’interface (voir
[Langue](#language)), en traitant les caractéristiques comme des indices
susceptibles d’être erronés. La requête d’analyse comprend aussi l’image.

## Ce qui est envoyé à un fournisseur cloud {#interpretation-sent}

Rien ne quitte votre ordinateur, sauf lorsqu’un moteur cloud rédige le
texte. Pour chaque metafunction, une requête part vers le fournisseur avec :

- **lors de l’analyse** : l’image, sous forme de JPEG de la copie que
  SemioVis analyse (au plus 1600 px sur le grand côté), les
  caractéristiques mesurées de cette metafunction (étiquettes, noms et
  cadres des participants, nombre de vectors, salience des zones,
  décomptes de framing ; pour le texte compositional, aussi les premiers
  blocs de texte verbal, jusqu’à 600 caractères), votre texte de contexte et
  les instructions ;
- **après la modification d’une étiquette** : les caractéristiques
  corrigées, votre texte de contexte et les instructions, sans l’image.

Analyser une image avec un moteur cloud envoie donc l’image jusqu’à trois
fois, une fois par metafunction. **Suggérer** dans l’onglet **Text** envoie
une requête supplémentaire (voir [Ce qui est envoyé quand un modèle cloud
répond](#text-suggest-privacy)).

Le nom du fichier, le fichier de projet, vos autres images et vos clés API
pour d’autres fournisseurs ne sont pas envoyés. Les conditions propres à
chaque fournisseur s’appliquent à ce qu’il reçoit.

> **Remarque.** En mode par défaut, la ligne du moteur dans la carte indique
> *Rédigé par le meilleur moteur disponible : …* lorsque le modèle local ne
> tourne pas. Si vous avez saisi une clé cloud, cela signifie que le modèle
> cloud est utilisé. Choisissez **Modèle local uniquement** ou **Règles
> uniquement** si les images doivent rester sur votre ordinateur.

## Ajouter une clé cloud {#interpretation-keys}

1. Ouvrez **Réglages** (l’engrenage en bas de la barre latérale gauche).
2. Sous **Interprétation**, trouvez le champ du fournisseur : **Anthropic**,
   **Google Gemini**, **OpenAI** ou **Mistral**. Le lien **obtenir une clé**
   à côté de chacun ouvre la page du fournisseur permettant d’en créer une.
3. Collez la clé et cliquez sur **Enregistrer**.

Les clés sont conservées dans le magasin d’identifiants du système
d’exploitation (Trousseau sur macOS, Gestionnaire d’identification sur
Windows), et non dans un fichier, et ne sont transmises qu’au moteur
d’analyse de SemioVis sur votre ordinateur, qui les utilise pour appeler le
fournisseur. Elles ne sont jamais écrites dans les fichiers de projet ni
dans les exports. Pour supprimer une clé, videz son champ et cliquez sur
**Enregistrer**.

Si le magasin d’identifiants refuse la clé, la boîte de dialogue indique
*Les clés API n’ont pas pu être enregistrées dans le trousseau du système.*

Les modèles cloud utilisés dans cette version sont Claude Opus 5.5
(Anthropic), GPT-4o (OpenAI), Gemini 2.5 Flash (Google) et Mistral Small
(Mistral). L’utilisation d’un fournisseur est facturée sur votre clé par ce
fournisseur.

## Modèles {#models}

La vue **Modèles** énumère les modèles que SemioVis exécute sur votre
ordinateur. Sa première ligne énonce le principe : les images ne quittent
jamais l’ordinateur, sauf si vous choisissez un interprète cloud.

![La vue Modèles avec le modèle 4B recommandé pour cet ordinateur et les modèles d’analyse d’image chargés.](img/16-models-view.png)

### Le modèle de langage local {#models-local}

La carte **Interprétation · modèle de langage local** affiche l’état du
modèle (*À l’arrêt*, *Téléchargement*, *Démarrage*, *Prêt* ou *Erreur*) et
la quantité de mémoire dont dispose l’ordinateur. Deux variantes sont
proposées :

| Variante | Téléchargement | Usage |
|---|---|---|
| **Qwen3.5 4B (meilleure qualité, 16 Go de RAM recommandés)** | 3,4 Go | Meilleurs textes ; nécessite plus de mémoire |
| **Qwen3.5 2B (plus rapide, pour 8 Go de RAM)** | 1,9 Go | Plus rapide, pour les ordinateurs disposant de moins de mémoire |

La variante adaptée à votre ordinateur est marquée *recommandé ici* : le
modèle 4B sur les ordinateurs dotés de 16 Go de mémoire ou plus, le modèle
2B en dessous. La mémoire indiquée est la mémoire installée, telle que la
déclare le fabricant de l’ordinateur. Les deux sont publiés par l’équipe
Qwen sous la licence Apache-2.0.

Pour en installer une :

1. Ouvrez **Modèles** et cliquez sur **Télécharger** à côté de la variante.
2. Une barre de progression montre le téléchargement. **Annuler**
   l’interrompt ; un nouveau clic sur **Télécharger** le reprend là où il
   s’était arrêté.
3. Une fois le téléchargement terminé, son intégrité est vérifiée, le modèle
   démarre (*Démarrage*) et, après une courte attente, il est *Prêt*. La
   variante est marquée *Installé* et *en service*.

Dès lors, le modèle démarre en arrière-plan à chaque lancement de SemioVis.
Les fichiers sont téléchargés depuis Hugging Face, uniquement lorsque vous
cliquez sur **Télécharger**.

Pour libérer de l’espace disque, cliquez sur **Supprimer** à côté d’une
variante installée et confirmez : ses fichiers sont effacés de l’ordinateur.
Si c’était le modèle en service, l’autre variante passe en service si elle
est installée ; sinon, les textes viennent d’un moteur cloud ou des règles.
Vous pouvez la télécharger de nouveau à tout moment.

Si la vue indique *L’exécuteur de modèle ne fait pas partie de cette
version*, cette copie de SemioVis ne peut pas exécuter de modèle local : les
textes proviennent des règles ou d’un moteur cloud.

Un modèle local demande du temps et de la mémoire : rédiger les trois textes
d’une image peut prendre de quelques secondes à une minute ou plus, selon
l’ordinateur.

### Les modèles de vision {#models-vision}

La carte **Analyse d’image** énumère les modèles qui produisent les
étiquettes, avec un point qui indique si chacun est chargé. Tous sont
fournis avec l’application et tournent sur votre ordinateur.

| Ligne dans Modèles | Modèle | Licence | Utilisé pour |
|---|---|---|---|
| **Objets et participants** | YOLOX-s | Apache-2.0 | Participants (80 classes d’objets) |
| **Personnes et posture du corps** | RTMO-s | Apache-2.0 | Corps et points clés : vectors des bras, plans, rotation du torse |
| **Visages et orientation de la tête** | YuNet | MIT | Visages et orientation de la tête : regard, eyelines, angles |
| **Expressions faciales** | FER+ | MIT | L’expression affichée pour chaque visage |
| **Profondeur** | MiDaS v2.1 small | MIT | Part du premier plan dans la salience |
| **Texte verbal (OCR)** | PP-OCRv6 small | Apache-2.0 | L’onglet **Text** |
| **Saliency apprise (facultative)** | UNISAL | Apache-2.0 | La méthode de saliency apprise |

UNISAL est facultatif et peut manquer dans une version ; les autres
méthodes de saliency n’en ont pas besoin (voir [La salience et la carte de
saliency](#compositional-salience)). Les lignes, la couleur et les autres
méthodes de saliency sont calculées directement à partir des pixels, sans
modèle.

SemioVis lui-même est publié sous licence MIT ; chaque modèle fourni est
sous licence Apache-2.0 ou MIT.
