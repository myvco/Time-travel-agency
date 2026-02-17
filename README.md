# Time Travel Agency — Application Web Premium

Time Travel Agency est une application présentant une agence de voyages temporels de luxe : interface cinématographique, design dark-luxury, animations soignées et un chatbot IA (Chronos) pour conseiller et accompagner les clients.

---

## Description

Site vitrine et démonstration fonctionnelle d'un service de voyages temporels haut de gamme. L'expérience met l'accent sur l'esthétique (glassmorphism, couleurs profondes, accents dorés), la fluidité des animations et une expérience client premium (réservation, chatbot, galerie de destinations).

---

## Technologies utilisées

- Frontend
  - React + Vite
  - Tailwind CSS
  - Framer Motion (animations)
  - GSAP (micro-animations optionnelles)
- Backend
  - Node.js + Express (API REST)
- Outils & Dev
  - npm, PostCSS, Vite
  - dotenv pour la configuration d'environnement

---

## Fonctionnalités implémentées

- Landing page immersive (Hero fullscreen, CTA)
- Section « Destinations » avec 3 voyages :
  - Cretaceous Period — €11 900 (7 jours)
  - Florence 1504 — €9 900 (5 jours)
  - Paris 1889 — €7 900 (4 jours)
- Cartes élégantes en glassmorphism avec images cinématiques
- Widget chatbot flottant (coin bas droit) + modal de chat
  - Historique de conversation maintenu côté client
  - Connexion backend via POST `/api/chat`
- Système de réservation : modal élégant, validation automatique du formulaire, animation de confirmation
- Effets et animations : fade-in on scroll, lift au hover, transitions de pages
- Responsive (mobile-first)

---

## Outils IA utilisés

- Le chatbot peut utiliser l'API OpenAI (modèle GPT-3.5) si la variable d'environnement `OPENAI_API_KEY` est fournie.
- Si aucune clé OpenAI valide n'est présente, le backend utilize un *fallback* (base de connaissances locale) contenant des réponses détaillées et contrôlées.
---

## Installation et exécution (local)

1. Cloner le dépôt et se placer dans le dossier du projet

```bash
git clone <repo-url>
cd Time-travel-webapp
```

2. Installer les dépendances

```bash
npm install
```

3. Configurer les variables d'environnement

Copier l'exemple et renseigner la clé OpenAI si souhaitée :

```bash
cp .env.example .env
# éditer .env
# VITE_API_URL=http://localhost:3001
# OPENAI_API_KEY=sk-<votre_cle>
```

4. Lancer le backend

```bash
node server.js
```

5. Lancer le frontend (dev)

```bash
npm run dev
```

6. Ouvrir le navigateur

Visitez `http://localhost:5173`

Tests rapides

- Health : `GET http://localhost:3001/api/health` → { "status": "ok" }
- Chat (exemple) :

```bash
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"Tell me about Paris 1889"}] }'
```

---

## Crédits

- OpenAI — modèle GPT-3.5 (utilisé si `OPENAI_API_KEY` présente)
- Framer Motion, GSAP — animations
- Tailwind CSS — styling