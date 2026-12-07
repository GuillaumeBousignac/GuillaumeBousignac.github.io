# Paquet de passation — portfolio de Guillaume Bousignac

Ce paquet contient tout ce qu'il faut pour confier la réalisation du site à Claude Code.

## Contenu

| Élément | Rôle |
|---|---|
| `CLAUDE.md` | Règles du projet, lues automatiquement par Claude Code |
| `PROMPT.md` | Premier message à coller dans Claude Code |
| `docs/design-tokens.md` | Couleurs, typographies, espacements, recette du verre |
| `docs/pages.md` | Structure, comportements et interactions de chaque page |
| `docs/content.json` | Tout le texte et les données, sans rien d'inventé |
| `src-seed/tokens.css` | Variables CSS prêtes à copier dans `src/styles/` |
| `assets/portrait.jpg` | Portrait d'origine (1,2 Mo, à optimiser) |
| `reference/maquette/` | Les six pages de la maquette (accueil, projets, détail, à propos, contact, mobile) |

## Mode d'emploi

1. Décompressez l'archive dans un nouveau dossier vide.
2. Lancez Claude Code dans ce dossier.
3. Collez le contenu de `PROMPT.md`.
4. Relisez le plan proposé avant qu'il ne code.

## Points ouverts (à fournir avant ou pendant la réalisation)

- **Captures réelles des projets** : les visuels de la maquette sont des schémas provisoires. Pour APICIL, des captures du portail Gaïa ne peuvent être publiées qu'avec l'accord de l'entreprise.
- **Fiche Electra** : remplie d'après le dépôt GitHub et la page CurseForge (7 décembre 2026). Capture en jeu fournie (`assets/electra.png`, déclinée en WebP par `npm run images`). Manque : « Ce que j'en retiens ». Incohérence de licence côté mod : `LICENSE` et CurseForge indiquent LGPL 2.1, `gradle.properties` indique « All Rights Reserved » ; le site affiche LGPL 2.1.
- **Fiche Storm Chasing** : seuls les faits du brief sont connus. Il faudra du contenu supplémentaire (captures, dépôt, avancement) pour l'enrichir.
- **Arzmania** : présent dans le CV, absent du brief. À garder ou retirer.
- **Section « Ma manière de travailler »** (À propos) : rédigée à partir du seul CV. À relire et corriger.
- **Téléphone** : absent des pages du site (seuls l'e-mail, LinkedIn et GitHub y figurent), mais présent dans le CV publié (`public/cv-guillaume-bousignac.pdf`, copie de `assets/CV___Guillaume_Bousignac.pdf`), choix validé par Guillaume.
- **Nom de domaine et hébergement** : non décidés. Le site est statique et peut être servi par n'importe quel hébergeur statique.
- **Photo** : la maquette la montre en noir et blanc atténué ; un portrait mieux adapté à un fond sombre peut être préférable.

## Décisions déjà prises

- Direction : Dark Minimal avec touches de Liquid Glass ponctuelles.
- Typographie : Space Grotesk (titres) + Inter (textes), choisie parmi quatre propositions.
- Aucune mention d'alternance ni de recherche d'emploi : le portfolio sert à tout interlocuteur (recruteur, client, collaborateur).
- Pas d'apparition au défilement. Barre de progression de lecture en revanche : oui.
- En-tête : pastille de verre flottante, sur toute la largeur de la page, bouton « Télécharger le CV ».
- Frise chronologique interactive sur la page À propos ; filtres sur la page Projets.

## Idées non retenues ou à valider plus tard

Pastille de navigation qui glisse d'un onglet à l'autre, schémas de projets animés, schéma APICIL cliquable, technologies par onglets, e-mail copiable en un clic, intitulé d'accueil qui alterne, effet de profondeur sur le portrait.

## Site (Vite + React + TypeScript)

| Commande | Rôle |
|---|---|
| `npm install` | Installer les dépendances |
| `npm run dev` | Serveur de développement (affiche les repères « À compléter ») |
| `npm run build` | Build statique dans `dist/` : une page HTML par route avec ses meta, `404.html`, `sitemap.xml`, `robots.txt` |
| `npm run preview` | Servir le build sur http://localhost:4173 |
| `npm run lint` / `npm run typecheck` | Vérifications |
| `npm run images` | Régénérer les portraits WebP et `public/og-image.jpg` depuis `assets/portrait.jpg` (ImageMagick requis) |
| `npm run check:keyboard` | Tests clavier et comportements (Playwright, sur `npm run preview`) |
| `npm run screenshots` | Captures 1440 px et 390 px du site et de la maquette (Playwright, sur `npm run preview`) |

- Tous les textes viennent de `docs/content.json` (la clé `ui` regroupe les libellés d'interface repris de la maquette).
- Le CV se dépose dans `public/cv-guillaume-bousignac.pdf`.
- L'adresse du site (`seo.siteUrl` dans `content.json`) sert au sitemap, aux URL canoniques et à l'Open Graph : à mettre à jour quand le domaine sera choisi.
- Le routeur utilise de vraies URL (`/projets/apicil`). Chaque route est générée en fichier statique ; `404.html` sert de repli (GitHub Pages, Netlify, etc.).
