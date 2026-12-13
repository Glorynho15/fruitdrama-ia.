# FruitDrama AI V4 — architecture connectée

## Ce que contient ce paquet
- `frontend/` : interface PWA mobile basée sur V3, avec test de connexion au serveur et formulaire de demande vidéo.
- `worker/` : API Cloudflare Worker sécurisée de départ.
- `ARCHITECTURE.md` : architecture et parcours d'installation.

## Important : état réel du moteur vidéo
Ce paquet est un **squelette d'intégration**, pas un service de génération vidéo déjà opérationnel. Il fournit l'interface de connexion, le Worker et le contrat d'adaptation. Pour produire des vidéos IA, il faut sélectionner un fournisseur qui expose une API vidéo, vérifier ses quotas gratuits et adapter le format exact de ses requêtes/réponses. Le Worker renvoie clairement `Moteur vidéo non configuré` tant que cela n'est pas fait. Aucun faux résultat vidéo n'est affiché.

## Architecture
Android/Chrome PWA -> Frontend GitHub Pages -> Cloudflare Worker -> fournisseur IA vidéo externe.
Les clés API restent dans les secrets Cloudflare, jamais dans le JavaScript public.

## Étape 1 — Publier l'interface
Téléverse le contenu de `frontend/` à la racine du dépôt GitHub Pages. `index.html` doit être à la racine.

## Étape 2 — Créer le Worker (nécessite un ordinateur ou un terminal cloud/Android)
1. Crée un compte Cloudflare.
2. Installe Wrangler dans un environnement Node.js : `npm install -g wrangler`.
3. Dans le dossier `worker/`, connecte-toi : `npx wrangler login`.
4. Déploie : `npx wrangler deploy`.
5. Ajoute les secrets, uniquement après avoir choisi un fournisseur API compatible :
   - `npx wrangler secret put VIDEO_PROVIDER_API_KEY`
   - `npx wrangler secret put VIDEO_PROVIDER_URL`
6. Le nom du Worker et son URL seront affichés par Wrangler.

## Étape 3 — Connecter l'application
Ouvre l'onglet « Outils gratuits » dans FruitDrama AI V4, colle l'URL du Worker et appuie sur « Tester la connexion ».

## Contrat fournisseur
Le Worker attend une URL HTTPS d'API et transmet :
`{ "prompt": "...", "aspect_ratio": "9:16" }`
Beaucoup de fournisseurs utilisent des schémas asynchrones (réponse job ID puis polling puis téléchargement). Pour ces fournisseurs, il faut écrire un adaptateur spécifique avant de pouvoir livrer automatiquement un MP4. Ne colle pas un endpoint arbitraire sans vérifier la documentation officielle.

## Gratuité et quotas
Le Worker peut tourner dans les limites gratuites Cloudflare. Le calcul vidéo reste chez le fournisseur externe et peut être payant ou limité. Vérifie toujours le prix, les crédits, la durée maximale, les droits commerciaux, et les conditions d'utilisation avant d'activer le moteur.
