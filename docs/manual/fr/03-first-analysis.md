# Une première analyse, pas à pas {#first-analysis}

Ce chapitre conduit une image du chargement jusqu’au rapport final. Il s’en
tient à l’essentiel ; chaque étape renvoie au chapitre qui l’explique en
détail. Choisissez une image où figurent des personnes, par exemple une
publicité ou une photographie de presse : l’analyse aura davantage à
montrer.

## Charger l’image {#load-image}

1. Lancez SemioVis. Lorsque le moteur est prêt, la vue **Analyse** affiche
   **Lire une image**, avec une brève description des trois métafonctions
   (*metafunctions*).
2. Cliquez sur **Choisir des images** et sélectionnez un fichier, ou faites
   glisser le fichier sur la fenêtre. Les formats JPEG, PNG, WebP, TIFF et
   BMP sont acceptés.
3. L’image apparaît au centre, avec le panneau **Calques** à gauche et
   l’**Inspecteur** à droite. Son nom de fichier s’affiche dans l’en-tête.

![La vue Analyse avant le chargement d’une image, avec Choisir des images, Un dossier entier et Ouvrir un projet.](img/03-empty.png)

## Laisser les analyses s’exécuter {#analyses-run}

4. SemioVis lance simultanément les analyses représentationnelle,
   interactive et compositionnelle. Pendant qu’une analyse s’exécute, son
   onglet dans l’en-tête affiche une icône qui tourne, et l’Inspecteur
   affiche *Analyse de la métafonction représentationnelle…* (ou
   interactive, compositionnelle) avec un bouton **Annuler**. Chaque
   analyse prend quelques secondes ; la première après le démarrage peut
   durer plus longtemps, le temps que les modèles finissent de se charger.
5. Si vous le souhaitez, saisissez une phrase sur l’image dans **Contexte
   pour l’interprète**, dans le panneau Calques : d’où elle vient, qui l’a
   faite, pour qui. Le contexte est utilisé par les textes
   d’interprétation. Pour l’appliquer à un texte déjà rédigé, cliquez sur
   **Régénérer** dans la carte **Interprétation** de ce texte.

## Lire l’Inspecteur, onglet par onglet {#read-tabs}

Les six onglets de l’en-tête déterminent ce qu’affiche l’Inspecteur. Les
surcouches de l’image suivent : dans les onglets **Représentationnelle**,
**Interactive** et **Compositionnelle**, les surcouches de la métafonction
concernée restent vives et les autres sont estompées.

6. **Représentationnelle.** En haut figure la **Structure**, par exemple
   *Narratif · transactionnel* (*narrative · transactional*), avec une
   définition d’une ligne et sa page dans le livre. En dessous viennent les
   **Participants** (*participants*) trouvés, chacun avec sa confiance de
   détection et ses rôles (Acteur, But, Réacteur… ; *Actor*, *Goal*,
   *Reacter*), puis les **Vecteurs** (*vectors*) qui les relient. Pointez un
   participant ou un vecteur dans la liste pour le mettre en évidence sur
   l’image. Voir [Signification représentationnelle](#representational).
7. **Interactive.** **Contact** (*contact*) indique si les participants
   vous regardent (demande, *demand*) ou non (offre, *offer*), avec une
   étiquette **Regard** pour chaque visage. Viennent ensuite **Distance
   sociale (figure principale)**, **Angle vertical** et **Angle
   horizontal**, puis le profil de **Validité** (*validity* ; **Modalité**,
   *modality*, dans la 2e édition) avec son score et l’**Orientation de
   codage** (*coding orientation*). Voir [Signification
   interactive](#interactive).
8. **Compositionnelle.** **Composition** donne le type, par exemple
   *Centrée · centre–marge* (*centred · centre–margin*) ou *Oppositionnelle ·
   Donné–Nouveau* (*oppositional · Given–New*). En dessous figurent
   **Valeur informationnelle par zone**, le **Parcours de lecture** (ses
   points sont numérotés sur l’image) et l’**Encadrement** (*framing*).
   Voir [Signification compositionnelle](#compositional).
9. **Couleur**, **Matérialité** et **Texte** proviennent de l’analyse
   compositionnelle : la palette et les traits distinctifs de la couleur, la
   technologie de production suggérée et la surface, et le texte verbal lu
   dans l’image. Voir [Couleur](#colour), [Matérialité](#materiality) et
   [Texte et image](#text).

Chacun des trois premiers onglets se termine par une carte
**Interprétation**, le texte rédigé à partir des étiquettes, et par une
carte **Entre métafonctions** qui garde en vue l’étiquette principale de
chaque métafonction. Cliquez sur une ligne de cette carte pour passer à
l’onglet correspondant.

![L’onglet Représentationnelle de l’Inspecteur pour la photographie d’une poignée de main, avec la structure et le début de la liste des participants.](img/03-representational.png)

## Confirmer ou modifier une étiquette {#confirm-or-change}

10. Sous chaque étiquette se trouvent deux boutons. Cliquez sur
    **Confirmer** si vous êtes d’accord : le statut affiché à côté de
    l’étiquette passe de *Automatique* à *Confirmé par vous*.
11. Si vous n’êtes pas d’accord, cliquez sur **Modifier…** et choisissez une
    autre valeur dans la liste. Le statut devient *Modifié par vous*, la
    valeur automatique est affichée en dessous, et le texte d’interprétation
    de cette métafonction est réécrit pour correspondre à votre choix
    (*Réécrit après vos modifications.*). Le bouton à flèche circulaire
    placé à côté de **Modifier…** ramène l’étiquette à la valeur
    automatique.

Les étiquettes auxquelles vous ne touchez pas restent *Automatique*. Les
rapports et les exports enregistrent le statut de chaque étiquette. Voir
[Réviser et corriger les étiquettes](#review).

## Exporter un rapport {#export-report}

12. Cliquez sur **Exporter le rapport** en haut à droite. La vue
    **Rapport** s’ouvre et indique, sous **Contenu**, les analyses prêtes et
    le nombre d’étiquettes que vous avez modifiées ou confirmées.
13. Choisissez un **Format** : **PDF** pour lire et imprimer, **Word** pour
    modifier et citer, **HTML** pour une page autonome.
14. Cliquez sur **Enregistrer le rapport**. Une fois le fichier écrit, la
    vue indique *Enregistré dans votre dossier Téléchargements.* Le fichier
    porte le nom de l’image, par exemple `poster_semiovis.pdf`.

Voir [Rapports](#reports) pour le contenu d’un rapport.

## Conserver votre travail {#keep-work}

15. La session n’est pas enregistrée lorsque vous quittez l’application.
    Pour conserver l’image, ses résultats et votre révision, ouvrez la vue
    **Corpus** et cliquez sur **Enregistrer le projet**. Voir [Projets et
    seconds codeurs](#projects).
