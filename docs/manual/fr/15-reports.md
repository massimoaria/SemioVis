# Rapports {#reports}

La vue **Rapport** transforme l’analyse d’une image en un document que vous
pouvez lire, imprimer, modifier ou mettre en ligne. Elle porte sur l’image
sélectionnée : choisissez-la d’abord dans le bandeau d’images d’**Analyse**.
Le bouton **Exporter le rapport**, en haut à droite de la fenêtre, ouvre la
même vue. Pour des données sur l’ensemble du corpus, utilisez plutôt les
exports de la vue **Corpus** (voir [Exports](#exports)).

![La vue Rapport avec le format PDF sélectionné et le résumé de la révision.](img/15-report-view.png)

## Produire un rapport {#reports-making}

1. Sélectionnez l’image dans **Analyse** et terminez votre révision.
2. Ouvrez **Rapport**. La carte **Contenu** énumère **Représentationnelle**,
   **Interactive** et **Compositionnelle**, chacune *prête* ou *non
   analysée*, et résume votre révision : combien d’étiquettes vous avez
   modifiées et confirmées, et ce que vous avez corrigé parmi les
   participants et les vecteurs.
3. Choisissez un **Format** : **PDF** (*À lire et imprimer*), **Word** (*À
   modifier et citer*) ou **HTML** (*Une page autonome*).
4. Cliquez sur **Enregistrer le rapport**. Le fichier est enregistré dans
   votre dossier Téléchargements sous le nom de l’image suivi de `_semiovis`
   et de l’extension, par exemple `poster_semiovis.pdf`.

Une métafonction qui n’a pas été analysée est exclue du rapport. Le bouton
reste désactivé tant qu’aucune n’est prête.

Le rapport utilise l’édition sélectionnée dans les Réglages pour ses termes
(modalité ou validité, polarisée ou oppositionnelle) et pour sa référence à
*Reading Images*.

## Formats {#reports-formats}

- **PDF** : A4, avec une page de titre, des sections numérotées, des
  tableaux et des figures. Utilisez-le pour lire, imprimer ou archiver.
- **Word** (`.docx`) : le même contenu sous forme de texte modifiable, avec
  de vrais titres et tableaux, pour citer ou retravailler dans un article.
- **HTML** : un seul fichier avec les figures intégrées, qui s’ouvre dans
  n’importe quel navigateur et peut être mis en ligne tel quel.

## Sections {#reports-sections}

Les trois formats partagent la même structure :

1. **Page de titre** (un en-tête en HTML) : l’identifiant de l’image, la date
   et l’heure de génération (UTC) et une vignette.
2. **Métadonnées de l’image** : identifiant, largeur, hauteur, format et la
   vignette.
3. **Analyse représentationnelle** : type et sous-type de structure, nombre
   de vecteurs, direction dominante, les participants avec leurs rôles, la
   figure et le texte d’interprétation.
4. **Analyse interactive** : contact, distance sociale, angle vertical et
   horizontal, le score de modalité (*modality*) ou de validité (*validity*)
   et l’orientation de codage, un tableau des visages, le profil des huit
   marqueurs, les figures et l’interprétation.
5. **Analyse compositionnelle** : type de composition, sous-type ou axes,
   triptyque, structure dominante, un tableau des zones, la palette de
   couleurs, l’encadrement (*framing* : scores de connexion et de
   déconnexion et leurs décomptes), le parcours de lecture, les figures et
   l’interprétation.
6. **Couleur et matérialité** : les traits distinctifs de la couleur sous
   forme de tableau (chaque valeur avec ses deux pôles ; la luminosité dans
   la 3e édition seulement), une bande des couleurs dominantes, et la
   technologie de production (*production technology*) avec ses indices et
   la surface.
7. **Texte verbal et image**, lorsque l’image contient du texte ou que vous
   avez codé la relation : le texte trouvé (cité, abrégé s’il est long), les
   quatre étiquettes de composition, et la relation image–texte avec une
   note précisant qu’elle suit Martinec & Salway (2005) et Barthes, et non
   *Reading Images*.
8. **Révision de l’analyste** (voir ci-dessous).
9. **Références** : *Reading Images* dans l’édition sélectionnée, Martinec &
   Salway (2005) lorsque la relation image–texte a été codée, et SemioVis.

## Figures {#reports-figures}

Le rapport dessine ses propres figures ; il ne dépend pas des calques
activés dans l’espace de travail.

- **Surcouche représentationnelle** : les participants avec leurs rôles, et
  les vecteurs de processus.
- **Surcouche interactive** : les visages, la demande (*demand*) en bleu et
  l’offre (*offer*) en gris.
- **Surcouche compositionnelle** : la grille sémiotique avec les étiquettes
  des zones et le parcours de lecture, numéroté à partir du point le plus
  saillant.
- **Surcouche du texte verbal** : les blocs de texte, numérotés dans l’ordre
  de lecture.
- **Diagramme interactif** : les options de chaque système interactif, avec
  le choix de cette image mis en évidence.
- **Diagramme de composition** : les dimensions de l’espace visuel, avec la
  structure de cette image mise en évidence.
- **Bande de couleurs** : les couleurs dominantes en proportion.

Les deux diagrammes sont des dessins propres à SemioVis, d’après les chap. 4
et 6, et non des reproductions des figures du livre ; leurs légendes le
précisent. Si le fichier de l’image n’est plus disponible, les surcouches
sont omises et seuls les diagrammes et la bande de couleurs subsistent.

## Comment apparaît votre révision {#reports-review}

Le rapport présente le codage après votre révision. Chaque étiquette que
vous avez modifiée remplace l’étiquette automatique dans sa section, et
l’interprétation est le texte réécrit après vos modifications, s’il y en a
eu un.

La section **Révision de l’analyste** énumère ensuite, dans un tableau aux
colonnes *Étiquette*, *Valeur* et *État* :

- chaque étiquette que vous avez modifiée, avec sa nouvelle valeur, marquée
  *modifiée par l’analyste* ;
- chaque étiquette que vous avez confirmée, marquée *confirmée par
  l’analyste* ;
- vos corrections de la représentation, sur une ligne sous *Participants et
  vecteurs* (par exemple « 1 participant ajouté, 1 vecteur tracé ») ;
- le regard par visage, sous la forme *Regard, visage 1*, *Regard, visage 2*,
  et ainsi de suite.

Une note explique que les étiquettes non listées n’ont été ni modifiées ni
confirmées. La section est omise si vous n’avez rien révisé.

Certaines sections indiquent aussi, dans le texte même, qui a fixé une
étiquette :

- la technologie de production est *indiquée par l’analyste* ou *suggérée
  d’après le fichier*, avec sa confiance ;
- chaque étiquette texte-image est *indiquée par l’analyste*, *confirmée par
  l’analyste* ou *automatique* ;
- la relation image–texte se termine par *Codée par l’analyste* ou, si vous
  avez accepté la suggestion d’un modèle, par *Suggérée par* le modèle *et
  acceptée par l’analyste*.

> **Remarque.** Le rapport indique si une étiquette a été fixée par vous ou
> par SemioVis, mais pas la valeur automatique que vous avez remplacée. Pour
> conserver les deux, enregistrez le projet, qui stocke séparément les
> résultats automatiques et votre révision (voir [Projets](#projects)), ou
> exportez le **CSV des codages** de la vue Fiabilité avec SemioVis comme
> l’un des codeurs (voir [Fiabilité](#reliability-exports)).

## Problèmes courants {#reports-problems}

- **Une section manque.** Sa métafonction n’a pas été analysée, ou l’analyse
  a échoué. Lancez-la depuis l’inspecteur et enregistrez à nouveau le
  rapport.
- **Les termes sont ceux de l’autre édition.** Le rapport suit l’édition
  réglée dans les Réglages au moment où vous l’enregistrez. Changez
  l’édition, mettez à jour les résultats et enregistrez à nouveau.
- **L’interprétation ne correspond pas à une étiquette modifiée.** Le texte
  est réécrit après chaque modification ; si la réécriture a échoué,
  l’inspecteur affiche *Impossible de réécrire le texte après vos
  modifications*. Cliquez sur **Régénérer** dans la carte **Interprétation**
  avant d’enregistrer le rapport.
