# Réglages {#settings}

Ouvrez la boîte de dialogue des réglages avec l’icône **Réglages** en bas de
la barre latérale, ou avec **Modifier…** sous **Réglages d’analyse** dans le
panneau Calques. La boîte de dialogue comporte deux groupes, **Analyse** et
**Interprétation** ; le premier contient aussi la **Langue** de
l’interface. Les modifications prennent effet lorsque vous cliquez
sur **Enregistrer** ; **Annuler** ou la croix ferme la boîte de dialogue sans
enregistrer.

![La boîte de dialogue Réglages avec les groupes Analyse et Interprétation.](img/17-settings.png)

Les réglages sont conservés sur votre ordinateur d’une session à l’autre.
Les clés API sont conservées à part, dans le magasin d’identifiants du
système (voir [Clés API](#api-keys)).

## Analyse {#settings-analysis}

Ces cinq réglages modifient les résultats. Chaque résultat garde en mémoire
les réglages avec lesquels il a été calculé. Lorsque vous enregistrez une
modification :

- l’image affichée est analysée à nouveau ;
- les autres images sont mises à jour lorsque vous les ouvrez.

Vos confirmations et modifications sont conservées et appliquées aux
nouveaux résultats. La boîte de dialogue le rappelle elle-même : *Ces
réglages mettent à jour l’image ouverte ; les autres images sont mises à
jour à leur ouverture.*

| Réglage | Concerne |
|---|---|
| **Édition de Reading Images** | toutes les analyses (termes, numéros de page, texte d’interprétation) |
| **Sens de lecture** | compositionnelle (et couleur, matérialité, texte) |
| **Orientation de codage** | interactive |
| **Grille** | compositionnelle (et couleur, matérialité, texte) |
| **Saillance** | compositionnelle (et couleur, matérialité, texte) |

Les fichiers de projet enregistrent ces cinq réglages, et ouvrir un projet
les adopte (voir [Ouvrir un projet](#open-project)).

### Langue {#language}

**Langue**, en haut du groupe, choisit la langue de l’interface, des textes
d’interprétation et des rapports : English, Italiano, Français ou Español.
Au premier lancement, SemioVis suit la langue du système. Ce n’est pas l’un
des cinq réglages ci-dessus : il ne change aucune étiquette, si bien que les
résultats ne sont pas recalculés. Les textes d’interprétation rédigés dans
une autre langue sont réécrits dans la nouvelle quand vous ouvrez leur
image. Les termes du livre apparaissent traduits, avec l’original anglais
dans le glossaire et les infobulles ; les exports CSV et JSON et les
fichiers de projet conservent les codes anglais, ce qui permet de comparer
les fichiers d’analystes travaillant dans des langues différentes.

### Édition {#edition}

**Édition de Reading Images** choisit l’édition que suit SemioVis :

- **3e édition (2021) : validité, oppositionnelle** (par défaut) ;
- **2e édition (2006) : modalité, polarisée**.

L’édition modifie :

- les termes de l’interface, des textes d’interprétation et des rapports :
  *validité* (*validity*) pour modalité (*modality*), *oppositionnelle*
  (*oppositional*) pour polarisée (*polarized*), *de parole* (*speech*) pour
  le processus verbal (*verbal*) ;
- les numéros de page indiqués à côté des étiquettes et dans les rapports ;
- une règle : la 3e édition ne compte plus *circulaire* (*circular*) comme
  un type de composition, mais seulement comme une forme du parcours de
  lecture (3e éd., p. 215). Le trait de couleur *luminosité* (*luminosity*)
  n’est traité que dans la 3e édition.

Les codes des exports CSV et JSON ne changent pas avec l’édition (voir
[Comment les valeurs sont écrites](#csv-values)). Pour le détail des
différences, voir [Les deux éditions du livre](#editions) et les chapitres
consacrés à chaque métafonction.

### Sens de lecture {#reading-direction}

**Sens de lecture** vaut **Gauche → droite** (par défaut) ou **De droite à
gauche (arabe, hébreu)**. Le livre lit la gauche d’une composition polarisée
horizontalement comme le Donné (*Given*) et la droite comme le Nouveau
(*New*) (2e éd., p. 181 ; 3e éd., pp. 185–190), une lecture liée à
l’écriture de gauche à droite. Avec **Droite → gauche**, les deux côtés sont
inversés. Utilisez-le pour les images destinées aux lecteurs d’écritures de
droite à gauche.

### Orientation de codage {#coding-orientation}

**Orientation de codage** (*coding orientation*) fixe le critère selon lequel
on juge la validité (modalité) (2e éd., pp. 165–166 ; 3e éd., pp. 159–165) :

- **Naturaliste** (*naturalistic*, par défaut) : le degré de correspondance
  entre l’image et ce que l’on verrait à l’œil nu, comme dans la
  photographie de presse ;
- **Sensoriel** (*sensory*) : le principe de plaisir de l’imagerie
  publicitaire, culinaire et de mode, où une couleur intensifiée accroît la
  validité ;
- **Technologique** (*technological*) : l’utilité pratique d’un schéma ou
  d’un plan ;
- **Abstrait** (*abstract*) : l’orientation scientifique ou artistique, où
  la réduction à l’essentiel accroît la validité.

Le même réglage est proposé sous le nom **Orientation de codage** sous le
profil de validité de l’onglet Interactive, où il prend effet immédiatement,
sans passer par la boîte de dialogue. Voir
[La signification interactive](#interactive).

### Grille {#grid}

**Grille** divise l’image en **3 × 3** (par défaut) ou **2 × 2** zones. Les
zones servent au panneau **Valeur informationnelle par zone**, au calque
**Grille sémiotique**, à la température de couleur par zone et au CSV des
zones. Le type de composition lui-même est déterminé sur les tiers de la
carte de saillance, quelle que soit la grille choisie. Voir
[La signification compositionnelle](#compositional).

### Saillance {#saliency}

**Saillance** choisit la manière dont la carte de saillance est calculée. La
carte détermine la saillance (*salience*), la valeur informationnelle par
zone et le parcours de lecture.

- **Résidu spectral** (par défaut) : une mesure rapide de ce qui se détache
  du reste de l’image.
- **Itti–Koch** : le modèle classique qui combine les contrastes d’intensité,
  de couleur et d’orientation.
- **Apprise (UNISAL, oculométrie ; modèle facultatif)** : un réseau de
  neurones entraîné sur des données d’oculométrie. C’est un modèle
  facultatif : lorsqu’il n’est pas inclus dans votre installation, SemioVis
  utilise à sa place le résidu spectral et l’onglet **Compositionnelle** le
  signale. **Modèles** indique si *Saillance apprise (facultative)* est
  chargée.

## Interprétation {#settings-interpretation}

### Moteur {#engine}

**Moteur** choisit qui rédige les textes d’interprétation :

| Option | Comportement |
|---|---|
| **Le meilleur disponible (modèle local, puis cloud, puis règles)** | par défaut : le modèle local s’il tourne, sinon le premier fournisseur cloud doté d’une clé, sinon les règles |
| **Modèle local uniquement** | le modèle local ; les règles s’il ne tourne pas |
| **Règles uniquement (rapide, sans modèle)** | texte à base de règles, rédigé sur cet ordinateur |
| **Anthropic Claude (cloud, clé requise)** | Claude, avec votre clé Anthropic |
| **Google Gemini (cloud, clé requise)** | Gemini, avec votre clé Google |
| **OpenAI (cloud, clé requise)** | OpenAI, avec votre clé OpenAI |
| **Mistral (cloud, clé requise)** | Mistral, avec votre clé Mistral |

Quel que soit le choix, si le moteur choisi ne répond pas, le texte est
rédigé à partir des règles : il y a donc toujours un texte. Les mêmes
moteurs servent au bouton **Suggérer** de la relation image–texte (voir
[Texte et image](#text)) ; **Règles uniquement** désactive les suggestions.
Voir [Texte d’interprétation](#interpretation).

Le bouton d’état de l’en-tête affiche **Texte à base de règles** lorsque le
moteur est réglé sur les règles uniquement.

### Clés API {#api-keys}

Quatre champs accueillent vos propres clés pour **Anthropic**, **Google
Gemini**, **OpenAI** et **Mistral**. Chacun comporte un lien **obtenir une
clé** vers la page des clés du fournisseur. Tous sont facultatifs.

- Les moteurs cloud envoient au fournisseur l’image, les caractéristiques
  mesurées et votre contexte. La boîte de dialogue le précise : *Les moteurs
  cloud envoient au fournisseur les caractéristiques extraites et l’image.*
- Les clés restent sur cet ordinateur, dans le magasin d’identifiants du
  système (Trousseau sur macOS, Gestionnaire d’identification sur Windows),
  et ne sont envoyées qu’au moteur d’analyse qui tourne sur votre
  ordinateur. Elles ne sont jamais écrites dans les fichiers de projet ni
  dans les exports.
- Pour supprimer une clé, videz son champ et cliquez sur **Enregistrer**.

Si les clés ne peuvent pas être enregistrées, la boîte de dialogue affiche
*Les clés API n’ont pas pu être enregistrées dans le trousseau du système.*
et reste ouverte. Si le moteur d’analyse ne reçoit pas les nouveaux
réglages, elle affiche *Enregistré ici, mais le moteur d’analyse n’a pas reçu
la modification. Elle sera renvoyée au prochain démarrage.*
