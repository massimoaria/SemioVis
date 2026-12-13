# Projets et seconds codeurs {#projects}

SemioVis ne conserve pas la session lorsque vous quittez l’application. Pour
garder votre travail, ou pour transmettre un corpus à un autre analyste,
enregistrez-le comme *projet* : un seul fichier portant l’extension
`.semiovis.json`.

## Ce que contient un projet {#project-contents}

Un fichier de projet contient, pour chaque image de la session :

- l’image elle-même, intégrée au fichier ;
- le **Contexte pour l’interprète** ;
- les résultats terminés des trois analyses (les analyses encore en cours,
  ou qui ont échoué, ne sont pas enregistrées) ;
- votre révision : les étiquettes que vous avez confirmées, celles que vous
  avez modifiées, et vos corrections des participants et des vecteurs ;
- les textes d’interprétation réécrits après vos modifications.

Il enregistre aussi les réglages d’analyse avec lesquels les résultats ont
été calculés : édition, méthode de saillance, grille, orientation de codage
et sens de lecture.

Un fichier de projet ne contient jamais de clés API ni le choix du moteur
d’interprétation. Comme les images y sont intégrées, un fichier de projet est
plus volumineux que les fichiers d’images qu’il contient.

## Enregistrer un projet {#save-project}

1. Ouvrez **Corpus** dans la barre latérale.
2. Cliquez sur **Enregistrer le projet**. Le bouton est disponible dès que
   la session contient au moins une image.
3. Le fichier est enregistré dans votre dossier Téléchargements sous le nom
   `semiovis_project_<date>.semiovis.json`. Renommez-le et déplacez-le là où
   vous conservez vos données de recherche.

Enregistrez à nouveau chaque fois que vous souhaitez une nouvelle copie :
chaque enregistrement écrit un nouveau fichier avec toute la session.

## Ouvrir un projet {#open-project}

1. Cliquez sur **Ouvrir un projet**, sur l’écran d’accueil d’**Analyse** ou
   dans la vue **Corpus**.
2. Choisissez un fichier `.semiovis.json`.
3. SemioVis ajoute les images du projet à la session, rétablit leurs
   résultats, leur révision et leurs corrections, et ouvre la première dans
   **Analyse**. Rien n’est analysé à nouveau.

Lorsque le projet a été enregistré avec d’autres réglages d’analyse,
SemioVis adopte les réglages du projet afin que ses résultats restent à
jour, et le signale par un bref message, par exemple *Réglages d’analyse
repris du projet : édition : 2e édition, grille : 2 × 2*. Ces réglages
deviennent les vôtres pour le reste de la session et au-delà : vérifiez-les
dans **Réglages** avant d’analyser de nouvelles images.

> **Remarque.** Ouvrir un projet ajoute des images à la session ; cela ne la
> remplace pas. Une image déjà présente dans la session (le même fichier)
> n’est pas ajoutée à nouveau : elle reste telle quelle, avec votre révision
> actuelle, et le message la mentionne sous *Déjà dans cette session, non
> ajoutées à nouveau*. Pour travailler sur un projet seul, ouvrez-le juste
> après avoir démarré SemioVis, ou retirez d’abord les autres images du
> bandeau d’images.

Si une image ne peut pas être restaurée, son nom et la raison apparaissent
sous les boutons ; les autres images sont ouvertes. Un fichier qui n’est pas
un projet donne *Ce n’est pas un fichier de projet SemioVis*. Un projet
enregistré par une version plus récente de SemioVis donne *Ce projet a été
enregistré par une version plus récente de SemioVis* : mettez l’application
à jour pour l’ouvrir.

## Confier un corpus à un second codeur {#second-coder}

Un fichier de projet est le moyen de partager un corpus : le second codeur
n’a besoin que de SemioVis et du fichier, pas des images d’origine.

Ce que voit le second codeur dépend du moment où vous enregistrez. Un projet
transporte votre révision : un codeur qui ouvre un projet que vous avez déjà
révisé voit vos étiquettes marquées *Modifié par vous* et *Confirmé par
vous*, et son propre codage ne serait plus indépendant. Pour un second
codage en aveugle :

1. Ajoutez les images et laissez toutes les analyses se terminer. **Tout
   analyser** dans la vue Corpus lance celles qui manquent.
2. Avant de réviser quoi que ce soit, cliquez sur **Enregistrer le projet**.
   Ce fichier ne contient que les étiquettes automatiques. Remettez-le au
   second codeur.
3. Révisez les étiquettes dans votre propre session, et enregistrez votre
   projet dans un fichier distinct.
4. Le second codeur ouvre le fichier que vous lui avez remis, juste après
   avoir démarré SemioVis, confirme ou modifie chaque étiquette sans voir
   votre révision, et enregistre son propre projet.
5. Comparez les codages dans [Fiabilité](#reliability) : avec votre projet
   révisé ouvert, gardez *SemioVis, étiquettes automatiques* et *Cette
   session*, et cliquez sur **Ajouter le fichier de projet d’un codeur**
   pour ajouter le fichier du second codeur.

Mettez-vous d’accord au préalable sur l’édition et les autres réglages
d’analyse. Ils voyagent avec le projet, et la vue Fiabilité vous avertit
lorsque les réglages des codeurs diffèrent.

Demandez au second codeur de confirmer les étiquettes avec lesquelles il est
d’accord plutôt que de les laisser intactes. Par défaut, les statistiques de
fiabilité ne comptent que les étiquettes qu’un codeur a confirmées ou
modifiées : une étiquette non modifiée n’est pas un jugement.

> **Remarque.** Un second codeur peut aussi partir des images elles-mêmes,
> sans aucun projet, et les analyser dans sa propre session. La vue
> Fiabilité apparie les images d’après leur contenu, ou d’après le nom du
> fichier lorsque le contenu diffère.
