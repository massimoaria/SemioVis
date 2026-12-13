# Signification représentationnelle {#representational}

L’onglet **Représentationnelle** de l’inspecteur code ce que l’image montre
comme se produisant ou comme étant : qui sont les participants
(*participants*), si des vecteurs (*vectors*) les relient et, par
conséquent, si l’image est une structure *narrative* ou
*conceptuelle* (*conceptual*) (*Reading Images*, chap. 2–3). L’en-tête de
l’onglet indique **Représentationnelle · Chap. 2–3**.

![L’onglet Représentationnelle avec une image transactionnelle, les calques Participants et Vecteurs de processus activés.](img/05-representational-tab.png)

## Ce que montre l’onglet {#representational-tab}

De haut en bas :

- **Structure** : l’étiquette principale, par exemple *Narratif ·
  transactionnel* ou *Conceptuel · analytique*, avec une définition d’une
  ligne et sa page dans l’édition choisie. En dessous se trouvent les
  boutons **Confirmer** et **Modifier…** (voir [Confirmer et modifier une
  étiquette](#confirm-change)).
- Une ligne vous invitant à dessiner ce que la machine a manqué, avec un
  lien **Commencer** qui sélectionne l’outil participant ou, une fois que
  vous avez modifié la représentation, un encadré **Modifié par vous** (voir
  [Modifier la représentation](#representational-editing)).
- **Participants** : chaque participant détecté ou dessiné, personnes et
  animaux d’abord, puis objets, chacun par ordre de confiance. Chaque ligne
  donne l’étiquette, la confiance de détection (ou *ajouté par vous*), les
  rôles sous forme de petites pastilles, un crayon pour le modifier et une
  corbeille pour le supprimer. Survoler une ligne met en évidence le cadre
  sur l’image.
- **Vecteurs** : les *vecteurs de processus* (*process vectors*), chacun
  qualifié d’*Action*, de *Ligne du regard* (*eyeline*) ou de *Ligne entre
  participants*, suivi de *(tracé par vous)* si vous l’avez dessiné, et les deux
  participants qu’il relie (*personne* lorsqu’une extrémité est libre). Sous
  la liste : **Autres lignes diagonales** (des lignes qui ne relient
  personne et ne jouent aucun rôle dans la classification) et **Direction
  dominante**.
- **Interprétation** : le texte de cette métafonction (voir [Texte
  d’interprétation et modèles](#interpretation)).
- **Entre métafonctions** : une ligne pour la structure, le contact, la
  distance, l’angle, la composition et le parcours de lecture. Cliquez sur
  une ligne pour ouvrir l’onglet correspondant.

Sur l’image, les calques **Participants**, **Vecteurs de processus** et
**Lignes diagonales** montrent les mêmes éléments (voir [Calques](#layers)).

## Comment SemioVis parvient à l’étiquette {#representational-rules}

Les règles complètes, avec chaque seuil, figurent dans [le document des règles](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md)
(*Representational meaning*). En résumé :

**Participants.** Un détecteur d’objets trouve les personnes, les animaux
et les objets (80 classes courantes). Chaque cadre devient un participant.
Les visages et les corps sont associés aux cadres de personnes qui les
contiennent.

**Vecteurs.** SemioVis en construit trois sortes :

- une *action*, à partir d’un bras tendu, repéré grâce aux points clés du
  corps ;
- une *ligne du regard*, à partir d’un visage détourné du spectateur, dans
  la direction de la tête ;
- une *ligne*, à partir d’un bord diagonal marqué dans l’image. Les lignes
  horizontales et verticales sont écartées, car elles appartiennent le plus
  souvent au décor.

Un bras ou une ligne du regard *atteint* un participant lorsque son rayon
rencontre un autre cadre. Une ligne ne compte que si elle relie deux
cadres, dont au moins une personne ou un animal. Seuls les vecteurs qui
partent d’un participant ou en atteignent un sont des **vecteurs de
processus** ; le livre exige, pour une structure narrative, un vecteur
reliant des participants (2e éd., p. 59 ; 3e éd., chap. 2).

Les **structures narratives** sont examinées dans cet ordre, la première
qui s’applique l’emportant :

| Étiquette | Ce que SemioVis recherche | Pages |
|---|---|---|
| Bidirectionnel (*bidirectional*) | Deux participants reliés par des vecteurs dans les deux sens | 2e éd., p. 66 ; 3e éd., p. 61–62 |
| Transactionnel (*transactional*) | Un vecteur d’action partant d’un Acteur (*Actor*) atteint un But (*Goal*) | 2e éd., p. 64–66 ; 3e éd., p. 60–61 |
| Réactionnel (*reactional*) | Une ligne du regard partant d’un Réacteur (*Reacter*) atteint un Phénomène (*Phenomenon*) | 2e éd., p. 67 ; 3e éd., p. 62–63 |
| Événement (*event*) | Un vecteur d’action atteint un But mais ne part d’aucun participant | 2e éd., p. 64 ; 3e éd., p. 60 |
| Non transactionnel (*non-transactional*) | Des participants émettent des bras ou des lignes du regard qui n’atteignent personne | 2e éd., p. 63 ; 3e éd., p. 59 |

Les **structures conceptuelles** sont retenues lorsqu’il n’existe aucun
vecteur de processus, et examinées dans cet ordre :

| Étiquette | Ce que SemioVis recherche | Pages |
|---|---|---|
| Classificatoire (*classificational*) | Trois participants ou plus d’une même sorte et de taille semblable, alignés en ligne ou en colonne, ou cinq ou plus d’une même sorte | 2e éd., p. 79 ; 3e éd., p. 76–80 |
| Analytique (*analytical*) | Un participant dont le cadre en contient au moins deux plus petits : le Porteur (*Carrier*) et ses Attributs possessifs (*Possessive Attributes*) | 2e éd., p. 87 ; 3e éd., p. 83 |
| Symbolique (*symbolic*) | Dans tous les autres cas ; le plus grand participant est pris comme Porteur | 2e éd., p. 105 ; 3e éd., p. 102 |

Les seuils de taille, d’angle et de distance qui sous-tendent ces tests sont
des choix de SemioVis : le livre ne donne aucun chiffre.

**Rôles.** Acteur et But proviennent des vecteurs d’action, Réacteur et
Phénomène des lignes du regard, Porteur et Attribut possessif du test
analytique, et Porteur seul du test symbolique. Dans une image non
transactionnelle, l’émetteur est Acteur (bras) ou Réacteur (ligne du
regard).

### Les processus que vous seul pouvez attribuer {#representational-analyst-only}

Trois processus narratifs ne sont jamais attribués automatiquement, car ils
dépendent d’éléments que les détecteurs ne voient pas :

- **mental** (*mental*) : une bulle de pensée relie un Ressenteur
  (*Senser*) à une pensée (2e éd., p. 68 ; 3e éd., p. 63–64) ;
- **verbal** (*verbal*, 2e édition) ou **de parole** (*speech*,
  3e édition) : une bulle de dialogue relie un Locuteur (*Sayer*) à un
  énoncé (2e éd., p. 68 ; 3e éd., p. 63–64) ;
- **de conversion** (*conversion*) : une chaîne dans laquelle un
  participant est But d’une action et Acteur de la suivante (2e éd.,
  p. 68–70 ; 3e éd., p. 64–65).

Choisissez-les avec **Modifier…** dans le champ **Structure**. Le rôle
**Attribut symbolique** (*Symbolic Attribute*) ne s’attribue lui aussi
qu’à la main.

> **Remarque.** Lorsque la 3e édition est sélectionnée, le menu indique
> *Narratif · de parole* ; avec la 2e, *Narratif · verbal*. Le code
> enregistré est le même, de sorte que projets et exports restent
> comparables d’une édition à l’autre.

## Réviser l’étiquette {#representational-review}

Il existe deux façons de corriger cet onglet, et elles n’ont pas le même
effet.

1. **Modifier seulement l’étiquette.** Utilisez **Modifier…** dans
   **Structure** et choisissez une autre valeur. Les participants et les
   vecteurs restent tels quels ; l’étiquette affiche *Modifié par vous* et
   la valeur automatique est conservée en dessous. L’interprétation est
   réécrite selon votre choix.
2. **Corriger les éléments.** Ajoutez, supprimez ou requalifiez des
   participants et des vecteurs (ci-dessous). SemioVis recalcule alors la
   structure et les rôles à partir de votre version, avec les mêmes règles
   que l’analyse automatique.

Utilisez la première lorsque les éléments sont justes mais que la lecture
diffère (par exemple, un processus mental) ; utilisez la seconde lorsque la
machine a manqué ou inventé un participant ou un vecteur.

### Modifier la représentation {#representational-editing}

Les outils de dessin en haut à gauche de l’image (**Participant**,
**Action**, **Regard**, et **Observer** pour revenir au déplacement) sont
décrits dans [L’éditeur représentationnel](#editor). Dans l’inspecteur,
vous pouvez aussi :

- cliquer sur le crayon à côté d’un participant pour le renommer, définir
  son type (**Personne**, **Animal**, **Objet**) et activer ou désactiver
  ses rôles : **Acteur**, **But**, **Réacteur**, **Phénomène**,
  **Porteur**, **Attribut possessif**, **Attribut symbolique**. La légende
  indique si les rôles sont *(d’après les vecteurs)* ou *(définis par
  vous)* ; **Revenir aux rôles d’après les vecteurs** annule votre choix ;
- cliquer sur la corbeille à côté d’un participant ou d’un vecteur pour le
  supprimer.

Chaque modification déclenche un recalcul. L’encadré **Modifié par vous**
résume ce que vous avez changé (par exemple « 1 participant ajouté,
1 vecteur tracé ») et affiche *Recalcul de la structure…* pendant le
traitement. Le champ **Structure** affiche ensuite le statut *D’après vos
modifications*. **Abandonner** revient aux participants et vecteurs
automatiques.

Les rôles que vous avez définis à la main sont conservés lorsque la
structure est recalculée.

![L’éditeur de participant ouvert sur une ligne : nom, type et pastilles de rôles.](img/05-participant-editor.png)

## Erreurs typiques {#representational-errors}

- **Participants manqués.** Les objets petits, partiellement cachés ou
  inhabituels (logos, figures dessinées, produits hors des 80 classes) ne
  sont souvent pas détectés. Une lecture analytique ou symbolique peut alors
  reposer sur le mauvais Porteur. Dessinez le participant.
- **Faux vecteurs de type ligne.** Un bord diagonal (une table, une route,
  une ombre) qui relie par hasard une personne et un objet peut produire une
  étiquette transactionnelle. Vérifiez la liste **Vecteurs** : si une
  *Ligne entre participants* n’est pas une action, supprimez-la.
- **Lignes du regard déduites de l’orientation de la tête.** La ligne du
  regard suit la tête, non les yeux. Une personne qui regarde de côté, la
  tête de face, ne produit aucune ligne du regard ; une tête tournée alors
  que les yeux fixent l’objectif en produit une. Dessinez ou supprimez les
  lignes du regard selon les besoins.
- **Bras pointés par hasard.** Un bras tendu posé sur quelque chose, ou
  levé dans un geste adressé à personne, peut être lu comme une action ou
  comme un vecteur non transactionnel.
- **Portraits de groupe.** Cinq personnes ou plus de taille semblable sont
  traitées comme une structure classificatoire même lorsqu’elles
  interagissent. Examinez les vecteurs avant de confirmer.
- **Bulles et légendes.** Les bulles de dialogue et de pensée ne sont pas
  reconnues. Attribuez vous-même le processus mental ou verbal/de parole.
