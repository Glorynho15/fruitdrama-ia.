# FruitDrama AI V3

Application web progressive (PWA) mobile-first, conçue pour Android et GitHub Pages.

## Installation / mise à jour GitHub Pages
1. Décompressez l'archive.
2. Téléversez **le contenu** du dossier à la racine du dépôt GitHub (pas le dossier parent).
3. Vérifiez que `index.html` est à la racine, au même niveau que `manifest.webmanifest` et `sw.js`.
4. Dans Settings > Pages : Deploy from a branch > `main` > `/(root)` > Save.
5. Attendez la fin du déploiement puis rechargez le site.

## Fonctions
- Générateur local de scénarios 30 / 60 / 90 secondes.
- Bible de personnages avec descriptions réutilisées dans les prompts.
- Storyboard et prompts d'images / animations au format 9:16.
- Synthèse vocale du navigateur si une voix française est disponible.
- Export TXT et sauvegarde JSON.
- Checklist de production, PWA et mode hors ligne.
- Stockage local du navigateur, sans compte ni clé API.

## Limites honnêtes
L'application ne génère pas directement les fichiers image ou vidéo par IA. Elle crée les scripts et prompts, puis permet de les utiliser dans des services externes. Les offres gratuites de ces services sont variables et peuvent exiger un compte, un quota ou un appareil plus puissant. Les données sont conservées localement sur cet appareil/navigateur et ne sont pas synchronisées.
