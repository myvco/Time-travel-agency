🚀 QUICK START GUIDE - TIME TRAVEL AGENCY
═══════════════════════════════════════════════════════════════════════════

⏱️  5 minutes pour faire fonctionner l'application

PRÉREQUIS
═══════════════════════════════════════════════════════════════════════════

✅ Node.js 16+ installé
   Commande: node --version

✅ npm 8+ installé
   Commande: npm --version

✅ OpenAI API key (gratuit, obtenu en 2 minutes)
   Site: https://platform.openai.com

═══════════════════════════════════════════════════════════════════════════

ÉTAPE 1: OBTENIR LA CLÉ OpenAI API (2 MIN)
═══════════════════════════════════════════════════════════════════════════

1. Aller sur: https://platform.openai.com

2. Cliquer "Sign up" (ou "Log in" si vous avez déjà un compte)

3. Complétez vos informations si nécessaire

4. Une fois connecté, aller à: https://platform.openai.com/account/api-keys

5. Cliquer "Create new secret key"

6. La clé apparaît une seule fois!
   Copier: sk-proj-xxxxxxxxxx...

7. Sauvegarder cette clé (vous en aurez besoin à l'étape 3)

⚠️  JAMAIS partager cette clé!
⚠️  Ne JAMAIS la mettre en ligne!
⚠️  Ne JAMAIS la committer sur GitHub!

═══════════════════════════════════════════════════════════════════════════

ÉTAPE 2: CONFIGURER L'ENVIRONNEMENT (1 MIN)
═══════════════════════════════════════════════════════════════════════════

Dans le dossier Time-travel-webapp:

1. Créer le fichier .env:
   cp .env.example .env

2. Éditer le fichier .env:
   nano .env
   (ou utilisez votre éditeur préféré)

3. Remplacer la valeur OPENAI_API_KEY:
   
   AVANT:
   OPENAI_API_KEY=sk-test-key
   
   APRÈS:
   OPENAI_API_KEY=sk-proj-votre-vraie-clé-ici

4. Sauvegarder le fichier

   Tip pour nano: Ctrl+O, Enter, Ctrl+X
   ou utiliser VSCode pour éditer

═══════════════════════════════════════════════════════════════════════════

ÉTAPE 3: DÉMARRER L'APPLICATION (1 MIN)
═══════════════════════════════════════════════════════════════════════════

TERMINAL 1 - Backend:
   cd /Users/audibert/IdeaProjects/Time-travel-webapp
   npm run server

   ✅ Attendre le message:
      "⏰ Time Travel Agency backend running on http://localhost:3001"

TERMINAL 2 - Frontend:
   cd /Users/audibert/IdeaProjects/Time-travel-webapp
   npm run dev

   ✅ Attendre le message:
      "Local:   http://localhost:5173"

═══════════════════════════════════════════════════════════════════════════

ÉTAPE 4: OUVRIR DANS LE NAVIGATEUR (30 SEC)
═══════════════════════════════════════════════════════════════════════════

Ouvrir l'URL: http://localhost:5173

Vous devriez voir:

  1️⃣  Hero section avec titre "Time Travel Agency"
  2️⃣  Trois cartes de destination (Cretaceous, Florence, Paris)
  3️⃣  Bouton chat (💬) coin inférieur-droit

═══════════════════════════════════════════════════════════════════════════

ÉTAPE 5: TESTER LES FEATURES (2 MIN)
═══════════════════════════════════════════════════════════════════════════

🎨 TEST HERO SECTION:
   ✓ Voir le titre et le sous-titre
   ✓ Voir l'animation scroll indicator
   ✓ Cliquer "Explore Destinations" pour scroller

🗺️  TEST DESTINATIONS:
   ✓ Voir 3 cartes avec images
   ✓ Lire les descriptions
   ✓ Voir les prix en euros (€)
   ✓ Hover une carte (doit monter)

📋 TEST BOOKING:
   ✓ Cliquer "Book Now" sur une carte
   ✓ La modal s'ouvre avec animation
   ✓ Remplir le formulaire:
      - Full Name: "John Doe"
      - Departure Date: Choisir une date
   ✓ Cliquer "Confirm Booking"
   ✓ Voir l'animation succès

💬 TEST CHATBOT:
   ✓ Cliquer le bouton chat (💬)
   ✓ La fenêtre chat s'ouvre
   ✓ Taper: "Tell me about the Cretaceous"
   ✓ Cliquer "Send"
   ✓ Attendre la réponse de l'IA (2-3 sec)
   ✓ Voir la réponse s'afficher

═══════════════════════════════════════════════════════════════════════════

🎉 FELICITATIONS! 🎉

Vous avez une application Time Travel Agency entièrement fonctionnelle!

═══════════════════════════════════════════════════════════════════════════

COMMANDES UTILES
═══════════════════════════════════════════════════════════════════════════

npm run dev        → Lance le frontend (Vite dev server)
npm run server     → Lance le backend (Express API)
npm run build      → Crée la version production (dist/)
npm run preview    → Test la version production en local

Pour arrêter un serveur: Ctrl+C dans le terminal

═══════════════════════════════════════════════════════════════════════════

TROUBLESHOOTING RAPIDE
═══════════════════════════════════════════════════════════════════════════

❌ "Port 3001 déjà en use"
   → Changer le port: PORT=3002 npm run server
   → Ou tuer le processus: lsof -ti:3001 | xargs kill

❌ "Port 5173 déjà en use"
   → Vite va utiliser 5174 automatiquement
   → Ou changer: npm run dev -- --port 3000

❌ "OpenAI API error"
   → Vérifier la clé dans .env
   → Vérifier qu'elle commence par "sk-"
   → Tester la clé sur openai.com/account/api-keys

❌ "Chatbot ne répond pas"
   → Vérifier que backend tourne: npm run server
   → Vérifier la console pour les erreurs
   → Essayer un nouveau message

❌ "Page blanche"
   → Ouvrir DevTools: Cmd+Option+I
   → Vérifier les erreurs rouges console
   → Vérifier que le frontend est bien lancé

═══════════════════════════════════════════════════════════════════════════

PROCHAINES ÉTAPES
═══════════════════════════════════════════════════════════════════════════

1. Explorer le code:
   → src/components/Hero.jsx
   → src/components/ChatWidget.jsx
   → src/App.jsx

2. Personnaliser:
   → Changer les couleurs: tailwind.config.js
   → Modifier destinations: Destinations.jsx
   → Adapter le chatbot: server.js (ligne ~20)

3. Déployer:
   → Voir DEPLOYMENT.md pour les guides complets
   → Vercel pour le frontend (facile, 5 min)
   → Heroku pour full-stack (aussi facile)

4. Apprendre:
   → Lire COMPONENTS.md pour les détails techniques
   → Lire ARCHITECTURE.md pour la vue d'ensemble
   → Lire README.md pour plus de contexte

═══════════════════════════════════════════════════════════════════════════

INFOS SUPPLÉMENTAIRES
═══════════════════════════════════════════════════════════════════════════

Documentation complète:
  • README.md - Presentación general
  • COMPONENTS.md - Detailss des composants
  • ARCHITECTURE.md - Architecture système
  • DEPLOYMENT.md - Guides de déploiement
  • ENV_GUIDE.md - Variables d'environnement
  • CHECKLIST.md - Checklist complète

Liens utiles:
  • React: https://react.dev
  • Vite: https://vitejs.dev
  • Tailwind: https://tailwindcss.com
  • Framer Motion: https://www.framer.com/motion
  • OpenAI: https://platform.openai.com/docs

═══════════════════════════════════════════════════════════════════════════
