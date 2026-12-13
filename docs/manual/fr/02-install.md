# Installer SemioVis {#install}

SemioVis fonctionne sous :

- **macOS 14 (Sonoma) ou ultérieur sur Apple Silicon** (M1 et suivants) ;
- **Windows x64**.

Téléchargez le programme d’installation correspondant à votre système
depuis la page Releases du dépôt GitHub du projet. Les noms de fichier
indiquent le numéro de version :

| Système | Fichier |
|---|---|
| macOS, Apple Silicon | `SemioVis_<version>_aarch64.dmg` |
| Windows x64 | `SemioVis_<version>_x64-setup.exe` |

Les modèles de vision sont inclus dans le programme d’installation. Rien
d’autre n’est à installer, et l’analyse des images ne demande ni compte ni
connexion Internet.

## macOS {#install-macos}

SemioVis n’est pas signé avec un certificat de développeur Apple : macOS le
bloque donc au premier lancement, sauf si vous retirez l’attribut de
quarantaine que le navigateur a posé sur le fichier téléchargé.

1. Ouvrez le fichier `SemioVis_<version>_aarch64.dmg`.
2. Faites glisser **SemioVis** sur le dossier **Applications** dans la
   fenêtre qui s’ouvre.
3. Dans la même fenêtre, double-cliquez sur **Install SemioVis.command**.
   Une fenêtre du Terminal s’ouvre, retire l’attribut de quarantaine de
   `/Applications/SemioVis.app` et affiche *Done*. Appuyez sur une touche
   pour la fermer.
4. Ouvrez SemioVis depuis le dossier Applications ou le Launchpad.

Si le script indique que `SemioVis.app` est introuvable dans
`/Applications`, l’étape 2 n’est pas terminée : faites glisser l’application
dans Applications et relancez le script.

> **Remarque.** Vous pouvez effectuer l’étape 3 à la main. Ouvrez le
> Terminal et exécutez `xattr -cr /Applications/SemioVis.app`. C’est
> exactement ce que fait le script. Répétez l’opération après chaque
> installation d’une nouvelle version.

## Windows {#install-windows}

1. Exécutez `SemioVis_<version>_x64-setup.exe`.
2. Windows SmartScreen peut signaler que l’éditeur est inconnu, car le
   programme d’installation n’est pas signé. Cliquez sur **Informations
   complémentaires**, puis sur **Exécuter quand même**.
3. Suivez les étapes du programme d’installation. SemioVis apparaît dans le
   menu Démarrer.

## Premier démarrage {#first-start}

Au démarrage, SemioVis lance son moteur d’analyse en arrière-plan et
affiche **Démarrage de SemioVis** avec le message *Chargement du moteur
d’analyse…*. Cela prend en général quelques secondes. Au premier lancement
après l’installation, cela peut durer plus longtemps ; au bout de
20 secondes, le message devient *Le premier lancement est plus long, le
temps que le moteur s’initialise…*.

La fenêtre principale s’ouvre dès que le moteur répond. Les modèles de
vision peuvent encore être en cours de chargement à ce moment-là : si vous
ajoutez une image tout de suite, ses analyses attendent que les modèles
soient prêts, puis se lancent d’elles-mêmes.

Si le moteur ne démarre pas dans les 90 secondes, l’écran affiche
**SemioVis n’a pas pu démarrer**, la raison, et le **Dossier des journaux**
où le fichier `backend.log` consigne ce qui s’est passé. Voir
[Dépannage](#troubleshooting).

Les textes d’interprétation sont rédigés à partir de règles tant que vous
n’en décidez pas autrement. Pour les faire rédiger par un modèle de
langage, téléchargez le modèle local dans **Modèles** (voir
[Modèles](#models)) ou ajoutez une clé cloud dans **Réglages** (voir
[Texte d’interprétation](#interpretation)). Les deux sont facultatifs.

## Où SemioVis conserve ses fichiers {#data-locations}

SemioVis conserve ses fichiers de travail dans le dossier de données de
l’application, nommé d’après son identifiant `com.semiovis.desktop` :

| | macOS | Windows |
|---|---|---|
| Données (copies des images importées, rapports générés, modèle de langage local dans `llm`) | `~/Library/Application Support/com.semiovis.desktop` | `%LOCALAPPDATA%\com.semiovis.desktop` |
| Journal (`backend.log`) | `~/Library/Logs/com.semiovis.desktop` | `%LOCALAPPDATA%\com.semiovis.desktop\logs` |

- Les copies de vos images dans `uploads` et les rapports dans `reports`
  sont des fichiers de travail : au démarrage, SemioVis supprime ceux qui
  ont plus de 24 heures. Les fichiers que vous conservez sont ceux que vous
  exportez (rapports, tableaux, fichiers de projet), enregistrés dans votre
  dossier Téléchargements.
- Le modèle de langage local, si vous le téléchargez, occupe environ 1,9 Go
  (variante 2B) ou 3,4 Go (variante 4B) dans le dossier `llm` et y reste
  jusqu’à ce que vous le supprimiez.
- Les clés API ne sont pas stockées dans ces dossiers mais dans le magasin
  d’identifiants du système (Trousseau sur macOS, Gestionnaire
  d’identification sur Windows), sous le nom *SemioVis*.

> **Remarque.** La session elle-même (les images ajoutées, leurs résultats
> et votre révision) est conservée en mémoire et n’est pas gardée à la
> fermeture. Pour conserver votre travail, utilisez **Enregistrer le
> projet** avant de quitter l’application. Voir [Projets](#projects).

## Mise à jour {#updating}

Installez la nouvelle version par-dessus l’ancienne, de la même manière.
Sur macOS, remplacez l’application dans Applications et exécutez à nouveau
**Install SemioVis.command**. Vos réglages, vos clés et le modèle local
téléchargé sont conservés.

## Désinstallation {#uninstall}

**macOS**

1. Quittez SemioVis et faites glisser `SemioVis.app` depuis Applications
   vers la Corbeille.
2. Pour supprimer aussi ses données, supprimez les dossiers
   `~/Library/Application Support/com.semiovis.desktop` et
   `~/Library/Logs/com.semiovis.desktop`. Le premier contient le modèle de
   langage local si vous l’avez téléchargé.
3. Pour supprimer les clés API enregistrées, ouvrez **Trousseau d’accès**
   et supprimez les entrées nommées *SemioVis*, ou effacez les clés dans
   **Réglages** avant de désinstaller.

**Windows**

1. Ouvrez **Paramètres → Applications → Applications installées**,
   trouvez SemioVis et choisissez **Désinstaller**.
2. Pour supprimer aussi ses données, supprimez le dossier
   `%LOCALAPPDATA%\com.semiovis.desktop`.
3. Pour supprimer les clés API enregistrées, ouvrez **Gestionnaire
   d’identification → Informations d’identification Windows** et supprimez
   les entrées de SemioVis, ou effacez les clés dans **Réglages** avant de
   désinstaller.

Les fichiers de projet et les exports enregistrés ailleurs ne sont pas
concernés.
