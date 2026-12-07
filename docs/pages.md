# Pages, comportements et interactions

Routes : `/` (Accueil), `/projets`, `/projets/:slug` (apicil, electra, storm-chasing), `/a-propos`, `/contact`. Les textes viennent de `docs/content.json`.

## Éléments communs

**Barre de progression de lecture.** Bande de 3 px, couleur accent, fixée tout en haut, largeur = progression du défilement de la page. Au-dessus de la navigation.

**Navigation (bureau).** Pastille Liquid Glass, `position: sticky; top: 20px`, sur toute la largeur de la page (marges latérales 24 px), rayon 999 px, rembourrage `8px 8px 8px 28px`. De gauche à droite : logo texte « G. Bousignac » (Space Grotesk 24 px, lien vers `/`), liens Accueil / Projets / À propos / Contact (la page active a un fond `rgba(255,255,255,.10)`, les autres passent à `rgba(255,255,255,.08)` au survol), bouton « Télécharger le CV » (fond accent). Sur la page détail d'un projet, l'onglet actif est « Projets ».

**Pastille glissante.** Le fond de l’onglet actif est une pastille unique qui glisse vers le nouvel onglet au changement de page (0,35 s, `transform` et `width`), sur la navigation de bureau comme sur la navigation basse mobile. Pas de glissement au premier affichage ; aucune transition avec `prefers-reduced-motion`.

**Zoom des images au survol.** Le portrait et les schémas de projet grossissent légèrement (×1,05, 0,5 s) dans leur cadre fixe au survol ; sur les cartes et visuels cliquables, aussi au survol du lien et au focus clavier. Uniquement sur appareils à pointeur ; désactivé avec `prefers-reduced-motion`.

**Pied de page.** Filet, puis « © 2026 Guillaume Bousignac » à gauche et « Lyon · Epitech » à droite, 14 px, texte secondaire.

**Bloc de contact de fin de page** (accueil, projets, détail, à propos) : filet, grand titre à gauche, bouton « Me contacter » à droite (vers `/contact`).

**Halo d'ambiance.** Un grand cercle radial bleu pétrole très discret, positionné en absolu derrière le haut de page (position différente par page), `pointer-events: none`.

**Visuels provisoires.** Chaque schéma de projet porte une étiquette « Visuel provisoire » (11 px, majuscules, en haut à gauche). À retirer dès que de vraies captures existent. Les schémas SVG sont à reprendre tels quels depuis la maquette (APICIL : portail Gaïa relié à quatre assistants ; Electra : producteurs, câbles, stockage, machines ; Storm Chasing : nuage d'orage, arcs concentriques, éclair).

## Accueil `/`

1. **Hero** (deux colonnes, la seconde passe dessous sur écran étroit).
   - Gauche : étiquette « Bachelor Intelligence Artificielle · Epitech Lyon », nom sur deux lignes (92 px), « Développeur IA » en accent, paragraphe de présentation, trois actions : « Voir mes projets » (principal), « Télécharger le CV » (secondaire), « Me contacter → » (lien).
   - Droite : portrait au format 4/5, rayon 14 px, bordure `#2B3037`, filtre `grayscale(.25) contrast(1.05) brightness(.78)`, `object-position: 50% 18%`. Légende en verre en bas : « Lyon, France » à gauche, « Epitech Lyon » à droite.
   - Entrée : fondu + glissement de 10 px (0,8 s), portrait décalé de 0,12 s. Seule animation d'entrée du site.
2. **Repères** : quatre colonnes séparées par des filets (Formation, Expérience, Spécialité, Outils), un filet en haut et en bas.
3. **Réalisations choisies** : titre h2 + lien « Tous les projets → ». Composition éditoriale : grande carte APICIL à gauche (schéma, étiquette « 01 · Stage — DSI, APICIL », titre, résumé, balises) ; à droite deux cartes empilées (Electra, Storm Chasing) qui se partagent la hauteur. Au survol d'une carte : bordure `#44505A` et remontée de 2 px. Les cartes sont des liens entiers.
4. **Ce sur quoi je travaille** : quatre lignes numérotées (01 à 04) séparées par des filets ; numéro en accent, titre 36 px, description. Fond de ligne `#181C21` au survol.
5. **Bloc de contact de fin** : « Un projet, une idée, une collaboration ? » + bouton.

## Projets `/projets`

1. En-tête : étiquette « Projets », h1 « Des agents en entreprise, un mod, un moteur de jeu. », phrase d'introduction.
2. **Filtres** : trois boutons pastille « Tous », « Stage », « Projets personnels » (groupe étiqueté pour les lecteurs d'écran). Actif : fond accent, texte `#0F1418`, 600. Inactif : bordure `#3A414A`, texte secondaire ; survol : bordure accent. « Stage » n'affiche qu'APICIL ; « Projets personnels » affiche Electra, Storm Chasing et Arzmania ; « Tous » affiche tout. Un fondu court entre les états est bienvenu (pas de saut sec).
3. **APICIL** : visuel pleine largeur (1152 × 420), puis deux colonnes (titre 46 px / contexte, objectif, balises, lien « Présentation détaillée → »).
4. **Electra** : filet, visuel à gauche (7/12), texte à droite (5/12) : étiquette « 02 · Projet personnel · en cours », titre, deux paragraphes, balises Java et NeoForge 1.21.1, lien.
5. **Storm Chasing** : même gabarit inversé (texte à gauche, visuel à droite), étiquette « 03 · Projet personnel · concept ». Sur écran étroit, le visuel passe au-dessus du texte (`flex-wrap: wrap-reverse` dans la maquette).
6. **Autre réalisation** : Arzmania, sans visuel, une ligne éditoriale.
7. Bloc de contact de fin : « Un projet vous intéresse ? Discutons-en. »

## Détail d'un projet `/projets/:slug`

Gabarit unique alimenté par `projects[]` ; APICIL est le seul rempli en détail.

1. Lien « ← Tous les projets », étiquette (contexte), h1 79 px, phrase d'introduction.
2. Visuel pleine largeur (1152 × 460) + légende « Schéma de principe. Les captures de l'interface seront ajoutées avec l'accord d'APICIL. »
3. Deux colonnes : à gauche « Contexte et objectif », « Réalisations » (quatre lignes numérotées), « Recherches » ; à droite une **fiche en verre** collante (`position: sticky; top: 112px`) : rôle, structure, période, intégration, technologies (balises à bordure translucide).
4. Facultatif, rubrique « Sous le capot » (dans la colonne de gauche, après « Réalisations ») : phrase d'introduction puis **blocs de code en verre** façon documentation (`code[]` dans `content.json`). Chaque bloc : en-tête (titre Space Grotesk 16 px à gauche, nom de fichier ou nature de l'extrait en police mono 12 px à droite), code coloré (mono 13,5 px, défilement horizontal accessible au clavier), légende explicative. Langages : `java`, `json`, `toml`, `yaml`. Servent à montrer des détails techniques simplifiés (extraits réels ou simplifiés, signalés comme tels) ou une fiche de projet. Lueur d'ambiance accent derrière la liste pour donner du relief au flou.
   La fiche en verre peut aussi porter une rubrique « Liens » (`links[]`), liens externes ouverts dans un nouvel onglet.
5. Citation de conclusion « Ce que j'en retiens » (Space Grotesk 42 px).
6. Pied de fiche : « ← Retour aux projets » et bouton « Me contacter ».

Electra (rempli d'après son dépôt GitHub et sa page CurseForge, avec « Sous le capot ») et Storm Chasing : même gabarit, **uniquement avec les faits de `content.json`**. Pas de section vide : si une rubrique n'a pas de contenu, ne pas l'afficher, et laisser un repère « À compléter » visible en développement seulement.

## À propos `/a-propos`

1. En-tête : étiquette « À propos », h1 « Étudiant en IA, développeur de solutions concrètes. ».
2. Portrait (4/5, même traitement qu'à l'accueil, sans légende) + trois paragraphes (le premier en 24 px) + boutons « Télécharger le CV » et « Voir les projets ».
3. **Parcours : frise chronologique interactive** (voir ci-dessous).
4. **Ma manière de travailler** : trois colonnes avec un filet accent en haut de chacune.
5. **Technologies** : tableau à six lignes (Langages, Web, IA, Données, Outils, Langues) séparées par des filets.
6. Bloc de contact de fin : « Parlons de votre projet. »

### Frise chronologique

Quatre étapes (voir `parcours` dans `content.json`). Sur bureau : un rail horizontal de 2 px (`#2B3037`) relie quatre points de 28 px ; le rail se remplit en accent jusqu'à l'étape active (`width` animée 0,9 s). Chaque étape : point cliquable (vrai `<button>` avec `aria-label` « Étape N : titre »), période, titre court.

États du point : actif = plein accent + halo `0 0 0 7px rgba(109,180,200,.2)` ; passé = fond `#14171B` + bordure accent 2 px ; futur = fond `#14171B` + bordure `#3A414A`. Libellés des étapes passées et active en accent/texte principal, futures en texte secondaire.

Sous la frise : panneau de détail (fond `#1A1E23`, bordure, rayon 12 px, rembourrage 40 px, hauteur minimale 230 px pour éviter les sauts) avec période, titre 33 px et description ; l'étape APICIL propose « Voir le projet → », la dernière « Voir les projets → ». Le panneau apparaît par fondu à chaque changement d'étape.

Comportement : au chargement, lecture automatique de l'étape 1 à l'étape 4 (1,5 s entre chaque), puis arrêt sur la dernière. Un clic sur un point, « Précédent » ou « Suivant » interrompt la lecture automatique. Bouton « Rejouer la frise ↻ » en haut à droite. Avec `prefers-reduced-motion`, affichage direct de la dernière étape. Navigation complète au clavier. Sur écran étroit (≤ 820 px) : liste verticale, rail masqué.

## Contact `/contact`

Deux colonnes. Gauche : étiquette « Contact », h1 « Parlons d'IA appliquée. », paragraphe. Droite : **panneau en verre** contenant quatre lignes de 30 px de rembourrage séparées par `rgba(255,255,255,.1)` : E-mail (`mailto:`), LinkedIn, GitHub, Curriculum vitae (téléchargement). Chaque ligne : étiquette 13 px, valeur 20 px, flèche à droite qui glisse de 4 px et passe en accent au survol ; fond `rgba(255,255,255,.06)` au survol. Halo d'ambiance plus intense que sur les autres pages.

Pas de formulaire (aucune fonctionnalité fictive).

## Mobile (≤ 820 px)

Référence : `reference/maquette/Mobile.dc.html` (accueil, 390 px).

- Barre haute : logo à gauche, bouton « Télécharger le CV » (14 px) à droite.
- Navigation basse : pastille en verre fixée en bas (`left/right: 16px; bottom: 16px`), quatre liens égaux, onglet actif à fond `rgba(255,255,255,.12)`. Prévoir un `padding-bottom` de page pour ne rien masquer et tenir compte de `env(safe-area-inset-bottom)`.
- Hero en une colonne : texte, trois actions pleine largeur (52 px de haut), puis portrait avec légende en verre.
- Repères en liste verticale ; projets en cartes empilées (schémas simplifiés dans la maquette mobile, à reprendre) ; spécialisations en liste ; bloc de contact de fin.
- Cibles tactiles ≥ 44 px, aucun survol indispensable.
- Les pages Projets, Détail, À propos et Contact suivent la même logique : une colonne, fiche de projet non collante, frise en liste verticale.

## Interactions non retenues (ne pas ajouter)

Apparition au défilement, schémas animés, schéma APICIL cliquable, technologies en onglets, e-mail copiable, intitulé d'accueil qui alterne, effet de profondeur sur le portrait. À proposer plus tard seulement si demandé.
