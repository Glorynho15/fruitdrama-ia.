# FruitDrama AI — version mobile gratuite

## Ce que cette version fait
- Application web mobile-first installable comme PWA sur Android.
- Fonctionne hors ligne après une première visite.
- Génère localement une trame de scénario et des prompts de scènes (générateur à règles, pas un modèle IA distant).
- Personnages personnalisables et projets enregistrés dans le stockage local du navigateur.
- Copie des prompts, export texte, lecture vocale via la synthèse vocale du téléphone si disponible.
- Aucune clé API, aucun paiement, aucun compte, aucune base de données serveur.

## Déploiement gratuit
### GitHub Pages
1. Créer un compte GitHub.
2. Créer un dépôt public nommé `fruitdrama-ai`.
3. Décompresser cette archive et téléverser le contenu du dossier (index.html à la racine).
4. Dans le dépôt : Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
5. Attendre la publication, puis ouvrir l'URL GitHub Pages sur Android Chrome.
6. Dans Chrome : menu ⋮ → Installer l'application / Ajouter à l'écran d'accueil.

### Cloudflare Pages
1. Créer un compte Cloudflare.
2. Créer un projet Pages en important le dépôt GitHub.
3. Choisir le déploiement de site statique, sans commande de build.
4. Définir le dossier de sortie comme `/` ou le dossier racine du projet.
5. Déployer, puis ouvrir le domaine `pages.dev` sur Android.

Les offres et limites des hébergeurs peuvent changer. Cette application statique ne nécessite ni serveur, ni base de données, ni fonction payante.

## Limites à connaître
- Le générateur de scénario est local et basé sur des modèles/règles : il ne s'agit pas d'une génération IA comparable à un grand modèle cloud.
- Les images/vidéos ne sont pas créées automatiquement dans cette version. Les prompts sont prêts à copier vers un service disposant d'un quota gratuit, si disponible.
- La synthèse vocale utilise les voix installées sur le téléphone et dépend du navigateur.
- Les projets sont enregistrés sur le téléphone, pas synchronisés entre utilisateurs/appareils.
- L'application est publique en tant que site, mais ne possède pas encore de comptes utilisateurs, de paiements ou d'administration SaaS.
- Pour rester à 0 FCFA, aucune génération vidéo côté serveur n'est proposée : cela demanderait des ressources GPU et de l'hébergement de calcul.

## Sécurité et vie privée
Les données créées restent dans le stockage local du navigateur. Si l'utilisateur efface les données du site ou change de téléphone, elles peuvent être perdues. Exporter régulièrement ses projets.
