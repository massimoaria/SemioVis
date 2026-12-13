# Réviser et corriger les étiquettes {#review}

SemioVis propose ; vous décidez. Chaque classification de l’Inspecteur peut
être confirmée ou modifiée, et la lecture représentationnelle peut être
corrigée en dessinant sur l’image. Vos décisions sont conservées à part des
résultats automatiques et appliquées par-dessus. Cela a trois conséquences :

- relancer une analyse, ou la mettre à jour après un changement de réglages,
  ne fait jamais perdre votre révision ;
- la valeur automatique est toujours conservée, ce qui vous permet d’y
  revenir ;
- les rapports, les exports et les statistiques de fiabilité savent
  distinguer les étiquettes que vous avez fixées de celles fixées par la
  machine.

## Confirmer ou modifier {#confirm-change}

Chaque étiquette révisable affiche son nom, sa valeur, un statut et deux
boutons.

![Une étiquette de l’onglet Interactive après modification : le statut Modifié par vous, l’étiquette automatique en dessous et le bouton qui la rétablit.](img/11-changed-label.png)

1. Lisez la valeur. Pour l’étiquette principale d’un onglet (Structure,
   Composition, Technologie de production), une définition d’une ligne suit,
   avec sa page dans le livre.
2. Cliquez sur **Confirmer** si la valeur est juste. Le statut devient
   *Confirmé par vous* et le bouton **Confirmer** disparaît.
3. Cliquez sur **Modifier…** si elle est fausse. Une liste s’ouvre avec
   toutes les valeurs que le champ peut prendre ; la valeur automatique est
   marquée *(automatique)*. Choisissez une valeur.
4. Le statut devient *Modifié par vous*, et une ligne en dessous conserve la
   valeur automatique, par exemple *Étiquette automatique : Offre*.
5. Pour annuler une modification, cliquez sur le bouton à flèche circulaire
   (**Revenir à l’étiquette automatique**) à côté de **Modifier…**, ou
   choisissez dans la liste la valeur marquée *(automatique)*. L’étiquette
   revient à *Automatique*, et non à *Confirmé*.

Une étiquette que vous modifiez après l’avoir confirmée perd sa
confirmation : elle est désormais *Modifié par vous*.

### Les mots de statut {#status-words}

| Statut | Signification |
|---|---|
| *Automatique* | la valeur calculée par SemioVis, pas encore révisée |
| *Confirmé par vous* | vous avez approuvé la valeur automatique |
| *Modifié par vous* | vous avez choisi une autre valeur |
| *D’après vos modifications* | (Structure seulement) la valeur suit les participants et les vecteurs que vous avez modifiés ; voir [L’éditeur](#editor) |
| *Suggérée, indices assez nets* / *Suggérée, indices faibles* | (Technologie de production seulement) la suggestion automatique, avec la netteté des indices présents dans le fichier |

### Quelles étiquettes peuvent être révisées {#reviewable-labels}

| Onglet | Étiquettes avec Confirmer et Modifier… |
|---|---|
| **Représentationnelle** | **Structure** |
| **Interactive** | **Regard** de chaque visage ; **Distance sociale (figure principale)**, lorsqu’une distance a pu être mesurée ; **Angle vertical** ; **Angle horizontal** |
| **Compositionnelle** | **Composition** ; **Parcours de lecture** |
| **Matérialité** | **Technologie de production** |
| **Texte** | **Idéal–Réel** ; **Donné–Nouveau** ; **Encadrement entre texte et image** ; **Élément le plus saillant** |

Quelques éléments se codent différemment :

- Le **Contact** (*contact*) de l’onglet Interactive ne se fixe pas
  directement. Il suit la majorité des étiquettes **Regard** des visages :
  modifiez donc le regard des visages.
- La **Surface** (*surface*) de l’onglet Matérialité est une simple liste
  (**Non défini**, Papier, Toile, Mur, Écran, Panneau d’affichage, Emballage,
  Textile, Autre). Le fichier ne peut pas révéler la surface : il n’y a donc
  pas de valeur automatique à confirmer.
- La **Relation image–texte** de l’onglet Texte (**Statut**, **Relation
  logico-sémantique**, **Barthes**) n’a pas non plus de valeur automatique.
  Vous choisissez chaque valeur dans sa liste, ou vous interrogez un modèle
  avec **Suggérer**, puis vous acceptez (**Accepter**) ou écartez
  (**Masquer**) sa proposition. Voir [Texte et image](#text).
- L’**Orientation de codage** (*coding orientation*) de l’onglet Interactive
  est un réglage, non une étiquette : la modifier relance l’analyse de
  l’image. Voir [Orientation de codage](#coding-orientation).
- La couleur n’a pas d’étiquettes révisables : ses traits sont des mesures.

Les catégories que SemioVis ne détecte jamais sont accessibles par
**Modifier…**. La liste **Structure** contient tous les types narratifs et
conceptuels, y compris les processus mentaux, de parole (*speech*, verbaux
dans la 2e édition) et de conversion, que vous seul pouvez fixer. Avec la
3e édition, la liste **Composition** propose toujours *Centrée · circulaire
(2e éd.)*, marquée comme catégorie de la 2e édition.

### L’interprétation suit vos modifications {#rewrite}

Lorsque vous modifiez une étiquette, SemioVis envoie le résultat corrigé au
moteur d’interprétation, et le texte de cette métafonction est réécrit selon
vos choix. Pendant la rédaction, le texte est grisé ; une fois terminé, la
carte indique *Réécrit après vos modifications.* Si le moteur ne parvient pas
à le rédiger, la carte indique *Impossible de réécrire le texte après vos
modifications.* ; cliquez sur **Régénérer** pour réessayer.

Deux types de champ ne déclenchent pas de réécriture, car ils ne font partie
d’aucun texte d’interprétation :

- les champs de matérialité : **Technologie de production** et **Surface** ;
- les champs de la relation image–texte : **Statut**, **Relation
  logico-sémantique** et **Barthes**.

Les quatre étiquettes de placement du texte verbal (**Idéal–Réel**,
**Donné–Nouveau**, **Encadrement entre texte et image**, **Élément le plus
saillant**) relèvent de la lecture compositionnelle : les modifier réécrit
donc le texte compositionnel.

Confirmer une étiquette ne réécrit jamais rien : le texte s’accorde déjà
avec elle.

> **Remarque.** Si vous revenez à la valeur automatique pour tous les champs
> modifiés d’une métafonction, son texte réécrit est abandonné et le texte
> d’origine revient.

### Où apparaît la révision {#review-appears}

- **Vue Rapport** : *Votre révision : N étiquettes modifiées, M confirmées*,
  suivi d’un résumé de vos modifications des participants et des vecteurs.
  Le rapport indique quelles étiquettes vous avez fixées et lesquelles
  viennent de la machine. Voir [Rapports](#reports).
- **Corpus** : la colonne et le filtre **Révision** (*Automatique*,
  *Confirmée*, *Modifiée par vous*). Voir [Le tableau du corpus](#corpus-table).
- **Export CSV** : les colonnes `review`, `changed_fields` et
  `editor_changes`. Voir [Exports](#exports).
- Les **fichiers de projet** conservent chaque confirmation, modification et
  correction, ainsi que les textes réécrits. Voir
  [Projets et seconds codeurs](#projects).
- La **Fiabilité** ne compte, par défaut, que les étiquettes qu’un codeur a
  confirmées ou modifiées. Voir [Fiabilité](#reliability).

## L’éditeur : participants, vecteurs et lignes du regard {#editor}

La lecture représentationnelle dépend de ce que les détecteurs ont trouvé :
un participant (*participant*) ou un bras manqué peut faire d’une image
transactionnelle (*transactional*) une image non transactionnelle. Au lieu de
vous contenter de remplacer l’étiquette **Structure**, vous pouvez corriger
les éléments à partir desquels elle est calculée. Après chaque modification,
SemioVis recalcule la structure et les rôles avec les mêmes règles que
l’analyse automatique, et réécrit le texte représentationnel.

L’éditeur fonctionne dans l’onglet **Représentationnelle**. Une barre
d’outils apparaît en haut à gauche de l’image :

| Outil | Usage |
|---|---|
| **Observer** | le mode normal : faites défiler pour zoomer, glissez pour vous déplacer |
| **Participant** | tracez un cadre autour d’un participant que la machine a manqué |
| **Action** | glissez de l’Acteur (*Actor*) au But (*Goal*) : un bras, un outil, une ligne de mouvement |
| **Regard** | glissez des yeux du Réacteur (*Reacter*) vers ce qu’il regarde |

Lorsqu’un outil de dessin est actif, une indication sous la barre d’outils
rappelle la marche à suivre. Appuyez sur **Échap** pour arrêter de dessiner et
revenir à **Observer**. Un simple clic ne fait rien : seul un glissement
dessine.

![La barre d’outils d’édition avec l’outil Action sélectionné, prête à tracer un vecteur d’un participant à un autre.](img/11-editor.png)

### Ajouter un participant {#add-participant}

1. Sélectionnez **Participant** (ou cliquez sur **Commencer** dans
   l’indication sous l’étiquette Structure).
2. Tracez un cadre autour de la personne, de l’animal ou de l’objet.
3. Le nouveau participant apparaît dans la liste **Participants** sous le nom
   *participant*, marqué *ajouté par vous*. C’est par défaut une personne.
4. Cliquez sur son icône en forme de crayon pour lui donner un nom et un type
   (**Personne**, **Animal**, **Objet**). Appuyez sur Entrée ou cliquez
   ailleurs pour conserver le nom.

### Tracer une action ou une ligne du regard {#draw-vector}

1. Sélectionnez **Action** ou **Regard**.
2. Appuyez sur le participant d’où part le vecteur (*vector*) (l’Acteur, ou
   les yeux du Réacteur) et glissez jusqu’au participant qu’il atteint (le
   But, ou le Phénomène (*Phenomenon*)). Relâchez.
3. Le vecteur est relié au participant situé sous son point de départ et à
   celui situé sous son point d’arrivée. Lorsque des cadres se chevauchent,
   c’est le plus petit cadre sous le point qui est retenu. Un vecteur qui
   n’aboutit sur aucun participant n’a ni But ni Phénomène, comme dans une
   action non transactionnelle.
4. Le vecteur apparaît dans la liste **Vecteurs** sous la forme *Action (tracé
   par vous)* ou *Ligne du regard (tracé par vous)*, avec les deux participants qu’il
   relie.

Tracez d’abord les participants, puis les vecteurs qui les relient.

### Supprimer, renommer et attribuer des rôles {#edit-participants}

Dans la liste **Participants** :

- l’icône en forme de crayon ouvre l’éditeur du participant : nom, type et
  **Rôles** ;
- l’icône de corbeille supprime le participant. Les vecteurs qui pointaient
  vers lui perdent cette extrémité.

Dans la liste **Vecteurs**, l’icône de corbeille supprime un vecteur,
automatique ou tracé.

Les rôles (Acteur, But, Réacteur, Phénomène, Porteur, Attribut possessif,
Attribut symbolique) découlent normalement des vecteurs, et l’éditeur
indique *Rôles (d’après les vecteurs)*. Cliquez sur un rôle pour l’activer
ou le désactiver : dès lors, les rôles du participant sont *définis par
vous* et sont conservés lorsque la structure est recalculée. **Revenir aux
rôles d’après les vecteurs** rétablit les rôles calculés.

### Suivre et abandonner vos modifications {#discard-edits}

Après la première modification, un encadré sous l’étiquette Structure
indique **Modifié par vous**, avec un résumé tel que *1 participant ajouté,
1 vecteur tracé*, et l’état du recalcul : *Recalcul de la structure…*, *La
structure et les rôles suivent vos modifications.*, ou, en cas d’échec,
*Impossible de recalculer la structure ; modifiez à nouveau pour réessayer.*
L’étiquette Structure affiche le statut *D’après vos modifications*.

**Abandonner** supprime toutes les modifications et rétablit les
participants et les vecteurs automatiques. Cette action est irréversible.

Les modifications et les changements d’étiquette se combinent : les
modifications sont appliquées d’abord, puis toute valeur que vous avez
choisie avec **Modifier…** pour la Structure. Si vous modifiez la Structure à
la main, cette valeur l’emporte sur celle recalculée à partir de vos
modifications.

Les modifications sont listées dans le rapport, dans la colonne
`editor_changes` du CSV, et dans le CSV des participants, où les
participants que vous avez tracés ont `added_by_analyst` égal à 1.
