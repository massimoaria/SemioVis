# Matérialité {#materiality}

L’onglet **Matérialité** enregistre la manière dont l’image a été produite
et la surface sur laquelle elle est réalisée ou vue (*Reading Images*,
chap. 7, *Materiality and meaning*). L’en-tête de l’onglet indique
**Matérialité · Chap. 7**. Il est rempli par l’analyse compositionnelle et
n’a pas de texte d’interprétation propre.

![L’onglet Matérialité pour la reproduction d’un tableau, avec la liste des indices et le menu Surface.](img/09-materiality-tab.png)

## Ce que montre l’onglet {#materiality-tab}

- **Technologie de production** (*production technology*) : la classe
  suggérée, avec **Confirmer** et **Modifier…** et la page dans l’édition
  choisie.
- **Ce que montre le fichier** : les indices qui ont conduit à la
  suggestion, sous forme de phrases simples, et une barre par technologie
  indiquant sa part dans les éléments recueillis.
- **Surface** (*surface*) : un menu que vous renseignez vous-même.

## Technologie de production {#materiality-technology}

Le livre distingue trois classes de technologie de production (2e éd.,
p. 217–218 ; 3e éd., p. 227–228) :

- **À la main** (*hand*) : réalisée à la main avec des outils tenus en main
  (pinceau, crayon, ciseau, plume) ;
- **Enregistrement** (*recording*) : enregistrée par un dispositif plus ou
  moins automatisé (photographie, film) ;
- **Synthèse** (*synthesizing*) : synthétisée numériquement en modélisant
  ce qui est montré (graphisme numérique, rendu, images générées).

Un fichier ne peut pas dire comment son image a été faite : SemioVis ne
fait donc que *suggérer* une classe, à partir d’indices tels que :

- des données d’appareil photo dans le fichier (marque, modèle ou
  exposition), un indice fort d’enregistrement ;
- un logiciel de retouche, de dessin ou de génération d’images nommé dans
  le fichier, un indice de synthèse ;
- des lignes serrées sur un fond uni, comme dans un dessin, une gravure ou
  une estampe (à la main) ;
- de grandes zones de couleur parfaitement unie, et peu de couleurs
  distinctes (synthèse) ;
- un grain fin et régulier, comme celui d’un capteur photo ou d’un scanner
  (enregistrement).

Lorsqu’aucun indice ne s’applique, l’enregistrement est supposé, comme cas
le plus courant, et la liste des indices le précise. Les indices et leurs
pondérations sont des choix de SemioVis (voir
[le document des règles](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Materiality*).

Le statut affiché à côté de l’étiquette indique la force des éléments
recueillis : *Suggérée, indices assez nets* ou *Suggérée, indices faibles*.
Après votre modification, la valeur d’origine est affichée comme *Étiquette
suggérée*.

### Le tableau qui est une photographie {#materiality-reproductions}

Le livre souligne que les frontières ne sont pas nettes : les photographies
sont retouchées, et les tableaux nous parviennent sous forme de
photographies. En tant que fichier, un tableau reproduit est une
photographie ou un scan : SemioVis le lit donc comme un enregistrement.
Chaque fois que l’enregistrement est suggéré sans données d’appareil photo,
la liste des indices ajoute un rappel invitant à confirmer. Si ce qui a été
réalisé est un tableau ou un dessin, réglez la technologie sur **À la
main**.

## Surface {#materiality-surface}

La surface est le lieu où l’image est réalisée ou vue : un mur ou un écran
favorise une réception publique, une page une réception privée (3e éd.,
p. 230). Le fichier ne peut pas le dire, c’est pourquoi SemioVis ne la
définit jamais. Choisissez **Papier**, **Toile**, **Mur**, **Écran**,
**Panneau d’affichage**, **Emballage**, **Textile** ou **Autre**, ou
laissez-la sur **Non défini**. Le livre ne fixe pas de liste de surfaces ;
celle-ci est propre à SemioVis.

La surface est enregistrée avec le projet, apparaît dans le rapport et les
exports, et fait partie des champs comparés dans [Fiabilité](#reliability),
où seuls les analystes la codent.

## Réviser l’onglet {#materiality-review}

1. Lisez **Ce que montre le fichier**. Une suggestion qui ne repose que sur
   « aucun indice clair » est une supposition.
2. Servez-vous de ce que vous savez de la source de l’image : où elle a été
   publiée, qui l’a faite. Écrivez-le aussi dans **Contexte pour
   l’interprète** (voir [Contexte](#context)).
3. **Confirmez** ou **modifiez** la technologie (**Confirmer**,
   **Modifier…**), puis définissez la **Surface**.

## Erreurs typiques {#materiality-errors}

- **Métadonnées supprimées.** Les images téléchargées sur le Web ou sur les
  réseaux sociaux perdent en général leurs données d’appareil photo. Une
  photographie repose alors sur des indices faibles comme le grain.
- **Mentions de logiciel.** Un logiciel de retouche nommé dans le fichier
  oriente vers la synthèse même s’il n’a fait que recadrer ou
  redimensionner une photographie.
- **Scans d’estampes et de dessins.** Le grain du scanner peut l’emporter
  sur le trait et suggérer un enregistrement.
- **Photographies numériques lisses.** Une forte réduction du bruit ou une
  forte compression supprime le grain, et de grandes zones unies (ciel, fond
  de studio) peuvent suggérer une synthèse.
- **Images générées.** Les images produites par des modèles génératifs ont
  souvent un aspect photographique et ne portent aucune mention ; elles
  peuvent être suggérées comme enregistrement.
