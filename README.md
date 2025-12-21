# My Shop - Application E-commerce Premium

Une application e-commerce moderne et complète construite avec Angular, NgRx, et Material Design, offrant une expérience d'achat fluide et professionnelle.

## 🚀 Fonctionnalités

### 🔐 Authentification

- **Page de connexion sécurisée** : Design premium avec storytelling
- **Protection des routes** : Guard d'authentification pour toutes les pages protégées
- **Gestion de session** : Token-based authentication avec refresh automatique
- **Indicateur de statut** : Badge "En ligne" après connexion

### 🛍️ Catalogue de Produits

- **Affichage en grille** : Vue style Amazon avec cartes produits visuelles
- **Images de produits** : Photos haute qualité pour chaque produit
- **Filtres avancés avec debounce** :
  - Pagination personnalisable
  - Filtrage par note minimum (avec debounce de 500ms)
  - Tri par date, prix, nom (croissant/décroissant) avec debounce
  - Synchronisation des filtres dans l'URL (query params)
  - Navigation Back/Forward restaure l'état des filtres
- **Skeleton loaders** : Indicateurs de chargement élégants pour liste et détails produits
- **Empty state** : Message clair quand aucun produit ne correspond aux filtres
- **Gestion d'erreurs** : Affichage lisible avec bouton "Réessayer" en cas d'erreur API
- **Détails produits** : Page dédiée avec skeleton loader
- **Ajout au panier** : Depuis la grille ou la page détails

### 🛒 Panier d'Achat

- **Gestion complète** :
  - Ajout/Suppression de produits
  - Modification des quantités
  - Calcul automatique du total
  - Badge avec nombre d'articles dans le header
- **Persistance** : Sauvegarde automatique dans localStorage
- **Synchronisation** : Restauration automatique au rechargement
- **Interface intuitive** : Cartes produits avec contrôles de quantité

### 💳 Processus de Commande

- **Checkout en 3 étapes** :
  1. **Résumé du panier** : Vérification des articles et validation
  2. **Informations de livraison** : Formulaire d'adresse complet
  3. **Confirmation** : Numéro de commande et récapitulatif
- **Route guards** : Protection contre l'accès au checkout avec panier vide
- **Récapitulatif détaillé** :
  - Sous-total des produits
  - Remise (si applicable)
  - Frais de livraison (gratuit au-dessus de 50€)
  - TVA (20%)
  - Total final
- **Validation** : Vérification du panier et de l'adresse avant passage de commande
- **Confirmation visuelle** : Page de succès avec numéro de commande

### 📦 Suivi de Commandes

- **Page de recherche** : Recherche par numéro de commande
- **Détails de commande** :
  - Statut en temps réel (En attente, Confirmée, Expédiée, Livrée, etc.)
  - Informations de livraison
  - **Produits commandés avec photos** : Affichage visuel de tous les articles
  - Numéro de suivi et transporteur
  - Date de livraison estimée
- **Historique de suivi** : Timeline interactive avec événements de livraison
- **Statuts visuels** : Badges colorés selon l'état de la commande

### 📋 Liste des Commandes

- **Vue d'ensemble** : Toutes les commandes de l'utilisateur
- **Aperçu rapide** : Miniatures des produits commandés
- **Navigation rapide** : Accès direct au suivi de chaque commande
- **Filtres** : Par statut, date, montant

### 🔔 Notifications Globales

- **Service de notifications centralisé** : Wrapper autour de MatSnackBar
- **Notifications typées** : Success, Error, Warning, Info avec styles distincts
- **Intégration dans les effects** : Notifications automatiques pour :
  - Login échoue/réussit
  - Chargement produits échoue
  - Création de commande réussie/échoue
  - Erreurs API avec messages lisibles

## 🛠️ Technologies

- **Angular 18+** : Framework frontend moderne
- **NgRx** : State management avec Store, Effects, Selectors
- **Angular Material** : Composants UI Material Design
- **TypeScript** : Typage fort pour une meilleure qualité de code
- **MSW (Mock Service Worker)** : Mocking des API pour le développement
- **RxJS** : Programmation réactive avec debounce, distinctUntilChanged
- **LocalStorage** : Persistance des données client
- **Jasmine/Karma** : Tests unitaires
- **GitHub Actions** : CI/CD automatisé
- **Docker** : Containerisation pour déploiement

## 📁 Structure du Projet

```
src/
├── app/
│   ├── components/          # Composants réutilisables
│   │   ├── cart-icon/      # Icône panier avec badge
│   │   ├── cart-item/      # Item de panier
│   │   └── product-card/   # Carte produit
│   ├── pages/              # Pages de l'application
│   │   ├── login-page/     # Page de connexion
│   │   ├── products-page/  # Catalogue produits
│   │   ├── product-details-page/  # Détails produit
│   │   ├── cart-page/      # Page panier
│   │   ├── checkout/       # Processus de commande
│   │   ├── order-tracking-page/    # Suivi de commande
│   │   └── orders-list-page/       # Liste des commandes
│   ├── state/              # Gestion d'état NgRx
│   │   ├── auth/          # État authentification
│   │   ├── products/      # État produits
│   │   ├── cart/          # État panier
│   │   └── orders/        # État commandes
│   ├── guards/             # Route guards
│   ├── interceptors/      # HTTP interceptors
│   └── services/          # Services Angular
├── mocks/                  # Données et handlers MSW
│   ├── data.ts            # Produits mock
│   ├── orders.ts          # Commandes mock
│   └── handlers.ts        # Handlers API
└── main.ts                # Point d'entrée
```

## 🚦 Routes de l'Application

### Routes Publiques

- `/app/login` - Page de connexion

### Routes Protégées (nécessitent authentification)

- `/app/products` - Catalogue de produits
- `/app/products/:id` - Détails d'un produit
- `/app/cart` - Panier d'achat
- `/app/checkout` - Processus de commande
- `/app/orders` - Liste de toutes les commandes
- `/app/orders/track` - Recherche de suivi de commande
- `/app/orders/track/:orderNumber` - Suivi détaillé d'une commande
- `/app/rating` - Avis clients

### Routes Développement

- `/dev` - Zone de développement
- `/dev/auth` - Tests authentification
- `/dev/products` - Tests produits

## 🎨 Design

### Palette de Couleurs

- **Mauve Principal** : `#7443ff` - Couleur primaire
- **Mauve Clair** : `#a064ff` - Accents
- **Fond Blanc** : `#ffffff` - Arrière-plans
- **Texte Sombre** : `#1a1038` - Titres et textes principaux
- **Texte Secondaire** : `#666` - Textes secondaires

### Composants UI

- **Cartes Material** : Design moderne avec ombres et bordures arrondies
- **Grilles Responsive** : Adaptation automatique mobile/tablette/desktop
- **Animations** : Transitions fluides et effets hover
- **Icônes Material** : Bibliothèque d'icônes complète

## 📡 API Endpoints (Mock)

### Authentification

- `POST /api/auth/token/` - Connexion
- `POST /api/auth/token/refresh/` - Rafraîchissement token

### Produits

- `GET /api/products/` - Liste des produits (avec pagination, filtres)
- `GET /api/products/:id/` - Détails d'un produit
- `GET /api/products/:id/rating/` - Notes d'un produit

### Panier

- `POST /api/cart/validate/` - Validation du panier

### Commandes

- `POST /api/order/` - Création d'une commande
- `GET /api/orders/` - Liste des commandes utilisateur
- `GET /api/orders/:orderNumber/` - Détails d'une commande
- `GET /api/orders/:orderNumber/tracking/` - Suivi d'une commande

## 🗄️ État de l'Application (NgRx)

### Auth State

- `isAuthenticated` : Statut de connexion
- `loading` : État de chargement
- `error` : Messages d'erreur
- `token` : Token d'authentification

### Products State

- `items` : Liste des produits
- `count` : Nombre total de produits
- `loading` : État de chargement
- `error` : Messages d'erreur

### Cart State

- `items` : Articles du panier
- **Persistance** : Synchronisation automatique avec localStorage

### Orders State

- `currentOrder` : Commande actuellement consultée
- `currentTracking` : Suivi de la commande actuelle
- `userOrders` : Liste de toutes les commandes
- `loading` : État de chargement
- `trackingLoading` : État de chargement du suivi
- `error` : Messages d'erreur

## 🚀 Installation et Démarrage

### Prérequis

- Node.js 18+ et npm
- Angular CLI 18+ (installé globalement ou via npx)

### Installation

```bash
# Installer les dépendances
npm install
```

### Démarrage en mode développement

```bash
# Lancer l'application
npm start
```

L'application sera accessible sur `http://localhost:4200`

**Identifiants de connexion :**

- Username: `demo`
- Password: `demo`

### Build de Production

```bash
npm run build
```

Les fichiers de production seront générés dans le dossier `dist/my-shop/browser/`

### Tests

```bash
# Lancer tous les tests une fois
npm test -- --watch=false

# Lancer les tests en mode watch (pour le développement)
npm test

# Lancer les tests avec ChromeHeadless (sans interface graphique)
npm test -- --watch=false --browsers=ChromeHeadless

# Tester un fichier spécifique
npm test -- --include='**/cart.reducer.spec.ts'
```

**Tests disponibles :**

- ✅ `cart.reducer.spec.ts` - Tests du reducer panier
- ✅ `auth.reducer.spec.ts` - Tests du reducer authentification
- ✅ `cart.selectors.spec.ts` - Tests des selectors panier
- ✅ `products.effects.spec.ts` - Tests des effects produits
- ✅ `auth.effects.spec.ts` - Tests des effects authentification
- ✅ `product-card.component.spec.ts` - Tests du composant carte produit
- ✅ `login-form.component.spec.ts` - Tests du composant formulaire login

### Linting

```bash
# Vérifier le code avec ESLint
npm run lint
```

### Storybook

```bash
# Lancer Storybook pour voir les composants
npm run storybook
```

Storybook sera accessible sur `http://localhost:6006`

Les tests unitaires couvrent :

- **Reducers** : cart.reducer, auth.reducer
- **Selectors** : selectCartTotal, selectCartCount, selectCartItems (et autres)
- **Effects** : products.effects, auth.effects
- **Composants** : ProductCardComponent, LoginFormComponent

## 🔑 Identifiants de Test

Pour tester l'application, utilisez :

- **Username** : `demo`
- **Password** : `demo`

## 📦 Données Mock

### Produits

- 20 produits de test avec images Unsplash
- Prix variés de 2.5€ à 6.5€
- Notes et avis clients

### Commandes

- 3 commandes d'exemple avec différents statuts :
  - `ORD-1700000000000-123` - Livrée
  - `ORD-1700100000000-456` - En transit
  - `ORD-1700200000000-789` - Expédiée

## 🎯 Fonctionnalités Avancées

### Panier

- ✅ Ajout/Suppression de produits
- ✅ Modification des quantités
- ✅ Calcul automatique du total
- ✅ Persistance localStorage
- ✅ Badge avec compteur dans le header

### Checkout

- ✅ Validation du panier
- ✅ Formulaire d'adresse complet
- ✅ Confirmation avec numéro de commande
- ✅ Sauvegarde automatique de la commande

### Suivi de Commande

- ✅ Recherche par numéro de commande
- ✅ Affichage des produits avec photos
- ✅ Timeline de suivi interactive
- ✅ Statuts visuels colorés
- ✅ Informations de livraison

## 🧪 Storybook

Des stories Storybook sont disponibles pour :

- `CartItem` - Composant item de panier
- `ProductCard` - Composant carte produit
- `ProductDetails` - Composant détails produit

Lancez Storybook avec :

```bash
npm run storybook
```

## 📝 Notes de Développement

- Les données sont mockées avec MSW pour le développement
- Le panier est persisté dans localStorage
- Les commandes sont sauvegardées dans le store NgRx
- Toutes les routes protégées nécessitent une authentification
- Le design est entièrement responsive
- Les filtres utilisent un debounce de 500ms pour éviter de spammer l'API
- Les filtres sont synchronisés avec l'URL pour permettre le partage de liens
- Le système de notifications centralisé utilise MatSnackBar avec styles personnalisés

## 🧪 CI/CD

### GitHub Actions

Un workflow CI est configuré pour s'exécuter sur chaque Pull Request vers `main` :

- Installation des dépendances
- Linting du code
- Exécution des tests unitaires
- Build de production

Le workflow se trouve dans `.github/workflows/ci.yml`

**Comment tester GitHub Actions :**

1. **Créer une branche de test :**

   ```bash
   git checkout -b test-ci
   ```

2. **Faire un petit changement :**

   ```bash
   # Par exemple, ajouter un commentaire dans README.md
   git add .
   git commit -m "test: vérification CI"
   git push origin test-ci
   ```

3. **Créer une Pull Request sur GitHub** vers la branche `main`

4. **Vérifier l'onglet "Actions"** sur GitHub pour voir le workflow s'exécuter

**Vérifier le workflow localement (optionnel) :**

```bash
# Installer act (sur macOS)
brew install act

# Tester le workflow
act pull_request
```

### Docker (Optionnel)

L'application peut être lancée avec Docker pour un environnement de production :

```bash
# Méthode 1 : Avec Docker directement
docker build -t my-shop .
docker run -p 4200:80 my-shop

# Méthode 2 : Avec docker-compose (recommandé)
docker-compose up

# Pour arrêter
docker-compose down
```

L'application sera accessible sur `http://localhost:4200`

**Note :** Pour le développement, préférez `npm start` qui offre le hot-reload et les outils de développement.

## ✅ Fonctionnalités Production-Ready

- ✅ Debounce sur les filtres pour optimiser les appels API
- ✅ Synchronisation des filtres dans l'URL (query params)
- ✅ Skeleton loaders pour une meilleure UX
- ✅ Empty states clairs et informatifs
- ✅ Gestion d'erreurs avec bouton "Réessayer"
- ✅ Route guards pour protéger le checkout
- ✅ Récapitulatif checkout détaillé (sous-total, remise, shipping, taxes, total)
- ✅ Système de notifications globales intégré
- ✅ Tests unitaires complets (reducers, selectors, effects, composants)
- ✅ GitHub Actions CI pour validation automatique
- ✅ Dockerfile et docker-compose pour déploiement

## 🎨 Améliorations Futures

- [ ] Système de paiement intégré
- [ ] Gestion des favoris/wishlist
- [ ] Notifications en temps réel (WebSockets)
- [ ] Chat support client
- [ ] Système de coupons et réductions (déjà préparé dans le récapitulatif)
- [ ] Recommandations produits basées sur l'historique
- [ ] Export PDF des factures
- [ ] Multi-langues
- [ ] Tests E2E avec Cypress/Playwright
- [ ] Coverage de tests > 80%

## 📄 Licence

Ce projet est un projet éducatif/démonstration.

---

**Développé avec ❤️ en utilisant Angular et Material Design**
