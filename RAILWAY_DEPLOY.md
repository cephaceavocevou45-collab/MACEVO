# Déploiement Railway de MACEVO

Le dépôt contient un frontend React, un backend Django MACEVO et PostgreSQL. Le moteur de l'assistant IA est intégré au backend principal : aucun second service Django n'est nécessaire.

## Services Railway

Créer un projet relié au dépôt GitHub `cephaceavocevou45-collab/MACEVO`, branche `main`, puis configurer :

| Service | Racine | Démarrage | Domaine public |
| --- | --- | --- | --- |
| `macevo-api` | `/backend` | `sh scripts/start-main.sh` | Oui |
| `macevo-frontend` | `/frontend/frontend` | `npm start` | Oui |
| PostgreSQL | Modèle Railway | — | Non |

Référencer PostgreSQL depuis `macevo-api` dans `DATABASE_URL`. Le frontend utilise `VITE_API_BASE_URL` pour joindre l'API publique Railway.

## Variables

Régler les variables dans Railway sans les ajouter au dépôt ni les partager dans les journaux ou conversations.

### `macevo-api`

- `ENVIRONMENT=production`
- `DJANGO_DEBUG=False`
- `DJANGO_SECRET_KEY` : secret généré pour Django
- `DJANGO_ALLOWED_HOSTS` : domaine Railway du backend et domaines API éventuels
- `DJANGO_CORS_ALLOWED_ORIGINS` : origine HTTPS exacte du frontend
- `DATABASE_URL` : référence Railway vers PostgreSQL
- `AI_PROVIDER` et les paramètres nécessaires au fournisseur IA choisi

### `macevo-frontend`

- `VITE_API_BASE_URL` : URL publique du backend suivie de `/api/`
- `VITE_GOOGLE_CLIENT_ID` : seulement si l'authentification Google est activée

Ajouter l'origine HTTPS du frontend à `DJANGO_CORS_ALLOWED_ORIGINS`.

## Données et exploitation

- La base PostgreSQL Railway est neuve. Les données SQLite locales ne sont pas automatiquement importées ; planifier et vérifier un transfert avant toute bascule d'utilisateurs.
- Attacher un volume au backend sur `/app/media` pour conserver les pièces jointes et exports, ou configurer un stockage objet.
- Ollama local sur un ordinateur n'est pas accessible depuis Railway. Utiliser un endpoint Ollama joignable depuis Railway ou configurer un fournisseur API.
- Le Dockerfile inclut TeX Live, Biber et Tesseract, ce qui augmente la durée et la taille du build.
- Vérifier `/api/health/`, l'authentification, les téléversements et les exports avec le domaine Railway avant la mise en production.
