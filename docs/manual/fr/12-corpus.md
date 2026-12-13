# Travailler avec un corpus {#corpus}

Une *session* est l’ensemble des images que vous avez ajoutées depuis le
démarrage de SemioVis. Toutes apparaissent dans le bandeau d’images et dans
la vue **Corpus**, qui les réunit dans un tableau avec leurs étiquettes
après votre révision, vous permet de les filtrer et de les comparer, et
exporte le codage sous forme de données pour R, Python ou un tableur.

## Ajouter de nombreuses images {#adding-images}

Il existe trois façons d’ajouter des images :

- **Choisir des images** (sur l’écran d’accueil) ou le bouton **+** du
  bandeau d’images (**Ajouter des images**) : sélectionnez un ou plusieurs
  fichiers.
- **Un dossier entier** (sur l’écran d’accueil) ou le bouton de dossier du
  bandeau d’images (**Ajouter un dossier d’images**) : sélectionnez un
  dossier. Toutes les images qu’il contient, sous-dossiers compris, sont
  ajoutées dans l’ordre des noms de fichier, les nombres étant triés comme
  des nombres (`img2` avant `img10`). Les fichiers qui ne sont pas des images
  sont ignorés et comptés dans un bref message, par exemple *3 autres
  fichiers du dossier ignorés*.
- Faites glisser des fichiers sur la vue **Analyse**.

Les formats acceptés sont JPEG, PNG, WebP, TIFF et BMP. Le format est
reconnu d’après le contenu du fichier, non d’après son extension. Un fichier
est refusé s’il dépasse 50 Mo ou 100 mégapixels ; la raison s’affiche à côté
du bandeau d’images.

Le démarrage des analyses dépend de la façon dont vous avez ajouté les
images :

- Fichiers choisis ou déposés : la première nouvelle image s’ouvre et est
  analysée immédiatement. Les autres sont analysées lorsque vous les ouvrez,
  ou toutes ensemble avec **Tout analyser** dans la vue Corpus.
- Un dossier : la première image s’ouvre et toutes les images du dossier
  sont analysées en arrière-plan, deux à la fois.

> **Remarque.** Pour chaque image, les analyses portent sur une copie
> réduite à 1600 pixels au plus sur le grand côté. L’image à l’écran et
> l’export PNG conservent la résolution d’origine.

## Le tableau du corpus {#corpus-table}

Ouvrez **Corpus** dans la barre latérale. L’en-tête indique le nombre
d’images de la session et combien ne sont pas analysées ou sont périmées.
Les étiquettes du tableau tiennent compte de vos modifications.

![La vue Corpus avec huit images, dont deux cochées et comparées côte à côte.](img/12-corpus.png)

### Colonnes {#corpus-columns}

| Colonne | Contenu |
|---|---|
| (case à cocher) | cochez pour comparer ; voir [Comparer deux images](#compare) |
| **Image** | vignette et nom du fichier |
| **Structure** | narrative (*narrative*) ou conceptuelle (*conceptual*), et le sous-type |
| **Contact** | demande (*demand*) ou offre (*offer*) |
| **Distance** | distance sociale (*social distance*) de la figure principale |
| **Angle** | angle vertical et angle horizontal |
| **Composition** | centrée (*centred*) ou polarisée (*polarized* ; oppositionnelle, *oppositional*, dans la 3e édition), et le sous-type ou les axes |
| **Parcours de lecture** | la forme du parcours de lecture (*reading path*) |
| **Révision** | *Automatique*, *Confirmée* ou *Modifiée par vous* ; *Analyse en cours…* ou *Erreur* tant que tel est l’état |

**Révision** résume l’image entière : *Modifiée par vous* si vous avez
modifié au moins une étiquette ou corrigé les participants et les vecteurs,
*Confirmée* si vous avez confirmé des étiquettes sans en modifier aucune,
*Automatique* dans les autres cas.

Cliquez sur une ligne pour ouvrir cette image dans **Analyse**.

### Filtres {#corpus-filters}

Au-dessus du tableau, une liste par facette filtre les lignes :
**Structure**, **Contact**, **Distance**, **Angle vertical**,
**Composition**, **Parcours de lecture** et **Révision**. Chaque liste ne
propose que les valeurs présentes dans la session, plus **Toutes**. Les
filtres se combinent : une ligne n’est affichée que si elle les satisfait
tous. **Effacer les filtres** les réinitialise.

Les exports portent sur les lignes affichées : lorsqu’un filtre est actif,
**Exporter en CSV** indique le nombre de lignes qui seront écrites, par
exemple **Exporter en CSV (7)**.

### Tout analyser {#analyse-all}

**Tout analyser** exécute, deux images à la fois, toutes les analyses qui
n’ont pas encore été lancées, qui ont échoué, ou qui ont été calculées avec
des réglages modifiés depuis. Le bouton est disponible tant qu’au moins une
image de la session a une telle analyse. Ouvrir une image (sa ligne, ou sa
vignette dans le bandeau d’images) met aussi à jour ses résultats périmés.

## Comparer deux images {#compare}

1. Cochez les cases de deux images dans le tableau. Si vous en cochez une
   troisième, la première cochée est libérée.
2. Une carte **Côte à côte** s’ouvre au-dessus du tableau, avec les deux
   images et leurs étiquettes sur deux colonnes. Son titre compte les
   étiquettes qui diffèrent, par exemple *Côte à côte · 4 étiquettes sur 10
   diffèrent*.
3. Les étiquettes qui diffèrent sont en gras ; les étiquettes communes aux
   deux images sont estompées.
4. Fermez la carte avec la croix en haut à droite.

La comparaison présente la structure, le nombre de participants, le
contact, la distance sociale, l’angle, la validité (modalité) avec son score
et l’orientation de codage, la composition, le parcours de lecture, une
brève description de la couleur (par exemple *Sombre, saturé, chaud*) et la
technologie de production, le tout après votre révision.

## Exports {#exports}

La vue Corpus propose quatre exports des images affichées dans le tableau :

| Bouton | Fichier | Une ligne par |
|---|---|---|
| **Exporter en CSV** | `semiovis_corpus_<date>.csv` | image (48 colonnes) |
| **CSV des participants** | `semiovis_participants_<date>.csv` | participant (11 colonnes) |
| **CSV des zones** | `semiovis_zones_<date>.csv` | zone de la grille sémiotique (14 colonnes) |
| **JSON** | `semiovis_corpus_<date>.json` | image, avec tous les résultats |

Les fichiers sont enregistrés dans votre dossier Téléchargements. Le bouton
**PNG** au-dessus de l’image, dans **Analyse**, enregistre l’image affichée
avec ses surcouches visibles (voir [L’image](#stage)).

### Comment les valeurs sont écrites {#csv-values}

- Les valeurs sont des codes lisibles par la machine, non des libellés
  d’affichage : `non_transactional`, `given_new+ideal_real`, `eye_level`.
  Les codes sont les mêmes quelle que soit l’édition utilisée : l’*oppositional*
  de la 3e édition s’écrit toujours `polarized`, son processus *speech*
  `verbal`, et le score de validité figure dans `validity_score` dans les
  deux éditions. Le champ `edition` de l’export JSON enregistre l’édition.
- Les étiquettes tiennent compte de votre révision : une étiquette modifiée
  est exportée avec votre valeur.
- Une cellule vide signifie que la valeur n’est pas disponible, par exemple
  parce qu’une analyse n’a pas été lancée. **Contact** vaut *offer* lorsque
  aucun visage n’a été trouvé.
- La plupart des scores et toutes les coordonnées sont arrondis à trois
  décimales ; les traits de la couleur sont écrits sans arrondi. Les
  coordonnées sont normalisées dans l’intervalle 0–1, à partir du coin
  supérieur gauche.
- Les fichiers sont en UTF-8, séparés par des virgules, avec une ligne
  d’en-tête. Une cellule de texte qui commence par `=`, `+`, `-` ou `@` est
  précédée d’une apostrophe pour que les tableurs ne l’exécutent pas comme
  une formule.

### Colonnes du CSV des images {#csv-image}

| Groupe | Colonne | Contenu |
|---|---|---|
| Image | `filename` | nom du fichier |
| | `width`, `height` | dimensions en pixels |
| Représentationnelle | `structure_type` | `narrative` ou `conceptual` |
| | `structure_subtype` | par exemple `transactional`, `reactional`, `event`, `analytical`, `symbolic` |
| | `participants` | nombre de participants |
| | `humans` | nombre de participants qui sont des personnes |
| | `process_vectors` | nombre de vecteurs qui réalisent un processus |
| | `roles` | rôles par participant, sous la forme `label: Actor+Goal; label: Phenomenon` |
| Interactive | `contact` | `demand` ou `offer` |
| | `faces` | nombre de visages |
| | `demand_faces` | nombre de visages dont le regard est une demande |
| | `social_distance` | `intimate`, `personal`, `social`, `public` ou `very_public` |
| | `vertical_angle` | `high`, `eye_level` ou `low` |
| | `power` | `viewer_power`, `equality` ou `subject_power` |
| | `horizontal_angle` | `frontal` ou `oblique` |
| | `involvement` | `high` ou `low` |
| | `validity_score` | score de validité (modalité) |
| | `coding_orientation` | `naturalistic`, `sensory`, `technological` ou `abstract` |
| Compositionnelle | `composition_type` | `centred` ou `polarized` |
| | `composition_subtype` | `centre_margin`, `triptych`, `circular`, ou les axes polarisés (`given_new`, `ideal_real`, `given_new+ideal_real`) |
| | `reading_path` | `linear_lr`, `linear_rl`, `linear_tb`, `z_pattern`, `circular`, `spiral` ou `irregular` |
| | `framing_disconnection`, `framing_connection` | scores d’encadrement |
| Couleur | `colour_value`, `colour_saturation`, `colour_purity`, `colour_modulation`, `colour_differentiation`, `colour_hue`, `colour_luminosity` | position de l’image sur chaque trait distinctif de la couleur, de 0 à 1 ; `colour_purity` et `colour_hue` peuvent être vides (voir [Couleur](#colour)) |
| Matérialité | `technology` | `hand`, `recording` ou `synthesizing` |
| | `surface` | la surface que vous avez enregistrée, le cas échéant |
| Texte verbal | `has_text` | 1 si du texte a été trouvé, 0 sinon ; vide si le lecteur de texte n’est pas disponible |
| | `text_share` | part de l’image couverte par du texte |
| | `text_ideal_real`, `text_given_new`, `text_framing`, `text_salience` | les quatre étiquettes de placement du texte par rapport à l’image |
| | `text_status`, `text_logic`, `text_barthes` | la relation image–texte que vous avez codée |
| | `text_suggested_by` | le modèle dont vous avez accepté la suggestion, le cas échéant |
| | `verbal_text` | le texte lu, blocs séparés par ` / ` |
| Révision | `review` | `automatic`, `confirmed` ou `edited` |
| | `changed_fields` | identifiants des champs que vous avez modifiés, séparés par des espaces (par exemple `rep.structure int.vertical`) |
| | `editor_changes` | résumé de vos modifications des participants et des vecteurs |
| | `context` | le texte de **Contexte pour l’interprète** |

### Colonnes du CSV des participants {#csv-participants}

| Colonne | Contenu |
|---|---|
| `filename` | nom du fichier de l’image |
| `participant` | numéro du participant dans l’image, à partir de 1 |
| `label` | nom du participant |
| `kind` | `human`, `animal` ou `object` |
| `roles` | rôles, joints par `+` |
| `confidence` | confiance de la détection (1 pour les participants que vous avez tracés) |
| `x1`, `y1`, `x2`, `y2` | le cadre du participant, normalisé dans 0–1 |
| `added_by_analyst` | 1 si vous l’avez tracé, 0 sinon |

### Colonnes du CSV des zones {#csv-zones}

| Colonne | Contenu |
|---|---|
| `filename` | nom du fichier de l’image |
| `zone` | identifiant de la zone, en ligne et colonne |
| `position` | position de la zone dans la grille |
| `semiotic_label` | étiquette de la zone (par exemple Given, New, Ideal, Real, Centre) |
| `mean_saliency` | saillance moyenne dans la zone |
| `visual_weight` | poids visuel |
| `information_value` | score de valeur informationnelle |
| `colour_temperature` | `warm`, `neutral` ou `cool` |
| `tonal_contrast`, `colour_contrast` | mesures de contraste |
| `sharpness` | netteté |
| `foreground_ratio` | part de la zone au premier plan, d’après la carte de profondeur |
| `objects` | nombre d’objets dans la zone |
| `human_figure` | 1 si une personne se trouve dans la zone, 0 sinon |

### L’export JSON {#json-export}

Le fichier JSON contient, pour chaque image, son nom et sa taille, le
contexte, l’état de la révision, les champs que vous avez modifiés (avec vos
valeurs), les champs que vous avez confirmés, et l’ensemble des résultats
représentationnels, interactifs et compositionnels après votre révision.
Les cartes de saillance sont exclues. Utilisez-le lorsque vous avez besoin
de mesures que les fichiers CSV ne contiennent pas.

Pour rouvrir un corpus dans SemioVis, utilisez plutôt un fichier de projet :
les exports ne peuvent pas être rouverts. Voir
[Projets et seconds codeurs](#projects).
