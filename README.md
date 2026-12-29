# Aurora — thème + extension pour Spotify (Spicetify)

Un thème en verre dépoli qui s'adapte à la pochette, plus une extension qui ajoute des fonctionnalités.

## Ce que ça fait

**Thème (`Themes/Aurora`)**
- Fond avec une lueur de la couleur dominante de la pochette.
- Barre de lecture en verre (flou d'arrière-plan).
- Bouton lecture et barre de progression aux couleurs de la pochette, avec effet au survol.
- Cartes et lignes de titres arrondies, survol coloré.
- Barre de défilement discrète.

**Extension (`extensions/aurora.js`)**
- **Couleurs dynamiques** : extrait la couleur vive de la pochette à chaque changement de titre et l'applique au thème.
- **Annonce du titre** : affiche une notification avec le titre et l'artiste au changement de morceau.
- **Mode focus** : `Ctrl + Shift + F` masque la barre latérale et la barre du haut pour une écoute plein écran.
- **Réglage** : menu Profil → « Aurora : couleurs dynamiques » pour activer ou désactiver les couleurs dynamiques.

## Installation

Prérequis : [Spotify](https://www.spotify.com/download) et [Spicetify](https://spicetify.app) installés.

```bash
git clone https://github.com/lost-sys/spicetify-aurora.git
cd spicetify-aurora
```

Copie les fichiers dans le dossier Spicetify :

```powershell
$sp = "$env:APPDATA\spicetify"
Copy-Item -Recurse -Force Themes\Aurora "$sp\Themes\"
Copy-Item -Force extensions\aurora.js "$sp\Extensions\"
```

Puis applique le thème et l'extension :

```bash
spicetify config current_theme Aurora
spicetify config extensions "voice-fave.js|aurora.js"
spicetify config inject_css 1 replace_colors 1 inject_theme_js 1
spicetify apply
```

Si Spotify est ouvert, ferme-le avant d'appliquer.

## Schémas de couleurs

- `Aurora` (vert, par défaut) : `spicetify config color_scheme Aurora`
- `Snow` (bleu glacé, avec neige animée) : `spicetify config color_scheme Snow` puis `spicetify apply`

La neige est animée en deux couches (flocons lointains lents, flocons proches rapides), en `transform` pour rester fluide.

## Mise à jour après une mise à jour de Spotify

```bash
spicetify restore
spicetify apply
```

## Notes

- Le thème cible les classes CSS de Spotify. Une mise à jour de Spotify peut renommer certaines classes : le thème reste utilisable, mais certains effets peuvent disparaître.
- Le mode focus et les couleurs dynamiques utilisent l'API Spicetify, présente dans la version 2.x.

## Licence

MIT
