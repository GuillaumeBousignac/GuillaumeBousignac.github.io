# Design tokens

Valeurs extraites de la maquette. En cas d'écart, la maquette (`reference/maquette/`) fait foi.

## Couleurs

| Rôle | Valeur |
|---|---|
| Fond principal | `#14171B` |
| Surface 1 (cartes) | `#1A1E23` |
| Surface 2 (zones de schéma) | `#171B20` |
| Surface 3 (nœuds de schéma) | `#1E2328` |
| Verre (base) | `rgba(36,41,48,.55)` |
| Texte principal | `#ECEEF0` |
| Texte secondaire | `#A3ABB5` |
| Bordure / séparateur | `#2B3037` |
| Bordure appuyée | `#3A414A` |
| Bordure au survol | `#44505A` |
| Accent (bleu pétrole clair) | `#6DB4C8` |
| Accent au survol | `#8CC6D7` |
| Texte sur accent | `#0F1418` |
| Halo d'ambiance | `rgba(77,148,168,.14 à .22)`, radial, une seule teinte |

Contrastes : `#A3ABB5` sur `#14171B` ≈ 7,5:1 ; `#6DB4C8` sur `#14171B` ≈ 8:1. Ne pas assombrir le texte secondaire.

## Typographie

- Titres : **Space Grotesk**, graisse 500, `letter-spacing: -0.02em`.
- Textes et interface : **Inter**, graisses 400, 500, 600.
- Code : police mono du système (`--font-mono` : ui-monospace, SF Mono, Cascadia Code, Menlo, Consolas…), aucune police téléchargée.
- Coloration syntaxique (contraste ≥ 4,5:1 sur le verre, vérifié) : commentaires `#8B96A1` italique, chaînes `#A9CF8F`, nombres `#E9B872`, mots-clés et sections `#EE9F84`, types `#ECD49B`, clés et fonctions `#8FC6DC`, ponctuation `#A3ABB5`.
- Étiquettes de section : Inter 13 px, majuscules, `letter-spacing: .12em à .14em`, couleur accent.

Échelle de référence (bureau, à vérifier dans la maquette) :

| Usage | Taille | Interligne |
|---|---|---|
| Nom (accueil) | 92 px | 0,95 |
| Titre de page (h1) | 79 px | 0,98 |
| Titre de section (h2) | 52 px | 1 |
| Titre de projet (grand) | 46 px | 1,03 |
| Titre de carte / ligne | 36 à 28 px | 1,1 |
| Intitulé « Développeur IA » | 36 px | – |
| Texte d'introduction | 20 à 24 px | 1,55 |
| Texte courant | 16 à 18 px | 1,6 |
| Étiquettes, balises | 11 à 14 px | – |

Mobile : nom 52 px, h2 33 px, titres de carte 26 à 28 px, texte 16 à 17 px.

## Mise en page

- Conteneur : largeur max 1280 px, marges latérales 64 px (20 px sur mobile).
- Espacement entre sections : 96 à 128 px (56 à 72 px sur mobile).
- Rayons : cartes et images 12 à 14 px, boutons 10 px, balises 6 px, pastilles 999 px.
- Bordures fines 1 px ; séparateurs horizontaux plutôt que des cartes quand c'est possible.
- Boutons : principal = fond accent, texte `#0F1418`, 600 ; secondaire = bordure `#3A414A`, survol bordure accent.

## Recette du Liquid Glass

```css
.glass {
  background: rgba(36, 41, 48, 0.55);
  backdrop-filter: blur(18px) saturate(1.4);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 10px 30px rgba(0, 0, 0, 0.35);
}
@supports not (backdrop-filter: blur(1px)) {
  .glass { background: #21262C; }
}
```

Emplacements autorisés : navigation (pastille pleine largeur, `position: sticky; top: 20px`, marges latérales 24 px), légende du portrait, fiche du détail projet, panneau de contact, navigation basse mobile. Nulle part ailleurs.

## Mouvement

- Entrée du haut de page : `translateY(10px)` + fondu, 0,8 s, `cubic-bezier(.2,.7,.2,1)`.
- Survols : 0,2 à 0,25 s. Carte : bordure `#44505A` et `translateY(-2px)`. Ligne de liste : fond `#181C21`.
- Barre de progression de lecture : 3 px, accent, fixée en haut.
- Tout est désactivé ou instantané avec `prefers-reduced-motion: reduce`.
