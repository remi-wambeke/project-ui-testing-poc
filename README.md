# Project UI Testing - Proof of Concept (POC)

Ce projet est un Proof of Concept (POC) technique simulant l'expérience centrale d'une application de paris sportifs : la récupération d'événements sportifs en temps réel via une API externe et la gestion réactive d'un panier de paris (Betslip). 

L'objectif premier de ce dépôt est de démontrer la mise en place d'une architecture front-end robuste, hautement maintenable et sécurisée par une stratégie de tests automatisés à trois niveaux.

## 🛠️ Stack Technique

* **Framework :** Angular 17+ (Architecture modulaire, Single Page Application)
* **State Management :** Gestion d'état réactive native via les **Angular Signals** (`signal`, `computed`) pour l'actualisation synchrone des cotes du panier.
* **Typage :** TypeScript strict appliqué aux structures de données de paris sportifs.
* **Moteur de Tests Unitaires & Composants :** **Vitest** (DX ultra-rapide) couplé à **Angular Testing Library** (tests basés sur le comportement utilisateur).
* **Moteur de Tests End-to-End :** **Cypress** pour la validation automatisée des tunnels métiers critiques dans un navigateur réel.

## 🧪 Stratégie de Qualité Logicielle (Testing)

Le projet intègre des identifiants isolés `data-testid` sur tous les éléments d'interface interactifs, assurant des sélecteurs stables et insensibles aux remaniements de styles graphiques CSS.

### 1. Tests Unitaires des Services (Logique Métier)
Validation fine des algorithmes de calcul mathématique des cotes globales (multiplications cumulées) et dédoublonnage des sélections de matchs.

### 2. Tests de Composants (Isolation UI)
Interception des actions du DOM via Angular Testing Library afin de garantir que l'interaction utilisateur transmet la bonne sélection au gestionnaire d'état. Les flux réseaux HTTP sont intégralement simulés via `HttpClientTestingModule`.

### 3. Tests E2E (Scénario Client Complet)
Simulation robotisée sous Cypress du parcours utilisateur complet : ouverture de l'application, sélection de cotes multiples, vérification de la réactivité visuelle du panier et suppression d'une ligne.

---

## 🚀 Installation et Lancement

### 1. Cloner le projet et installer les dépendances
```bash
git clone <url-du-depot>
cd project-ui-testing-poc
npm install