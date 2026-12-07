# Prompt à coller dans Claude Code

Ouvrez Claude Code dans le dossier de ce paquet (là où se trouve `CLAUDE.md`), puis collez ce qui suit.

---

Tu vas construire le site de production de mon portfolio à partir de la maquette fournie.

Commence par lire, dans cet ordre : `CLAUDE.md`, `README.md`, `docs/design-tokens.md`, `docs/pages.md`, `docs/content.json`, puis les fichiers de `reference/maquette/` (ce sont des références visuelles, pas du code à exécuter).

Avant de coder, écris-moi un plan court : arborescence `src/`, composants partagés, routes, découpage en étapes. Ne me pose de questions que sur les « Points ouverts » du README qui bloquent réellement. Pour le reste, fais un choix raisonnable et signale-le.

Ensuite, réalise dans cet ordre, en t'arrêtant à chaque étape pour que `npm run typecheck`, `npm run lint` et `npm run build` passent :

1. Socle : Vite + React + TypeScript strict, React Router, polices `@fontsource`, `tokens.css`, styles globaux, mise en page commune (navigation, pied de page, barre de progression de lecture).
2. Données : charge `docs/content.json` dans `src/data/` avec des types TypeScript ; aucun texte en dur ailleurs.
3. Pages : Accueil, Projets (avec filtres), Détail de projet (gabarit réutilisable, APICIL rempli), À propos (avec la frise chronologique interactive), Contact. Puis les gabarits Electra et Storm Chasing avec uniquement les faits connus.
4. Version mobile : navigation basse en verre, mise en page à une colonne, cibles tactiles ≥ 44 px.
5. Finitions : accessibilité, `prefers-reduced-motion`, repli sans `backdrop-filter`, images optimisées, meta et Open Graph, `sitemap.xml`, `robots.txt`.
6. Vérification : lance le site, prends des captures (Playwright) des cinq pages en 1440 px et de l'accueil en 390 px, compare-les à la maquette et corrige les écarts de proportions, d'espacements et de typographie. Teste au clavier la frise et les filtres.

Contraintes non négociables : ne rien inventer sur mon parcours, pas d'apparition au défilement, Liquid Glass uniquement aux endroits listés, aucun envoi vers un dépôt distant. Livre le résultat final dans un `.zip`.

À la fin, donne-moi : ce qui est fait, les écarts volontaires avec la maquette, et la liste de ce que je dois te fournir (CV PDF, captures de projets, etc.).
