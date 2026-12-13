# Fiabilité entre codeurs {#reliability}

La vue **Fiabilité** mesure dans quelle mesure des codeurs s’accordent sur
les mêmes images. Un codeur peut être SemioVis lui-même (ses étiquettes
automatiques), vous-même dans la session en cours, ou un autre analyste dont
vous ajoutez le fichier de projet. Utilisez-la pour rendre compte de la
fiabilité intercodeurs dans un travail empirique, pour vérifier jusqu’à quel
point on peut se fier aux étiquettes automatiques sur votre corpus, ou pour
repérer les images et les catégories sur lesquelles les codeurs divergent.

Kress & van Leeuwen ne donnent ni procédure ni chiffres de fiabilité : ce
module est un ajout méthodologique, et ne fait pas partie de *Reading
Images*.

![Le tableau de l’accord par champ pour SemioVis et deux analystes.](img/14-reliability-table.png)

## Un exemple commenté {#reliability-workflow}

L’analyste A et l’analyste B veulent coder indépendamment un corpus de
40 publicités et rendre compte de leur accord.

1. **A analyse.** A ajoute les images (voir [Votre première
   analyse](#first-analysis)) et attend la fin des analyses.
2. **A enregistre une copie pour B.** Dans **Corpus**, A clique sur
   **Enregistrer le projet** avant de réviser quoi que ce soit (voir
   [Projets](#projects)). Un fichier de projet transporte la révision : une
   copie enregistrée après la révision de A montrerait à B les choix de A.
3. **B révise indépendamment.** B ouvre ce fichier avec **Ouvrir un projet**
   dans une session vide, révise chaque étiquette avec **Confirmer** ou
   **Modifier…** (voir [Confirmer ou modifier une étiquette](#confirm-change)),
   et enregistre son propre fichier de projet. Ouvrir un projet adopte ses
   réglages d’analyse : B travaille donc avec les mêmes édition, grille,
   méthode de saillance, orientation de codage et sens de lecture. Pendant
   ce temps, A révise les mêmes images dans la session.
4. **A ajoute le fichier de B.** Dans **Fiabilité**, A laisse cochées
   **SemioVis, étiquettes automatiques** et la ligne de la session, saisit un
   nom pour le codeur de la session (par défaut *Cette session*), et clique
   sur **Ajouter le fichier de projet d’un codeur** pour choisir le fichier
   de B. Le codeur prend le nom du fichier, que l’on peut modifier.
5. **A lit le tableau** (voir ci-dessous), ouvre les champs dont l’accord
   est faible et examine les images en désaccord.

Les fichiers de projet ajoutés ici ne sont lus que pour la comparaison : ils
ne sont pas ajoutés à la session. Plusieurs fichiers peuvent être ajoutés à
la fois, pour trois codeurs ou plus ; la croix à côté d’un fichier le
retire. Si la session est vide, les étiquettes automatiques sont tirées du
premier fichier ajouté.

> **Remarque.** Pour l’accord entre analystes, décochez **SemioVis,
> étiquettes automatiques**. Lorsqu’elle est cochée, le tableau mêle l’accord
> de chaque analyste avec la machine et l’accord entre analystes ; le détail
> par paire les distingue.

### Comment les images sont appariées {#reliability-matching}

Une image est considérée comme la même d’un codeur à l’autre lorsque son
fichier a le même contenu (octets identiques) ; à défaut, lorsqu’il porte le
même nom, sans tenir compte de la casse. Les images codées par un seul
codeur sont écartées, et une ligne en indique le nombre.

Si les codeurs ont utilisé des réglages d’analyse différents (édition,
méthode de saillance, grille, orientation de codage, sens de lecture), un
avertissement les énumère : leurs étiquettes automatiques peuvent différer
pour cette seule raison.

## Quelles étiquettes comptent {#reliability-fields}

Le tableau comporte une ligne par champ :

| Champ | Niveau | Qui le code |
|---|---|---|
| Structure représentationnelle | nominal | SemioVis et analystes |
| Contact (regard majoritaire) | nominal | SemioVis et analystes |
| Distance sociale | ordinal | SemioVis et analystes |
| Angle vertical | ordinal | SemioVis et analystes |
| Angle horizontal | nominal | SemioVis et analystes |
| Composition | nominal | SemioVis et analystes |
| Parcours de lecture | nominal | SemioVis et analystes |
| Technologie de production | nominal | SemioVis et analystes |
| Surface | nominal | analystes seulement |
| Texte et image : Idéal–Réel | nominal | SemioVis et analystes |
| Texte et image : Donné–Nouveau | nominal | SemioVis et analystes |
| Texte et image : encadrement | nominal | SemioVis et analystes |
| Le plus saillant : texte ou image | nominal | SemioVis et analystes |
| Statut image–texte | nominal | analystes seulement |
| Relation image–texte | nominal | analystes seulement |
| Ancrage ou relais | nominal | analystes seulement |
| Regard, par visage | nominal | SemioVis et analystes |

L’unité est l’image, sauf pour **Regard, par visage**, où c’est chaque
visage. Les visages sont appariés d’un codeur à l’autre par le
recouvrement de leurs cadres ; un visage sans correspondance compte comme
manquant. Le recouvrement requis est un choix de SemioVis.

Les valeurs sont les codes enregistrés (par exemple
*narrative:transactional*), identiques dans les deux éditions : des codeurs
qui ont utilisé des éditions différentes peuvent donc tout de même être
comparés sur les mêmes catégories.

Certains champs manquent pour certaines images : les quatre étiquettes
texte-image nécessitent du texte dans l’image. Une image où aucun visage n’a
été trouvé est codée *offer* (offre), comme dans le CSV du corpus : personne
ne regarde le spectateur (2e éd., p. 119 ; 3e éd., p. 118). Comme il n’y a
pas de regard à réviser, ce contact ne compte que lorsque **Compter aussi
les étiquettes que l’analyste n’a pas révisées** est coché.

**Étiquettes révisées seulement.** Par défaut, l’étiquette d’un analyste ne
compte que s’il l’a confirmée ou modifiée : un champ laissé intact n’est pas
un jugement, et le compter gonflerait l’accord avec SemioVis. Le contact
compte comme révisé lorsque le regard de chaque visage l’a été. Cochez
**Compter aussi les étiquettes que l’analyste n’a pas révisées** pour inclure
les champs intacts, qui valent alors l’étiquette automatique. La ligne sous
la case indique quelle règle s’applique.

## Lire le tableau {#reliability-table}

Le tableau **Accord par champ** comporte les colonnes suivantes :

- **Champ**, marqué *ordinal* pour la distance sociale et l’angle vertical.
- **Images** : le nombre d’images (ou de visages) codées par au moins deux
  codeurs.
- **Accord** : la part des paires de codes concordantes au sein des images,
  sur l’ensemble de ces paires.
- **α de Krippendorff (IC à 95 %)** : alpha, avec un intervalle à 95 % entre
  parenthèses lorsqu’il peut être calculé.
- **κ de Cohen** : kappa pour deux codeurs ; au-delà, la colonne indique
  *(moyenne des paires)*.
- **Lecture de α** : *Fiable (α ≥ 0,800)*, *Conclusions provisoires
  seulement (0,667–0,800)* ou *Non fiable (α < 0,667)*.

*n.d.* signifie non défini : moins de deux images codées, ou une seule
étiquette utilisée par tous.

Calcul des statistiques :

- **L’α de Krippendorff** fonctionne avec un nombre quelconque de codeurs et
  des codes manquants. Il est nominal pour les champs nominaux et ordinal
  pour les deux champs ordinaux.
- **L’intervalle** rééchantillonne les images 1 000 fois avec une graine
  fixe : il est donc le même chaque fois que vous ouvrez la vue. Il n’est pas
  donné en dessous de cinq images, ni lorsque α ne peut pas être calculé dans
  un trop grand nombre de rééchantillonnages.
- **Le κ de Cohen** est calculé pour chaque paire de codeurs sur les images
  que les deux ont codées ; pour les champs ordinaux, il utilise des poids
  quadratiques.

Les lectures sont des conventions, non des règles : celle de Krippendorff
pour α et les bandes de Landis & Koch pour κ (*Léger*, *Passable*, *Modéré*,
*Substantiel*, *Presque parfait* ; *Médiocre* en dessous de zéro).

### Détail d’un champ {#reliability-detail}

Cliquez sur une ligne pour ouvrir son détail :

- **Paire de codeurs** : images, accord et κ pour chaque paire, avec la
  lecture de Landis & Koch. Cliquez sur une paire pour la sélectionner.
- **Tableau croisé** : les codes de la paire sélectionnée, premier codeur en
  lignes, second en colonnes, uniquement pour les catégories utilisées par
  l’un ou l’autre. La diagonale contient les accords.
- **Désaccords** : chaque image (ou visage) où les codes diffèrent, avec la
  valeur de chaque codeur ; les 60 premiers sont listés. Cliquez sur l’un
  d’eux pour ouvrir l’image dans **Analyse**. Les images provenant d’un
  fichier de projet qui ne sont pas dans la session ne peuvent pas être
  ouvertes.

![Le détail d’un champ : l’accord pour chaque paire de codeurs et le tableau croisé.](img/14-reliability-detail.png)

### Accord élevé, α faible {#reliability-paradox}

Lorsque presque toutes les images reçoivent la même étiquette (par exemple
*offer* pour 38 images sur 40), α et κ peuvent être faibles alors que les
codeurs s’accordent sur presque chaque image. Les deux statistiques
corrigent l’accord attendu par hasard, et avec si peu de variation, l’accord
dû au hasard est déjà élevé : un seul désaccord pèse alors lourd. Indiquez
le pourcentage d’accord et la distribution des étiquettes à côté de α, et
demandez-vous si le champ est réellement discriminant dans votre corpus.

## Exports {#reliability-exports}

Trois boutons au-dessus du tableau enregistrent les résultats dans votre
dossier Téléchargements :

- **CSV des résultats** : une ligne par champ, avec les colonnes `field`,
  `level`, `units`, `coders`, `agreement`, `alpha`, `alpha_low`,
  `alpha_high`, `kappa_mean` et `pairs` (κ et nombre d’images pour chaque
  paire).
- **CSV des codages** : une ligne par image, champ et codeur, avec les
  colonnes `unit`, `filename`, `face`, `field`, `coder` et `value`.
  Utilisez-le pour recalculer les statistiques dans R ou Python, par exemple
  avec le package `irr`.
- **JSON** : les deux, avec la liste des codeurs et l’indication de
  l’inclusion ou non des étiquettes non révisées.

## Citer les statistiques {#reliability-citing}

Indiquez les codeurs, le nombre d’images, si les étiquettes non révisées ont
été comptées, l’édition et les réglages d’analyse, et pour chaque champ
l’accord, α avec son intervalle et, si vous le souhaitez, κ. Références :

- Cohen, J. (1960). A coefficient of agreement for nominal scales.
  *Educational and Psychological Measurement*, 20(1), 37–46.
- Cohen, J. (1968). Weighted kappa: Nominal scale agreement with provision
  for scaled disagreement or partial credit. *Psychological Bulletin*, 70(4),
  213–220.
- Krippendorff, K. (2011). *Computing Krippendorff’s alpha-reliability*.
  Annenberg School for Communication, University of Pennsylvania.
- Krippendorff, K. (2018). *Content analysis: An introduction to its
  methodology* (4th ed.). Sage.
- Landis, J. R., & Koch, G. G. (1977). The measurement of observer agreement
  for categorical data. *Biometrics*, 33(1), 159–174.
- Zapf, A., Castell, S., Morawietz, L., & Karch, A. (2016). Measuring
  inter-rater reliability for nominal data: Which coefficients and
  confidence intervals are appropriate? *BMC Medical Research Methodology*,
  16, 93.

L’intervalle bootstrap suit Zapf et al. (2016). La validation par rapport à
des exemples publiés et au package `irr` est décrite dans [le document des
règles](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md),
*Reliability*.
