# Architecture cible FruitDrama AI V4

1. **Client PWA Android** : interface, scénario, bible des personnages, prompts, suivi d'état, export.
2. **API passerelle Cloudflare Worker** : endpoints `/api/health` et `/api/video`; secrets côté serveur; validation des entrées; CORS.
3. **Fournisseur de génération** : API texte/image/vidéo selon disponibilité et quota.
4. **Pipeline de production** :
   - Génération scénario et découpage en scènes.
   - Création d'une fiche de référence par personnage.
   - Génération des images de référence et images par scène.
   - Animation vidéo scène par scène.
   - Génération voix off française.
   - Assemblage, sous-titres, musique autorisée et export MP4.
5. **Stockage** : fichiers temporaires chez le fournisseur ou stockage objet; projet et état local sur le téléphone tant qu'aucun backend de compte n'est installé.

## Parcours d'une demande
`draft -> script_ready -> images_pending -> images_ready -> video_pending -> video_ready -> voice_ready -> assembling -> complete`

Chaque étape doit être reprise après erreur, avec retry limité et affichage des quotas. Le Worker fourni n'implémente pour le moment que le point d'entrée et un adaptateur vidéo générique; les étapes de polling, assemblage et stockage nécessitent l'adaptateur spécifique du fournisseur choisi.
