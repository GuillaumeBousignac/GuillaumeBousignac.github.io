# Portfolio de Guillaume Bousignac — site de production

Étudiant en Bachelor Intelligence Artificielle à Epitech Lyon, développeur IA. Ce dépôt contient le site final, à construire d'après une maquette validée (dossier `reference/`).

## Stack imposée

- Vite + React 18 + TypeScript (mode strict) + React Router
- CSS simple avec variables (`src/styles/tokens.css`), CSS Modules ou fichiers CSS par composant. Pas de Tailwind, pas de bibliothèque de composants.
- Polices auto-hébergées via `@fontsource` : Space Grotesk (titres), Inter (textes). Aucun appel à Google Fonts.
- Animations : CSS d'abord. Une bibliothèque (`motion`) n'est acceptable que si elle simplifie réellement la frise chronologique.
- Site statique, 100 % en français, sans suivi ni statistiques.

## Commandes attendues

`npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`, `npm run preview`.

## Sources de vérité

1. `docs/content.json` : tout le texte et toutes les données. Aucun texte en dur dans les composants.
2. `docs/design-tokens.md` et `src/styles/tokens.css` : couleurs, typographies, espacements, recette du verre.
3. `docs/pages.md` : structure, comportements et interactions de chaque page.
4. `reference/maquette/*.dc.html` : maquette d'origine. Chaque fichier est une page autonome au format propriétaire d'un outil de conception ; les styles sont dans les attributs `style` et dans `<helmet>`. À lire comme référence visuelle (dimensions, espacements, tailles de texte), pas à exécuter.
5. `assets/portrait.jpg` et `assets/electra.png` : images sources à optimiser (WebP, plusieurs largeurs, via `npm run images`).

## Règles absolues

- **Ne jamais inventer** une compétence, une expérience, une statistique, une date, un témoignage. Tout ce qui n'est pas dans `docs/content.json` est faux par défaut. En cas de doute, poser la question.
- **Pas d'apparition au défilement** (le propriétaire n'aime pas). Les seules animations d'entrée autorisées sont celles listées dans `docs/pages.md`.
- Liquid Glass **uniquement** sur : la navigation, la légende du portrait, la fiche du détail projet, le panneau de contact, les blocs de code façon documentation (et la navigation basse mobile). Ailleurs : surfaces opaques.
- Pas de néon, pas de dégradé violet/bleu, pas de faux terminal (les blocs de code restent des extraits de documentation : pas d'invite `$`, pas de pastilles de fenêtre), pas de chiffres décoratifs, pas d'emoji.
- Le site doit rester lisible et professionnel sans `backdrop-filter` (prévoir un repli opaque via `@supports not`).
- Respecter `prefers-reduced-motion` partout.
- Accessibilité : HTML sémantique, un seul `h1` par page, contrastes ≥ 4,5:1, `:focus-visible` visible, cibles tactiles ≥ 44 px, `alt` sur les images, schémas décoratifs `aria-hidden`.
- SEO de base : `<title>` et meta description par page, balises Open Graph, `lang="fr"`, `sitemap.xml`, `robots.txt`.

## Livraison

- **Ne jamais pousser vers un dépôt distant.** Commits locaux possibles, mais livrer le résultat final dans une archive `.zip` (sans `node_modules` ni `dist` sauf demande).
- Les messages de commit sont en français, courts.

## Points ouverts (ne pas combler seul)

Voir la section « Points ouverts » de `README.md`. Tant qu'une donnée manque, afficher un repère visible « À compléter » plutôt qu'un contenu inventé.
