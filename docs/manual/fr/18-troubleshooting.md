# Dépannage et questions {#troubleshooting}

La plupart des problèmes laissent une trace dans le fichier journal
`backend.log`. Son dossier est indiqué sur l’écran d’erreur lorsque SemioVis
ne parvient pas à démarrer, et figure dans
[Où SemioVis conserve ses fichiers](#data-locations) : sur macOS
`~/Library/Logs/com.semiovis.desktop`, sur Windows
`%LOCALAPPDATA%\com.semiovis.desktop\logs`. Joignez-le lorsque vous signalez
un problème.

## Installation et démarrage {#trouble-start}

### macOS indique que SemioVis « est endommagé » ou « ne peut pas être ouvert » {#macos-says-semiovis-is-damaged-or-cannot-be-opened}

L’application n’est pas signée, et macOS bloque les applications non signées
qui proviennent d’Internet. Supprimez l’attribut de quarantaine :
double-cliquez sur **Install SemioVis.command** dans l’image disque, ou
ouvrez le Terminal et exécutez `xattr -cr /Applications/SemioVis.app`.
Faites-le après chaque mise à jour. Voir [macOS](#install-macos).

### Le script Install SemioVis.command indique que l’application est introuvable {#the-install-semioviscommand-script-says-the-app-was-not-found}

Le script cherche `/Applications/SemioVis.app`. Faites d’abord glisser
SemioVis de l’image disque vers le dossier Applications, puis relancez le
script. Si vous conservez l’application ailleurs, exécutez `xattr -cr` sur
ce chemin dans le Terminal.

### Windows affiche « Windows a protégé votre ordinateur » {#windows-shows-windows-protected-your-pc}

Il s’agit de l’avertissement de SmartScreen concernant un programme
d’installation d’un éditeur inconnu. Cliquez sur **Informations
complémentaires**, puis sur **Exécuter quand même**.

### SemioVis reste longtemps sur « Démarrage de SemioVis » {#semiovis-stays-on-starting-semiovis-for-a-long-time}

Le premier lancement après une installation ou une mise à jour est plus
lent que les suivants. Au bout de 20 secondes, le message devient *Le
premier lancement est plus long, le temps que le moteur s’initialise…*.
Patientez : les lancements suivants prennent quelques secondes.

### SemioVis affiche « SemioVis n’a pas pu démarrer » {#semiovis-shows-semiovis-could-not-start}

Le moteur d’analyse n’a pas répondu dans les 90 secondes, ou n’a pas pu être
lancé. L’écran indique la raison et le dossier des journaux. Quittez
SemioVis et rouvrez-le. En cas de nouvel échec, consultez la fin de
`backend.log` dans le dossier des journaux. Sur macOS, vérifiez que vous avez
supprimé l’attribut de quarantaine (voir ci-dessus) : le moteur est un
programme distinct à l’intérieur de l’application et il est bloqué de la
même façon.

## Ajout d’images {#trouble-images}

### Une image est refusée {#an-image-is-refused}

Le message à côté du bandeau d’images en donne la raison :

- *ce n’est pas une image*, *Le fichier n’est pas une image lisible* ou
  *Format d’image non pris en charge* : SemioVis lit les formats JPEG, PNG,
  WebP, TIFF et BMP. Les formats tels que HEIC (photos d’iPhone), GIF, SVG ou
  PDF doivent d’abord être convertis, par exemple en JPEG.
- *Fichier trop volumineux (50 Mo maximum)* ou *Image trop grande
  (100 mégapixels maximum)* : réduisez l’image avant de l’ajouter. De toute
  façon, l’analyse utilise au plus 1600 pixels sur le grand côté.

### J’ai ajouté un dossier et certains fichiers manquent {#i-added-a-folder-and-some-files-are-missing}

Seuls les fichiers d’images d’un dossier sont ajoutés, sous-dossiers
compris ; le message indique combien d’autres fichiers ont été ignorés. Les
fichiers d’images dans un format que SemioVis ne sait pas lire, comme HEIC,
sont refusés un par un avec une raison (voir ci-dessus).

## Analyses {#trouble-analyses}

### La première analyse après le démarrage est longue {#the-first-analysis-after-starting-takes-a-long-time}

La fenêtre s’ouvre avant que les modèles de vision aient fini de se charger.
Les analyses lancées pendant ce temps attendent les modèles, puis
s’exécutent d’elles-mêmes ; l’Inspecteur affiche entre-temps *Analyse de la
métafonction …*. Les analyses suivantes prennent quelques secondes
chacune.

### Une analyse a échoué {#an-analysis-failed}

L’Inspecteur affiche **L’analyse a échoué** avec la raison, et un point
rouge apparaît sur l’onglet et sur la vignette. Cliquez sur **Réessayer**.
Deux raisons fréquentes :

- *L’analyse a pris trop de temps et a été interrompue.* : une requête est
  interrompue au bout de deux minutes. Cela peut arriver sur un ordinateur
  lent pendant l’analyse de nombreuses images ; réessayez lorsque la file
  d’attente est plus courte.
- *Le moteur d’analyse ne répond pas.* : le moteur s’est arrêté. Si possible,
  enregistrez votre travail avec **Enregistrer le projet**, puis redémarrez
  SemioVis.

### Les résultats affichent « Les réglages ont changé depuis cette analyse » {#results-show-settings-changed-since-this-analysis}

Vous avez modifié un réglage dont dépend le résultat (édition, sens de
lecture, orientation de codage, grille ou méthode de saillance), ou ouvert un
projet qui les a modifiés. L’ancien résultat reste affiché jusqu’à ce qu’il
soit recalculé. Cliquez sur **Mettre à jour** dans l’Inspecteur, ou ouvrez
l’image depuis le bandeau d’images ou le tableau du Corpus : les résultats
périmés d’une image sont mis à jour à son ouverture. Vos confirmations et
modifications sont conservées. Voir [Réglages
d’analyse](#settings-analysis).

### Un participant, un visage ou un vecteur a été manqué {#a-participant-a-face-or-a-vector-was-missed}

La détection est automatique et peut manquer des participants
(*participants*) petits, partiellement cachés ou inhabituels. Dans l’onglet
Représentationnelle, dessinez le participant ou le vecteur (*vector*)
manquant avec l’éditeur ; la structure est recalculée à partir de votre
dessin. Un visage manqué ne peut pas être dessiné : fixez le **Contact**
(*contact*) par l’intermédiaire des visages trouvés, et consignez la
différence dans vos notes. Voir [L’éditeur](#editor).

### L’étiquette de regard est fausse alors que la personne me regarde clairement {#the-gaze-label-is-wrong-although-the-person-clearly-looks-at-me}

Le regard est estimé à partir de l’orientation de la tête, non des yeux. Une
tête tournée de côté avec les yeux dirigés vers l’objectif est lue comme une
*offre* (*offer*). Modifiez le **Regard** de ce visage. Voir
[La signification interactive](#interactive).

### La photographie d’un tableau est étiquetée « enregistrement » {#a-photograph-of-a-painting-is-labelled-recording}

En tant que fichier, un tableau reproduit est une photographie ou un scan.
Réglez la **Technologie de production** (*production technology*) sur *À la
main* (*hand*). Voir [Matérialité](#materiality).

### L’onglet Matérialité ou Texte me demande de relancer l’analyse {#the-materiality-or-text-tab-asks-me-to-run-the-analysis-again}

Le résultat a été calculé par une version plus ancienne de SemioVis, ou
provient d’un fichier de projet plus ancien, qui ne mesurait pas la
matérialité ni le texte verbal. Relancez l’analyse compositionnelle :
**Régénérer** dans la carte Interprétation de l’onglet Compositionnelle le
fait, tant que vous n’avez modifié aucune étiquette compositionnelle (sinon,
il ne fait que réécrire le texte).

### J’ai choisi la saillance apprise mais rien n’a changé {#i-chose-learned-saliency-but-nothing-changed}

Le modèle de saillance apprise (UNISAL) est facultatif. Lorsqu’il ne fait
pas partie de votre installation, SemioVis utilise à sa place le résidu
spectral, et l’onglet **Compositionnelle** le signale sous **Valeur
informationnelle par zone**. **Modèles** affiche *Saillance apprise
(facultative)* avec un point gris lorsqu’elle n’est pas chargée.

## Texte verbal {#trouble-text}

### L’onglet Texte indique qu’aucun texte n’a été trouvé, alors qu’il y en a {#the-text-tab-says-no-text-was-found-but-there-is-text}

Le lecteur de texte traite le mieux l’écriture latine imprimée. L’écriture
manuscrite, le lettrage courbe, stylisé ou décoratif et les très petits
caractères sont souvent manqués ou mal lus, et quelques caractères isolés ne
comptent pas comme du texte. Les quatre étiquettes de placement ont besoin
de texte pour fonctionner : elles ne sont donc pas proposées pour cette
image ; vous pouvez toujours noter le texte dans **Contexte pour
l’interprète**. Voir [Texte et image](#text).

### Le texte lu contient des erreurs {#the-text-that-was-read-contains-errors}

Le texte n’est affiché qu’à titre indicatif ; il ne peut pas être modifié.
Les lignes lues avec une faible confiance sont grisées. Vérifiez et
corrigez les étiquettes (**Idéal–Réel**, **Donné–Nouveau**, **Encadrement
entre texte et image**, **Élément le plus saillant**), et non le texte.

### L’onglet Texte indique que le lecteur de texte n’est pas installé {#the-text-tab-says-the-text-reader-is-not-installed}

Le modèle OCR est fourni avec l’application. S’il manque, l’installation
est incomplète : réinstallez SemioVis. **Modèles** indique si *Texte verbal
(OCR)* est chargé.

### Il n’y a pas de bouton Suggérer pour la relation image–texte {#there-is-no-suggest-button-for-the-imagetext-relation}

**Suggérer** nécessite un modèle de langage : le modèle local en
fonctionnement, ou une clé cloud dans **Réglages**, et un moteur autre que
**Règles uniquement**. Sans cela, la carte indique *Pour obtenir une
suggestion, installez le modèle local (Modèles) ou ajoutez une clé cloud
(Réglages).* Vous pouvez toujours coder la relation à la main.

## Texte d’interprétation {#trouble-interpretation}

### L’interprétation ressemble à une liste d’étiquettes {#the-interpretation-reads-like-a-list-of-labels}

Elle a été rédigée à partir des règles. Cela se produit lorsqu’aucun modèle
de langage n’est disponible, ou lorsque le moteur choisi n’a pas répondu :
SemioVis se replie alors sur les règles pour qu’il y ait toujours un texte.
Vérifiez :

- le bouton d’état de l’en-tête : **Aucun modèle local** signifie que le
  modèle local n’est pas installé ou ne tourne pas. Téléchargez-le dans
  **Modèles** ;
- le **Moteur** dans **Réglages**, et que la clé d’un moteur cloud est
  saisie et valide ;
- votre connexion Internet, pour un moteur cloud.

Cliquez ensuite sur **Régénérer**. Un appel échoué à un fournisseur cloud
est consigné dans `backend.log`.

### La mention indique que le moteur choisi n’a pas répondu {#the-note-says-the-chosen-engine-did-not-answer}

Le texte a été rédigé à partir des règles, car le modèle de langage que vous
avez choisi n’a pas répondu. Vérifiez les points ci-dessus, puis cliquez sur
**Régénérer**.

### Le texte n’a pas été réécrit après la modification d’une étiquette {#the-text-was-not-rewritten-after-i-changed-a-label}

Les modifications de la **Technologie de production**, de la **Surface** et
de la relation image–texte ne réécrivent jamais le texte : elles n’en font
pas partie. Pour les autres étiquettes, si la carte indique *Impossible de
réécrire le texte après vos modifications.*, cliquez sur **Régénérer**. Voir
[L’interprétation suit vos modifications](#rewrite).

### Le téléchargement du modèle local s’est arrêté ou a échoué {#the-local-model-download-stopped-or-failed}

Le téléchargement nécessite une connexion Internet et 2 à 4 Go d’espace
disque libre. L’erreur s’affiche dans **Modèles** ; cliquez à nouveau sur
**Télécharger**. **Annuler** interrompt un téléchargement en cours. Voir
[Modèles](#models).

## Sessions et fichiers {#trouble-files}

### J’ai quitté SemioVis et mes images ont disparu {#i-quit-semiovis-and-my-images-are-gone}

La session n’est pas conservée lorsque vous quittez l’application. Seuls les
fichiers de projet conservent les images, les résultats et la révision :
enregistrez-en un avec **Enregistrer le projet** dans la vue Corpus avant de
fermer. Voir [Projets et seconds codeurs](#projects).

### L’ouverture d’un projet n’a pas rétabli ma révision d’une image {#opening-a-project-did-not-bring-back-my-review-of-an-image}

Une image déjà présente dans la session n’est pas ajoutée à nouveau : la
version de la session est donc conservée, avec sa révision actuelle. Le
message sous **Ouvrir un projet** énumère ces images. Pour obtenir la
version du projet, retirez l’image du bandeau d’images et rouvrez le projet.

### Mes réglages ont changé après l’ouverture d’un projet {#my-settings-changed-after-opening-a-project}

Un projet apporte ses réglages d’analyse, afin que ses résultats restent à
jour. Le message sous **Ouvrir un projet** énumère les réglages qui en ont
été repris. Rétablissez-les dans **Réglages** si nécessaire.

### Où sont mes rapports et mes exports ? {#where-are-my-reports-and-exports}

Dans votre dossier Téléchargements. Les rapports portent le nom de l’image
(`<image>_semiovis.pdf`, `.docx` ou `.html`), les exports celui de leur
contenu et la date (`semiovis_corpus_<date>.csv`). Voir [Exports](#exports)
et [Rapports](#reports).

### SemioVis envoie-t-il mes images quelque part ? {#does-semiovis-send-my-images-anywhere}

Non, sauf si vous utilisez un moteur cloud. Toute l’analyse d’image se fait
sur votre ordinateur. Avec un moteur cloud, l’image, ses caractéristiques
mesurées et votre contexte sont envoyés à ce fournisseur pour rédiger le
texte d’interprétation ou suggérer la relation image–texte. Voir
[Confidentialité](#privacy).
