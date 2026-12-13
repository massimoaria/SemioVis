# Introduction {#introduction}

SemioVis est une application de bureau consacrée à l’analyse
socio-sémiotique des images. Elle suit la grammaire visuelle de Gunther
Kress et Theo van Leeuwen, *Reading Images: The Grammar of Visual Design*,
dans sa deuxième (2006) et sa troisième (2021) édition. Pour chaque image,
elle propose un codage : un ensemble d’étiquettes, chacune issue d’une règle
explicite du livre, et un court texte d’interprétation. Vous confirmez ou
modifiez ensuite chaque étiquette, puis exportez le résultat sous forme de
rapport ou de tableau de données.

L’application s’adresse aux chercheurs et aux étudiants qui codent des
images à la main et souhaitent un premier passage cohérent et documenté,
aussi bien pour une image isolée que pour un corpus.

## Ce que SemioVis analyse {#what-it-analyses}

Le livre décrit trois types de signification que toute image produit
simultanément : les *métafonctions* (*metafunctions*). SemioVis analyse
chacune séparément et lui attribue une couleur constante dans toute
l’application et dans les rapports : ambre pour la métafonction
représentationnelle, bleu pour l’interactive, violet pour la
compositionnelle.

- **Signification représentationnelle** (*representational meaning*,
  chapitres 2–3) : qui et quoi est montré, et ce qu’ils font. SemioVis
  détecte les participants (*participants*), cherche les vecteurs
  (*vectors*) qui les relient (un bras, un regard, une diagonale marquée) et
  détermine si la structure est *narrative* (*narrative* : les participants
  agissent ou réagissent) ou *conceptuelle* (*conceptual* : les participants
  sont montrés pour ce qu’ils sont, membres d’une classe, parties d’un tout,
  porteurs d’un symbole). Voir [Signification
  représentationnelle](#representational).
- **Signification interactive** (*interactive meaning*, chapitres 4–5) :
  la manière dont l’image s’adresse au spectateur. Le regard tourné vers le
  spectateur (demande, *demand*) ou son absence (offre, *offer*), la distance
  sociale (*social distance*) déduite du cadrage du corps, l’angle vertical
  et horizontal, et la modalité (*modality*), c’est-à-dire le degré auquel
  l’image prétend être réelle. Voir [Signification interactive](#interactive).
- **Signification compositionnelle** (*compositional meaning*, chapitre 6) :
  la manière dont les éléments sont disposés. Composition centrée
  (*centred*) ou polarisée (*polarized*), valeur informationnelle
  (*information value*) de chaque zone, saillance (*salience*), encadrement
  (*framing*) et parcours de lecture (*reading path*). Voir [Signification
  compositionnelle](#compositional).

Trois autres analyses accompagnent l’analyse compositionnelle :

- **Couleur** (chapitre 7) : la palette et les traits distinctifs de la
  couleur (*distinctive features of colour* : valeur, saturation, pureté,
  modulation, différenciation, teinte et, dans la 3e édition, luminosité).
  Voir [Couleur](#colour).
- **Matérialité** (*materiality*, chapitre 7) : une technologie de
  production suggérée (à la main, enregistrement, synthèse) et la surface,
  que vous renseignez vous-même. Voir [Matérialité](#materiality).
- **Texte verbal** (chapitre 6) : l’écrit lu dans l’image et sa place dans
  la composition, ainsi que la relation entre image et texte, que vous codez.
  Voir [Texte et image](#text).

## Deux éditions du livre {#editions}

Vous choisissez l’édition dans **Réglages** ; la 3e édition (2021) est
celle par défaut. L’édition détermine les termes employés dans l’interface,
les textes d’interprétation et les rapports, les renvois aux pages, ainsi
que quelques règles. Les différences qui comptent en pratique :

| 2e édition (2006) | 3e édition (2021) |
|---|---|
| modalité (*modality*) | validité (*validity*) |
| composition polarisée (*polarized*) | composition oppositionnelle (*oppositional*) |
| processus verbal (*verbal process*) | processus de parole (*speech process*) |
| la composition circulaire est un type de composition centrée (2e éd., p. 209) | « circulaire » n’est qu’une forme du parcours de lecture (3e éd., p. 215) |

Les résultats calculés dans une édition sont marqués comme périmés lorsque
vous passez à l’autre, car leur texte est rédigé dans les termes de l’autre
édition. Voir [Édition](#edition).

## Les étiquettes automatiques sont un premier codage {#first-coding}

Toute étiquette produite par SemioVis est une proposition. Les règles sont
tirées du livre, mais les mesures sur lesquelles elles reposent sont des
approximations : le regard est estimé à partir de l’orientation de la tête,
non des yeux ; la saillance provient d’un modèle de saillance, non d’un
spectateur. Certaines catégories ne sont jamais attribuées automatiquement :
les processus mentaux, de parole (verbaux) et de conversion, la surface de
l’image et la relation image–texte. Sur le jeu de test annoté fourni avec
le code source, 81 % des étiquettes automatiques correspondent à une valeur
acceptable (un seul codeur, 24 images).

Considérez le codage automatique comme un point de départ. L’application
enregistre les étiquettes que vous avez confirmées, celles que vous avez
modifiées et celles que vous n’avez pas touchées, et les rapports comme les
exports gardent cette distinction visible. Voir [Réviser et corriger les
étiquettes](#review).

## Confidentialité {#privacy}

Toute l’analyse d’image s’exécute sur votre ordinateur. Aucun compte,
aucune connexion Internet ni aucune clé API ne sont nécessaires. Les images,
les résultats et votre révision restent sur votre machine.

Les données ne quittent votre ordinateur que si vous choisissez de :

- saisir une clé API pour un modèle de langage cloud (Anthropic Claude,
  OpenAI, Google Gemini ou Mistral) dans **Réglages**. Le texte
  d’interprétation, ainsi que la suggestion de relation image–texte, sont
  alors rédigés par ce fournisseur, qui reçoit l’image, les caractéristiques
  mesurées (ou le texte lu dans l’image) et le contexte que vous avez écrit
  pour elle ;
- télécharger le modèle de langage local facultatif dans **Modèles**, ce
  qui exige une connexion Internet pour le téléchargement seulement. Le
  modèle s’exécute ensuite sur votre ordinateur.

Les clés API sont conservées dans le magasin d’identifiants du système
d’exploitation (Trousseau sur macOS, Gestionnaire d’identification sur
Windows) et ne sont jamais écrites dans les fichiers de projet ni dans les
exports. Voir [Texte d’interprétation](#interpretation).

## Comment lire ce manuel {#how-to-read}

- Si vous découvrez SemioVis, lisez [Installer SemioVis](#install) puis
  suivez [Une première analyse, pas à pas](#first-analysis). Ce chapitre
  conduit une image du chargement au rapport en quinze courtes étapes.
- [L’espace de travail](#workspace) décrit chaque panneau de l’écran
  principal.
- Les chapitres consacrés aux significations
  [représentationnelle](#representational), [interactive](#interactive) et
  [compositionnelle](#compositional), à la [couleur](#colour), à la
  [matérialité](#materiality) et au [texte verbal](#text) expliquent ce que
  signifie chaque étiquette, comment SemioVis la calcule et où le livre en
  traite.
- [Réviser et corriger les étiquettes](#review), [Travailler avec un
  corpus](#corpus), [Projets et seconds codeurs](#projects) et
  [Fiabilité](#reliability) couvrent le flux de codage d’un projet de
  recherche.
- [Rapports](#reports), [Texte d’interprétation](#interpretation),
  [Modèles](#models) et [Réglages](#settings) sont des chapitres de
  référence.
- [Dépannage et questions](#troubleshooting) répond aux problèmes
  pratiques ; le [Glossaire](#glossary) définit les termes du livre.
- Chaque règle, chaque seuil et chaque renvoi de page figure dans le
  document des règles, [*SemioVis and Reading Images: how each label is
  computed*](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md),
  pour qui doit les citer ou les vérifier.

Dans l’application, les boutons **?** et la touche **F1** ouvrent ce manuel
à la section consacrée à la partie de l’écran que vous utilisez (voir
[L’aide dans l’application](#help)).

Les noms des boutons, onglets et champs apparaissent en gras, exactement
tels que l’application les affiche. Les renvois de page sont donnés pour
les deux éditions, sous la forme « 2e éd., p. X ; 3e éd., p. Y ».
