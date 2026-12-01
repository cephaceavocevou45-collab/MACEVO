# Backend MACEVO

Le dépôt utilise un unique backend Django, situé dans `backend/`. Il sert l'API, gère les comptes et conversations, et porte le moteur IA ainsi que les fonctionnalités scientifiques.

## Configuration locale

Copier `backend/.env.example` vers l'unique fichier `backend/.env`. En développement, régler `DJANGO_DEBUG=True`. En déploiement, fournir une clé `DJANGO_SECRET_KEY` stable, garder `DJANGO_DEBUG=False`, puis définir `DJANGO_ALLOWED_HOSTS` et `DJANGO_CORS_ALLOWED_ORIGINS` avec les domaines réels.

L'assistant et la génération de plans utilisent directement `projects.services.ai_service.AIService`. Configurer `AI_PROVIDER` et les variables du fournisseur choisi dans `backend/.env`.

## Démarrer le backend

Depuis le dossier `backend`, activer l'environnement virtuel puis lancer :

```powershell
python manage.py migrate
python manage.py runserver 127.0.0.1:8000
```

Le démarrage de l'assistant ne requiert pas un second serveur Django.
