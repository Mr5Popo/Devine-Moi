# Devine-Moi! - Jeu de Devinettes Multijoueurs

Un jeu de devinettes multijoueurs en temps réel où les joueurs posent des questions pour deviner un mot secret.

## 🎮 Fonctionnalités

### Core Gameplay
- **2-6 Joueurs**: Jouez en famille ou entre amis
- **Multijoueur en temps réel**: Communication instantanée via WebSocket
- **Système de questions/réponses**: Posez des questions (oui/non) pour deviner
- **Timer configurable**: Adaptez la durée des manches (60s, 90s, 120s, 180s)
- **Système de points**: Marquez des points en devinant correctement

### Catégories Riches
- ⭐ **Célébrités**: Taylor Swift, Cristiano Ronaldo, Elon Musk...
- 🎌 **Personnages d'Anime**: Naruto, Goku, Luffy, Sailor Moon...
- 🎬 **Films & Séries**: Harry Potter, Iron Man, Darth Vader...
- ⚽ **Sportifs**: Messi, Serena Williams, Michael Jordan...
- 📚 **Personnages Historiques**: Napoléon, Marie Curie, Einstein...
- 🎮 **Jeux Vidéo**: Mario, Master Chief, Kratos, Link...

### Configuration Flexible
- **Nombre de manches**: 3, 5, 7 ou 10 manches
- **Durée par manche**: 1-3 minutes configurable
- **Système de salles**: Créez ou rejoignez des salles avec code
- **Scores en temps réel**: Suivi des points pendant la partie

## 🚀 Comment Jouer

### Pour les Joueurs
1. **Entrez votre nom** et configurez la partie
2. **Créez une salle** ou **rejoignez une salle existante** avec un code
3. **Attendez les autres joueurs** (minimum 2 joueurs requis)
4. **Commencez la partie** quand tout le monde est prêt
5. **Le leader** voit le mot secret et répond aux questions
6. **Les autres joueurs** posent des questions (oui/non uniquement)
7. **Devinez le mot** avant la fin du temps pour marquer un point
8. **Le joueur avec le plus de points** à la fin gagne !

### Règles du Jeu
- Un joueur est désigné comme "leader" et voit le mot secret
- Les autres joueurs posent des questions qui ne peuvent être répondues que par "oui" ou "non"
- Le leader doit répondre honnêtement aux questions
- Les joueurs peuvent deviner le mot à tout moment
- Une bonne réponse rapporte 1 point
- Pas de points si le mot n'est pas deviné dans le temps imparti
- Le rôle de leader tourne à chaque manche

## 🛠️ Architecture Technique

### Frontend (Next.js 15)
- **Framework**: Next.js 15 avec App Router
- **UI**: Tailwind CSS + shadcn/ui components
- **State Management**: React hooks + Zustand
- **Real-time**: Socket.io client
- **Responsive Design**: Mobile-first approach

### Backend (WebSocket Service)
- **Real-time Server**: Socket.io sur port 3003
- **Gestion des salles**: Multi-room support
- **Synchronisation**: État du jeu synchronisé en temps réel
- **TypeScript**: Full type safety

### Base de données
- **Mots de jeu**: Structure de données organisée par catégories
- **Difficulté**: Niveaux easy/medium/hard
- **Indices**: Hints disponibles pour chaque mot

## 📱 Déploiement Mobile

### Android
```bash
# Installation de Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/android

# Initialisation
npx cap init "DevineMoi" "com.devimoi.app"

# Build pour Android
npm run build
npx cap add android
npx cap run android
```

### iOS
```bash
# Installation de Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/ios

# Build pour iOS
npm run build
npx cap add ios
npx cap run ios
```

### Configuration PWA
```json
// manifest.json
{
  "name": "Devine-Moi!",
  "short_name": "DevineMoi",
  "description": "Jeu de devinettes multijoueurs",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#f3f4f6",
  "theme_color": "#9333ea",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

## 🎯 Performance & Optimisation

### Optimisations Mobile
- **Lazy loading**: Chargement optimisé des composants
- **Bundle size**: Code splitting automatique
- **Images**: Optimisation WebP avec fallback
- **Cache**: Stratégie de cache intelligente
- **Touch**: Interface optimisée pour le tactile

### Performance Web
- **Core Web Vitals**: Optimisation LCP/FID/CLS
- **SEO**: Meta tags optimisés
- **Accessibility**: ARIA labels et navigation clavier
- **PWA**: Installation possible sur mobile

## 🔧 Développement Local

### Prérequis
- Node.js 18+
- npm ou yarn

### Installation
```bash
# Clone du projet
git clone <repository-url>
cd devine-moi

# Installation dépendances
npm install

# Démarrage des services
npm run dev              # Frontend (port 3000)
npm run dev:websocket    # WebSocket service (port 3003)
```

### Structure du Projet
```
├── src/
│   ├── app/                    # Next.js App Router
│   ├── components/             # Composants React
│   │   ├── ui/                # shadcn/ui components
│   │   ├── game-setup.tsx     # Configuration partie
│   │   ├── game-room.tsx      # Salle de jeu
│   │   └── game-screen.tsx    # Écran de jeu
│   ├── hooks/                 # React hooks
│   │   └── use-socket.ts      # WebSocket hook
│   └── lib/                   # Utilitaires
│       └── game-data.ts        # Données du jeu
├── mini-services/
│   └── websocket-service/     # Service WebSocket
└── public/                    # Assets statiques
```

## 🎨 Personnalisation

### Ajouter de Nouvelles Catégories
```typescript
// src/lib/game-data.ts
export const gameCategories: GameCategory[] = [
  // ... catégories existantes
  {
    id: 'ma-categorie',
    name: 'Ma Catégorie',
    icon: '🎯',
    words: [
      { id: 'mot1', text: 'Mon Mot', hints: ['indice1', 'indice2'], difficulty: 'easy' }
    ]
  }
]
```

### Thème et Couleurs
Le thème utilise des variables CSS personnalisables:
```css
:root {
  --primary: 147 51 234;    /* Purple */
  --secondary: 236 72 153;  /* Pink */
  --accent: 59 130 246;    /* Blue */
}
```

## 📊 Analytics & Monitoring

### Métriques
- **Nombre de parties jouées**
- **Durée moyenne des parties**
- **Catégories les plus populaires**
- **Taux de rétention des joueurs**

### Monitoring
- **Logs structurés**: Winston/ELK stack
- **Performance**: Web Vitals monitoring
- **Errors**: Sentry integration
- **Uptime**: Health checks automatiques

## 🔒 Sécurité

### Mesures de Sécurité
- **Input validation**: Validation côté client et serveur
- **XSS protection**: Content Security Policy
- **Rate limiting**: Limitation des requêtes
- **Data sanitization**: Nettoyage des données utilisateur

## 🚀 Roadmap Future

### Fonctionnalités à Venir
- [ ] **Mode Tournoi**: Compétitions entre plusieurs salles
- [ ] **Classements Global**: Leaderboard mondial
- [ ] **Personnages Avatars**: Customisation des joueurs
- [ ] **Voix & Audio**: Questions/réponses vocales
- [ ] **IA Integration**: Suggestions intelligentes
- [ ] **Mode Solo**: Jeu contre l'IA

### Améliorations Techniques
- [ ] **Offline Support**: PWA complet
- [ ] **Push Notifications**: Invitations de jeu
- [ ] **Video Chat**: Intégration WebRTC
- [ ] **Machine Learning**: Analyse des patterns de jeu

## 📝 License

Ce projet est sous license MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 🤝 Contribuer

Les contributions sont les bienvenues ! Veuillez lire le [CONTRIBUTING.md](CONTRIBUTING.md) pour plus d'informations.

---

**Développé avec ❤️ pour les amateurs de jeux de société**