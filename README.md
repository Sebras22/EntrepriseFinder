# EntrepriseFinder

Application web de recherche d'entreprises françaises, basée sur l'API Recherche d'entreprises (data.gouv.fr).

État actuel : recherche classique par nom, SIREN, code postal, département et code NAF.

## Stack

Next.js (App Router, routes API), TypeScript, Mantine, Zod, Vitest, Docker.

## Installation

Avec Node.js 22 ou plus :

```bash
npm install
npm run dev
```

Avec Docker :

```bash
docker compose up --build
```

L'application est disponible sur http://localhost:3000. Variable optionnelle : `TRUST_PROXY=true` à activer uniquement derrière un reverse proxy de confiance, pour limiter le débit par adresse IP (sinon tous les clients partagent un compteur global plus permissif).

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | serveur de développement |
| `npm run build` | build de production |
| `npm test` | tests unitaires |
| `npm run typecheck` | vérification TypeScript |
| `npm run lint` | ESLint |

## Architecture

```
src/
  app/                        page d'accueil et route API GET /api/entreprises
  components/                 formulaire, liste, carte de résultat, pagination, squelette
  hooks/                      appel de l'API interne et états de chargement
  lib/
    schemas/                  schémas Zod
    searchParams.ts           lecture et écriture des filtres dans l'URL
    server/                   appel de l'API amont, cache, limitation de débit, conversion
  types/                      une interface par fichier
tests/
```

Le formulaire écrit les filtres dans l'URL. Le hook appelle `/api/entreprises`, dont la route valide les paramètres avec Zod, limite le débit par IP, puis interroge l'API amont (cache d'une heure, six requêtes par seconde au maximum). La réponse amont est validée avant d'être convertie en modèle interne.
