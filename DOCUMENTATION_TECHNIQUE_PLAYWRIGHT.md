# Documentation technique du framework Playwright / Cucumber

## Table des matieres

1. [Presentation generale du projet](#1-presentation-generale-du-projet)
2. [Perimetre fonctionnel et technique](#2-perimetre-fonctionnel-et-technique)
3. [Stack technique](#3-stack-technique)
4. [Architecture globale du projet](#4-architecture-globale-du-projet)
5. [Structure et organisation des repertoires](#5-structure-et-organisation-des-repertoires)
6. [Description detaillee des composants techniques](#6-description-detaillee-des-composants-techniques)
7. [Cycle de vie et deroulement d'une execution](#7-cycle-de-vie-et-deroulement-dune-execution)
8. [Strategie d'execution des tests](#8-strategie-dexecution-des-tests)
9. [Integration CI/CD](#9-integration-cicd)
10. [Conventions et bonnes pratiques](#10-conventions-et-bonnes-pratiques)
11. [Points d'attention et axes d'amelioration](#11-points-dattention-et-axes-damelioration)
12. [Conclusion](#12-conclusion)

---

## 1. Presentation generale du projet

### 1.1 Contexte et finalite

Ce projet est un framework d'automatisation des tests TypeScript combine a Playwright et Cucumber. Son objectif est de valider les parcours fonctionnels d'une application e-commerce accessible sur `https://www.automationexercise.com` ainsi que les operations API associees aux comptes utilisateur.

Les comportements attendus sont exprimes en Gherkin dans des fichiers `.feature`. Les regles techniques d'execution sont implementees dans des step definitions TypeScript et des classes Page Object.

### 1.2 Objectifs principaux

- Verifier les fonctionnalites essentielles de l'application e-commerce.
- Lire les scenarios depuis un langage proche des specifications fonctionnelles.
- Exercer les interfaces web avec Chromium et Playwright.
- Exercer les endpoints API de gestion d'un compte utilisateur.
- Produire des preuves d'execution sous forme de rapports Cucumber, rapports HTML/JSON et rapports Allure.
- Isoler chaque scenario par un contexte de navigateur distinct.
- Conserver des screenshots et des videos pour faciliter le diagnostic des echecs.

### 1.3 Principales problematiques adressees

Le framework centralise les interactions avec les pages, les assertions, les donnees de connexion, les operations API et les ressources d'execution. Il evite que les step definitions manipulent directement tous les locators en deleguant une grande partie des interactions aux classes Page Object.

Les hooks Cucumber gerent les ressources a l'echelle globale et a l'echelle du scenario :

- lancement unique de Chromium ;
- creation d'un contexte Playwright par scenario ;
- creation d'une nouvelle page ;
- capture des echecs ;
- fermeture des ressources ;
- fermeture finale du navigateur.

### 1.4 Cas d'utilisation principaux

Les principaux cas d'utilisation identifies sont :

- l'authentification valide ou invalide ;
- la consultation de la liste des produits ;
- la recherche d'un produit ;
- l'affichage du detail d'un produit ;
- l'ajout d'un produit au panier ;
- la modification de la quantite dans le panier ;
- le passage au paiement ;
- la confirmation d'une commande ;
- la deconnexion ;
- les operations CRUD sur un compte utilisateur via API.

### 1.5 Valeur ajoutee

La valeur principale du dispositif reside dans la separation des responsabilites : les fichiers Gherkin describent le comportement, les step definitions associent les phrases aux actions, les Page Objects encapsulent les locators et les interactions UI, et les hooks gerent le cycle de vie technique. Cette organisation permet a un developpeur ou a un testeur d'ajouter un scenario sans manipuler directement Chromium dans chaque step.

---

## 2. Perimetre fonctionnel et technique

### 2.1 Applications et services testes

| Cible | Usage dans le projet | Elements constates |
|---|---|---|
| Automation Exercise, application web | Parcours UI | URL de connexion chargee depuis `BASE_URL`, navigation Playwright |
| API Automation Exercise | Gestion d'un compte | URL de base `https://automationexercise.com/api` |

### 2.2 Types de tests

| Type | Presence | Exemples |
|---|---|---|
| Tests fonctionnels UI | Oui | connexion, deconnexion, gestion du panier |
| Tests E2E UI | Oui | connexion, ajout au panier, checkout et confirmation |
| Tests de recherche | Oui | recherche par nom de produit |
| Tests API | Oui | create, read, update, delete |
| Tests de regression | Le framework peut les supporter | organisation par tags et suites Gherkin |
| Tests unitaires du framework | Non identifies | aucun repertoire ni runner unitaire |
| Tests cross-browser | Non identifie | seuls Chromium et Chrome sont impliques |
| Tests mobiles ou responsive | Non identifies | aucune configuration de viewport ou de device |

### 2.3 Fonctionnalites couvertes

#### Couche UI

- navigation vers la page de connexion ;
- saisie de l'email et du mot de passe ;
- connexion valide ;
- affichage d'une erreur de connexion ;
- validation HTML des champs obligatoires ;
- ouverture de la page produits ;
- affichage de la liste ;
- comptage des produits ;
- recherche par mot-cle ;
- affichage du detail d'un produit ;
- survol du premier produit ;
- ajout au panier ;
- verification du pop-up de confirmation ;
- verification du nombre de produits ;
- verification du prix ;
- modification de la quantite ;
- passage au checkout ;
- saisie du commentaire ;
- saisie des informations de carte ;
- confirmation du paiement ;
- verification du message de confirmation ;
- deconnexion.

#### Couche API

- verification que l'API est accessible ;
- generation d'un email unique ;
- creation d'un compte par formulaire ;
- lecture du compte par email et mot de passe ;
- mise a jour du nom ;
- suppression du compte ;
- controle du code HTTP apporte par le corps de reponse ;
- controle du message de reponse.

### 2.4 Limites du perimetre

Les limites suivantes sont directement constatables dans le code :

- aucun fichier `playwright.config.ts` n'est present ;
- aucun projet Playwright natif ou configuration multi-navigateur n'est present ;
- seule l'execution de Chromium est configuree ;
- le navigateur est toujours configure en mode visible, avec `headless: false` ;
- aucun mecanisme de retry n'est configure ;
- aucun mecanisme de workers paralleles n'est configure ;
- aucune reutilisation de session est implementee sous forme de `storageState` ;
- aucune variable d'environnement de deploiement ne permet de basculer entre plusieurs environnements ;
- aucun pipeline CI/CD n'est present ;
- aucun outil de lint, formateur ou type-check script n'est configure ;
- aucun jeu de donnees externe generaliste n'est organise en repertoire dedie ;
- les donnees API sont preparees dans les step definitions ;
- les tests UI utilisent principalement les credentiels d'un fichier `.env` ;
- la configuration de paiement est chargee depuis `config/config.yaml`.

---

## 3. Stack technique

### 3.1 Synthese des dependances

| Technologie | Version declaree | Role | Utilisation concrete |
|---|---:|---|---|
| TypeScript | `^5.9.3` | Langage des hooks, pages, steps et API | Fichiers `src/**/*.ts`, execution via `ts-node` |
| Playwright | `^1.64.1` | Automatisation navigateur et API | `chromium.launch`, `BrowserContext`, `APIRequestContext`, locators |
| Cucumber.js | `^13.3.0` | Orchestration BDD et definitions Gherkin | Hooks, `Given/When/Then`, fichiers `.feature` |
| Node.js | Non fixe dans le manifeste | Runtime d'execution | Scripts npm, modules CommonJS |
| npm | Gestionnaire implicite via `package-lock.json` | Installation et scripts | `npm install`, `npm test` |
| ts-node | `^10.9.2` | Chargement TypeScript a l'execution | `requireModule: ['ts-node/register']` |
| dotenv | `^18.0.9` | Chargement des variables d'environnement | Import `dotenv/config` dans les Page Objects |
| js-yaml | `^5.5.0` | Lecture de configuration YAML | `config/configLoader.ts` |
| Allure CucumberJS | `^3.13.0` | Reporter Allure Cucumber | Reporter `allure-cucumberjs/reporter` |
| Allure Playwright | `^3.13.0` | Package Allure lie a Playwright | Declare dans les dependances, pas utilise comme reporter dans `cucumber.config.js` |
| Allure Commandline | Externe | Generation du rapport Allure | Script `scripts/generate-reports.js` |
| rimraf | `^6.1.4` | Suppression recursive | Scripts `pretest` et `clean` |
| @types/node | `^26.6.5` | Types Node.js | Chargement via `tsconfig.json` |

Les versions indiquees proviennent de `package.json` et `package-lock.json`. La version exacte de Node.js n'est pas fixe par un champ `engines`, par un fichier `.nvmrc` ou par une configuration similaire.

### 3.2 Configuration TypeScript

Le fichier `tsconfig.json` configure :

- le module CommonJS ;
- la cible ECMAScript ES2022 ;
- l'interoperabilite entre les modules ;
- les types Node.js et Playwright ;
- `strict: true` ;
- `transpileOnly: true` pour `ts-node`.

La transpilation permissive `transpileOnly` permet l'execution rapide sans verification complete TypeScript.

### 3.3 Gestion des dependances

Les dependances sont declarees dans `package.json` et verrouillees par `package-lock.json`. Les versions ci-dessus sont donc reproducibles par une installation npm utilisant le fichier lock.

---

## 4. Architecture globale du projet

### 4.1 Architecture en couches

Le projet suit une architecture BDD associee au pattern Page Object Model.

```mermaid
flowchart TD
    CMD[Commande npm / Cucumber] --> CONFIG[cucumber.config.js]
    CONFIG --> RUNNER[Cucumber.js]
    RUNNER --> FEATURES[Fichiers .feature]
    RUNNER --> STEPS[Step definitions]
    STEPS --> HOOKS[Hooks Cucumber]
    HOOKS --> FIXTURE[pageFixture]
    HOOKS --> BROWSER[Chromium Playwright]
    FIXTURE --> UI_PAGES[Page Objects UI]
    STEPS --> UI_PAGES
    UI_PAGES --> BASE[BasePage]
    UI_PAGES --> WEB[Application web Automation Exercise]
    STEPS --> API[CompteAPI]
    API --> API_SERVICE[API Automation Exercise]
    ENV[.env] --> UI_PAGES
    YAML[config/config.yaml] --> LOADER[configLoader]
    LOADER --> CHECKOUT[CheckoutPage]
    RUNNER --> JSON[Rapport JSON Cucumber]
    RUNNER --> HTML[Rapport HTML Cucumber]
    RUNNER --> ALLURE_IN[Resultats Allure]
    ALLURE_IN --> ALLURE_REPORT[Rapport Allure]
```

### 4.2 Responsabilites des composants

| Composant | Responsabilite |
|---|---|
| `cucumber.config.js` | Selectionne les features, charge les hooks et steps, configure les reporters |
| `.feature` | Decrit les comportements attendus |
| Step definitions | Convertit une phrase Gherkin en appels aux pages ou services |
| Hooks | Initialise et ferme les ressources Playwright |
| Page Objects | Centralise les locators et les actions UI |
| `BasePage` | Porte la page Playwright et une methode transverse d'acceptation des cookies |
| `pageFixture` | Rend la page courante et les instances Page Object accessibles |
| `CompteAPI` | Encapsule les appels HTTP CRUD |
| `.env` | Fournit l'URL et les credentiels UI |
| `config/config.yaml` | Fournit les informations de paiement |
| Reporters Cucumber | Generent les sorties JSON, HTML et Allure |

### 4.3 Dependances principales

- Cucumber charge les fichiers de configuration, hooks et step definitions.
- Les step definitions UI dependent de `pageFixture`.
- `pageFixture` expose les Page Objects UI instancies dans les hooks.
- Les Page Objects dependent de `@playwright/test` pour `Page` et `Locator`.
- `LoginPage`, `ProductsPage`, `PanierPage`, `CheckoutPage` et `LogOutPage` heritent de `BasePage`.
- `CheckoutPage` depend de `config/configLoader.ts`.
- `LoginPage` depend directement des variables `dotenv`.
- `CompteAPI` depend de `APIRequestContext`.
- Les reporters Cucumber dependent des hooks et des resultats d'execution.

### 4.4 Patterns constates

- **BDD** : scenarios Gherkin associes a des step definitions.
- **Page Object Model** : classes encapsulant locators et actions.
- **Base Page** : mutualisation minimale de la reference `Page` et de l'action cookies.
- **Fixture personnalisee** : objet `pageFixture` partageant les ressources entre hooks et steps.
- **Service Object API** : encapsulation des operations HTTP dans `CompteAPI`.
- **Configuration externe** : variables `.env` et fichier YAML.

---

## 5. Structure et organisation des repertoires

### 5.1 Arborescence structurelle

```text
formationPalywrightBDD/
├── config/
│   ├── config.yaml
│   └── configLoader.ts
├── src/
│   ├── api/
│   │   └── compteApi.ts
│   ├── features/
│   │   ├── api/
│   │   │   └── compte.feature
│   │   └── ui/
│   │       ├── checkout.feature
│   │       ├── connexion.feature
│   │       ├── logout.feature
│   │       ├── panier.feature
│   │       └── produits.feature
│   ├── hooks/
│   │   └── hooks.ts
│   ├── pages/
│   │   ├── basePage.ts
│   │   ├── checkoutPage.ts
│   │   ├── connexionPage.ts
│   │   ├── logoutPage.ts
│   │   ├── panierPage.ts
│   │   └── produitsPage.ts
│   ├── steps/
│   │   ├── api/
│   │   │   └── compteSteps.ts
│   │   └── ui/
│   │       ├── checkoutSteps.ts
│   │       ├── connexionSteps.ts
│   │       ├── logoutSteps.ts
│   │       ├── panierSteps.ts
│   │       └── produitsSteps.ts
│   └── support/
│       └── pageFixture.ts
├── scripts/
│   └── generate-reports.js
├── rapports/
│   ├── screenshots/
│   ├── videos/
│   ├── cucumber-report.html
│   └── cucumber-report.json
├── allure-results/
├── allure-report/
├── .vscode/
│   ├── extensions.json
│   └── settings.json
├── .env
├── cucumber.config.js
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

### 5.2 Responsabilites detaillees

#### `src/features`

Contient les specifications Gherkin. La separation UI/API est presente dans les sous-repertoires. Les tags permettent de selectionner les familles de scenarios.

#### `src/steps`

Contient les implementations des expressions Cucumber. Les fichiers sont separés entre UI et API. Ils utilisent les resultats des Page Objects ou du service API pour effectuer leurs assertions.

#### `src/pages`

Contient les Page Objects. Chaque classe declare les locators puis expose les actions et quelques lectures de donnees. `basePage.ts` constitue la classe parent commune.

#### `src/hooks`

Contient les hooks globaux Playwright/Cucumber. Il lance Chromium une fois, initialise une page et ses Page Objects avant chaque scenario, puis les ferme apres chaque scenario.

#### `src/support/pageFixture.ts`

Contient l'objet partage conservant la page Playwright courante et les classes Page Object UI. Cet objet constitue la fixture personnelle du projet.

#### `src/api/compteApi.ts`

Contient le wrapper des appels API create, read, update et delete. Il parse egalement les reponses JSON pour fournir un code, un message et les informations utilisateur.

#### `config`

Contient la configuration YAML du paiement et son chargeur TypeScript.

#### `rapports` et `allure-report`

`rapports` contient les sorties Cucumber et les preuves visualisees. `allure-results` contient les donnees brutes Allure et `allure-report` contient les rapports HTML horodates generes.

#### `.vscode`

Configure le mapping des fichiers Gherkin vers les steps et recommande l'extension d'autocompletion Cucumber.

---

## 6. Description detaillee des composants techniques

### 6.1 Configuration Cucumber et Playwright

#### 6.1.1 Configuration Cucumber

Le fichier `cucumber.config.js` definit la configuration par defaut :

```javascript
paths: ['src/features/**/*.feature']

require: [
  'src/hooks/hooks.ts',
  'src/steps/**/*.ts',
  'src/support/pageFixture.ts'
]
```

Il charge egalement `ts-node/register` pour executer les fichiers TypeScript. Les reporters configures sont :

- `progress-bar` ;
- `allure-cucumberjs/reporter` ;
- le rapport JSON `rapports/cucumber-report.json` ;
- le rapport HTML `rapports/cucumber-report.html`.

Le parametre `tags: '@delete'` selectionne les scenarios portant ce tag pour la commande `npm test`. Le seul tag identifié porte le nom `@delete` dans la feature API, bien que les termes tags feature ne constituent pas toujours une correspondance parfaite entre les conventions UI.

`formatOptions.snippetInterface` est configure sur `async-await`.

#### 6.1.2 Configuration Playwright equivalente

Il n'existe pas de `playwright.config.ts` ou de fichier Playwright Test Runner. La configuration navigateur est donc distribuee dans les hooks Cucumber :

- navigateur : Chromium ;
- mode : non headless, donc headed ;
- contexte : cree avec `browser.newContext()` pour chaque scenario ;
- video : activee dans `./rapports/videos/` ;
- resolution video : 1280 × 720 ;
- timeout de navigation : 30000 ms ;
- timeout des etapes Cucumber : 60000 ms.

Les mecanismes suivants ne sont pas identifies :

- liste de plusieurs navigateurs ;
- projets Playwright ;
- baseURL Playwright ;
- test retries ;
- workers ;
- capture de traces ;
- viewport global ;
- ignoreHTTPSErrors ;
- configuration par environnement.

#### 6.1.3 Configuration des dossiers

Les dossiers de preuves sont generes en relativement aux repertoires de lancement. Les dossiers doivent donc etre crees ou etre deja presents lors de l'ecriture des screenshots ou rapports.

### 6.2 Page Object Model

#### 6.2.1 BasePage

`src/pages/basePage.ts` fournit une page Playwright commune aux classes enfant. Elle contient egalement `acceptCookies()`, qui tente de cliquer sur un bouton dont l'attribut `aria-label` est `Autoriser` pendant deux secondes. Cette methode transforme l'absence du cookie banner en situation normale au lieu d'interrompre le test.

#### 6.2.2 LoginPage

`src/pages/connexionPage.ts` encapsule :

- les locators email, mot de passe, bouton de connexion, texte de connexion et message d'erreur ;
- la navigation vers `process.env.BASE_URL` ;
- la saisie des identifiants depuis `.env` ;
- la saisie d'identifiants parametrés ;
- la recuperation du texte de connexion ;
- la lecture du `validationMessage` HTML.

Elle utilise les variables `.env` chargees par `dotenv/config`.

#### 6.2.3 ProductsPage

`src/pages/produitsPage.ts` encapsule :

- l'ouverture de la page produits ;
- le comptage des cartes produits ;
- la recherche ;
- l'ouverture du detail du premier produit ;
- la lecture du nom, du prix et de la description.

Le locator du detail vise spécifiquement `/product_details/1`, ce qui limite l'action au premier produit de reference.

#### 6.2.4 PanierPage

`src/pages/panierPage.ts` encapsule les actions d'ajout au panier, les locators du modal, du panier, des quantites et des prix. Elle utilise un XPath très spécifique pour le bouton d'ajout du premier produit sur la liste.

Les assertions de nombre de lignes sont effectuees dans la Page Object via `toHaveCount()`, tandis que plusieurs assertions restent presentes dans les step definitions.

#### 6.2.5 CheckoutPage

`src/pages/checkoutPage.ts` encapsule les elements du checkout :

- bouton Proceed To Checkout ;
- bloc récapitulatif ;
- total ;
- commentaire ;
- bouton Place Order ;
- titre Payment ;
- champs de carte ;
- bouton de confirmation ;
- message de confirmation.

Les informations bancaires factices sont chargees depuis `config/config.yaml` par `configLoader.ts`. Les lignes utilisant les variables `.env` de paiement sont presentes en commentaire dans cette Page Object.

#### 6.2.6 LogOutPage

`src/pages/logoutPage.ts` encapsule le lien de deconnexion. La verification finale de l'URL reste dans `logoutSteps.ts`.

#### 6.2.7 Relations UI

```mermaid
flowchart LR
    STEP[Step definition] --> FIXTURE[pageFixture]
    FIXTURE --> PAGE[Page Playwright]
    FIXTURE --> LOGIN[LoginPage]
    FIXTURE --> PRODUCTS[ProductsPage]
    FIXTURE --> CART[PanierPage]
    FIXTURE --> CHECKOUT[CheckoutPage]
    LOGIN --> BASE[BasePage]
    PRODUCTS --> BASE
    CART --> BASE
    CHECKOUT --> BASE
    LOGOUT[LogOutPage] --> BASE
    BASE --> PLAYWRIGHT[Page Playwright]
```

### 6.3 Fixtures et initialisation

#### 6.3.1 Fixture personnalisee

La fixture du projet est `pageFixture`, exportee dans `src/support/pageFixture.ts`. Elle expose les propriétés suivantes :

- `page` ;
- `productsPage` ;
- `panierPage` ;
- `checkoutPage` ;
- `logoutPage`.

Seules les trois premières classes sont instanciees dans `Before`. `logoutPage` n'est pas instancie dans les hooks : les step definitions de deconnexion le construisent elles-memes.

#### 6.3.2 Cycle de vie

```mermaid
flowchart TD
    BEFOREALL[BeforeAll] --> LAUNCH[Chromium.launch headed]
    LAUNCH --> BEFORE[Before par scenario]
    BEFORE --> CONTEXT[browser.newContext avec video]
    CONTEXT --> PAGE[context.newPage]
    PAGE --> PRODUCTS_INIT[Instanciation ProductsPage]
    PAGE --> CART_INIT[Instanciation PanierPage]
    PAGE --> CHECKOUT_INIT[Instanciation CheckoutPage]
    PRODUCTS_INIT --> STEPS[Execution des step definitions]
    CART_INIT --> STEPS
    CHECKOUT_INIT --> STEPS
    STEPS --> AFTER[After]
    AFTER --> FAILED{Scenario echoue ?}
    FAILED -->|Oui| SCREENSHOT[Screenshot]
    FAILED -->|Oui| ATTACH_V[Attachment video]
    FAILED -->|Non| CLOSE[Fermer page et contexte]
    SCREENSHOT --> CLOSE
    ATTACH_V --> CLOSE
    CLOSE --> AFTERALL[AfterAll]
    AFTERALL --> BROWSER_CLOSE[browser.close]
```

#### 6.3.3 Contextes et isolation

Chaque scenario reçoit un `BrowserContext` neuf. Les cookies, le stockage local et les sessions ne sont donc pas partagees par defaut entre les scenarios. Cette strategie simplifie l'isolation mais augmente les preparations lorsque plusieurs scenarios nécessitent les memes informations de connexion.

### 6.4 Tests automatisés

#### 6.4.1 Organisation des scenarios

Les fonctionnalités UI sont organisées dans `src/features/ui/` :

- `connexion.feature` ;
- `produits.feature` ;
- `panier.feature` ;
- `checkout.feature` ;
- `logout.feature`.

La fonctionnalité API est dans `src/features/api/compte.feature`.

Les scenarios sont en français et utilisent les mots-clés Cucumber `Given`, `When`, `Then` et `And`. Les fichiers utilisent des `Background` pour les préconditions communes. Les fichiers API utilisent egalement des scenarios indépendants pour créer, lire, mettre à jour ou supprimer un compte.

#### 6.4.2 Tags

Les tags identifies sont :

- UI : `@connexion`, `@connexionValide`, `@connexionInvalide`, `@produit`, `@afficherListe`, `@rechercheProduit`, `@afficherProduit`, `@panier`, `@ajouterPanier`, `@ajouterProduitPanier`, `@ajouterQuantitéPanier`, `@checkout`, `@paiement`, `@logout`, `@deconnection` ;
- API : `@apiCompte`, `@create`, `@read`, `@update`, `@delete`.

#### 6.4.3 Assertions

Le projet utilise principalement les assertions Playwright :

- `toBeVisible()` ;
- `toHaveCount()` ;
- `toHaveText()` ;
- `toHaveURL()` ;
- `expect(...).toContain()` ;
- `expect(...).toBeGreaterThan()` ;
- `expect(...).toBeDefined()` ;
- `expect(...).toBe(...)`.

Les assertions API s'appuient sur le corps JSON parse par `CompteAPI.parseReponse()`.

### 6.5 Gestion des données de test

#### 6.5.1 Sources

Les sources actuelles sont :

- `.env` pour l'URL web et les credentiels UI ;
- `config/config.yaml` pour les informations de carte ;
- les `Examples` Gherkin pour les jeux de connexion invalides et la recherche ;
- les textes de scenario pour les commentaires et les noms attendus ;
- les constantes TypeScript pour les données API ;
- `Date.now()` pour generer un email unique.

#### 6.5.2 Preparation API

Le contexte API est cree dans le hook `Before` de `compteSteps.ts` avec `request.newContext()`. Un email unique et un objet `testData` sont préparés dans le step `un email unique est genere par ce testeur`.

Les données API contiennent les champs suivants :

- name ;
- email ;
- password ;
- title ;
- birth_date ;
- birth_month ;
- birth_year ;
- firstname ;
- lastname ;
- company ;
- address1 ;
- country ;
- zipcode ;
- state ;
- city ;
- mobile_number.

#### 6.5.3 Nettoyage

Le scenario API de suppression supprime explicitement le compte. Les autres scenarios ne comportent pas de mécanisme de nettoyage global après creation ou mise à jour. Les contextes Playwright sont cependant fermes après chaque scenario.

### 6.6 Gestion des environnements

#### 6.6.1 Environment UI

L'URL UI est chargee dans `.env` par `dotenv/config`. `LoginPage.navigate()` utilise `process.env.BASE_URL || ""`. Si la variable est absente, une chaîne vide est fournie à `page.goto()`, ce qui constitue un risque de mauvais diagnostic.

#### 6.6.2 Environment API

L'URL API est constante dans `src/api/compteApi.ts` : `https://automationexercise.com/api`. Elle n'est pas définie dans une variable d'environnement.

#### 6.6.3 Secrets

Les credentials UI sont conservés dans un fichier `.env`. Les données de carte sont conservées dans `config/config.yaml` et les anciennes valeurs sont également presentes en commentaire dans `.env`. Aucun mécanisme de secret externe comme Vault ou variables CI n'est identifié.

### 6.7 Authentification et sessions

#### 6.7.1 Authentification UI

Chaque scenario UI demarre par une nouvelle page. Les scenarii utilisant un utilisateur connecté executent les etapes de connexion contenues dans leur `Background` ou leur scenario.

Il n'existe pas de stockage Playwright `storageState`, de fichier de session ou de login procedure partagee pour contourner la page de connexion.

#### 6.7.2 Authentification API

La création, la lecture, la mise à jour et la suppression utilisent les données email/mot de passe dans les requêtes API. Aucun JWT, OAuth ou autre mecanisme d'autorisation n'est implemente.

#### 6.7.3 Roles

La partie code ne distingue pas plusieurs rôles utilisateur. Un seul utilisateur UI est défini dans `.env`; les données API representent un compte utilisateur standard.

### 6.8 Utilitaires et composants mutualisés

#### 6.8.1 BasePage

`BasePage` fournit le stockage de `Page` et la gestion du pop-up de cookies.

#### 6.8.2 configLoader

`config/configLoader.ts` lit `config/config.yaml`, utilise `js-yaml` et exporte l'objet `config` typé avec `PaymentConfig`.

#### 6.8.3 pageFixture

`pageFixture` évite de devoir passer les instances de Page Object comme arguments entre hooks et step definitions.

#### 6.8.4 Gestion des erreurs

Les erreurs sont principalement gérées par les étapes Cucumber échouées et les hooks `After`. `acceptCookies()` utilise une exception capturée pour considérer le pop-up comme absent. Ce mécanisme masque volontairement un éventuel échec du clic lié au pop-up.

### 6.9 Reporting et résultats

#### 6.9.1 Sorties Cucumber

Les sorties presentes sont :

| Sortie | Emplacement | Production |
|---|---|---|
| Rapport JSON | `rapports/cucumber-report.json` | Reporter JSON de Cucumber |
| Rapport HTML | `rapports/cucumber-report.html` | Reporter HTML de Cucumber |
| Console | Sortie standard | Reporter progress-bar |
| Resultats Allure | `allure-results/` | Reporter Allure Cucumber |

#### 6.9.2 Screenshot

Lorsqu'un scenario échoue, le hook `After` prend un screenshot PNG. Le chemin est basé sur le nom du pickle :

```text
rapports/screenshots/<nom du scenario>.png
```

Le screenshot est également attaché au rapport Cucumber avec le type MIME `image/png`.

#### 6.9.3 Video

Chaque contexte est cree avec l'enregistrement video dans `rapports/videos/`. Lorsqu'un scenario echoue, la video est lue depuis son chemin Playwright puis attachée au rapport Cucumber avec le type MIME `video/webm`.

#### 6.9.4 Allure

Le script `scripts/generate-reports.js` execute :

```text
allure generate allure-results --clean -o allure-report/<horodatage>
allure open allure-report/<horodatage>
```

Le dossier Allure horodate permet de conserver plusieurs generations. Le script ouvre automatiquement le rapport dans Allure.

#### 6.9.5 Traces

Les traces Playwright ne sont pas configurées. Aucun mode de capture trace par défaut n'est donc confirmé.

---

## 7. Cycle de vie et deroulement d'une execution

### 7.1 Sequence globale

```mermaid
sequenceDiagram
    participant NPM as npm/Cucumber CLI
    participant CFG as cucumber.config.js
    participant Hook as Hooks Cucumber
    participant Context as Playwright BrowserContext
    participant Step as Step Definitions
    participant Page as Page Objects
    participant Site as Site ou API
    participant Report as Reporters

    NPM->>CFG: Charge la configuration
    CFG->>NPM: Charge features, hooks et steps
    NPM->>Hook: Execute BeforeAll
    Hook->>Context: chromium.launch(headless=false)
    NPM->>Hook: Execute Before du scenario
    Hook->>Context: browser.newContext(recordVideo)
    Hook->>Context: context.newPage()
    Hook->>Page: Instancie ProductsPage, PanierPage, CheckoutPage
    NPM->>NPM: Charge le Background et le Scenario
    NPM->>Step: Execute une etape Gherkin
    Step->>Page: Appelle une action ou lit un locator
    Page->>Site: Interagit avec l'application
    Site-->>Page: Retourne l'interface ou la reponse
    Page-->>Step: Retourne le resultat
    Step->>Step: Execute les assertions
    NPM->>Hook: Execute After
    alt Scenario echoue
        Hook->>Context: Capture le screenshot
        Hook->>Context: Lit la video
        Hook->>Report: Attache screenshot/video
    end
    Hook->>Context: Ferme la page
    Hook->>Context: Ferme le contexte
    NPM->>Hook: Execute AfterAll
    Hook->>Context: Ferme Chromium
    Hook->>Report: Finalise les rapports
```

### 7.2 Detail des phases

1. **Chargement npm**
   - `npm test` execute d'abord le script `pretest`, qui supprime `allure-results`.
   - puis `cucumber-js --config cucumber.config.js`.

2. **Chargement Cucumber**
   - les fichiers correspondant à `src/features/**/*.feature` sont lus ;
   - les hooks et les steps sont chargés ;
   - TypeScript est enregistré via `ts-node/register`.

3. **Initialisation globale**
   - `BeforeAll` lance Chromium en mode visible.

4. **Initialisation du scenario**
   - `Before` crée un contexte ;
   - l'enregistrement video est activé ;
   - une page est créée ;
   - les Page Objects UI sont instanciés ;
   - le timeout de navigation est fixé à 30000 ms.

5. **Execution Gherkin**
   - les steps du `Background` puis du `Scenario` sont exécutés ;
   - chaque step appelle une action Page Object ou parse une réponse API ;
   - les assertions sont exécutées directement ou dans la Page Object.

6. **Finalisation**
   - si le scénario échoue, un screenshot est créé et attaché ;
   - la page et le contexte sont fermés ;
   - une video est attachée au rapport Cucumber ;
   - après tous les scenarios, Chromium est fermé.

7. **Generation des rapports**
   - Cucumber écrit les sorties JSON et HTML ;
   - le reporter Allure écrit dans `allure-results/`.

---

## 8. Strategie d'execution des tests

### 8.1 Execution locale

Installation :

```bash
npm install
npx playwright install
```

Exécution complete via le tag configure :

```bash
npm test
```

Le script `npm test` utilise actuellement `@delete` dans `cucumber.config.js`. Il peut donc ne pas selectionner tous les scenarios du projet.

Verification de couverture Gherkin sans execution :

```bash
npm run test:dry
```

### 8.2 Exécution par tag

Exemples réellement compatibles avec Cucumber.js et les tags présents :

```bash
npx cucumber-js --config cucumber.config.js --tags "@connexion"
npx cucumber-js --config cucumber.config.js --tags "@produit"
npx cucumber-js --config cucumber.config.js --tags "@panier"
npx cucumber-js --config cucumber.config.js --tags "@checkout"
npx cucumber-js --config cucumber.config.js --tags "@paiement"
npx cucumber-js --config cucumber.config.js --tags "@apiCompte"
```

Exemples combinés :

```bash
npx cucumber-js --config cucumber.config.js --tags "@connexionValide or @connexionInvalide"
npx cucumber-js --config cucumber.config.js --tags "@apiCompte and not @delete"
```

### 8.3 Exécution des suites

Une suite peut etre lancee avec une route explicite :

```bash
npx cucumber-js --config cucumber.config.js src/features/ui/connexion.feature
npx cucumber-js --config cucumber.config.js src/features/ui/panier.feature
npx cucumber-js --config cucumber.config.js src/features/api/compte.feature
```

Cette commande est compatible avec Cucumber.js, qui charge néanmoins aussi les chemins de la configuration.

### 8.4 Mode navigateur

Chromium est lance avec `headless: false`. Le mode headed est donc le comportement actuel.

Le framework ne fournit pas de configuration permettant de passer en headless sans modifier `src/hooks/hooks.ts`.

### 8.5 Parallelisme

Aucune option de parallelisme n'est configurée dans `cucumber.config.js`. L'exécution Cucumber reste donc soumise aux paramètres par défaut du framework sauf options CLI explicites. Aucun mécanisme de workers Playwright n'est défini.

### 8.6 Retries

Le projet ne configure aucun retry Cucumber ou Playwright. Les scenarios instables ne sont pas relances automatiquement.

### 8.7 Traces et ressources

Les mecanismes suivants sont disponibles :

- video de chaque contexte ;
- screenshot des scenarios échoués ;
- rapport Cucumber JSON ;
- rapport Cucumber HTML ;
- rapport Allure.

Les traces Playwright ne sont pas activees.

### 8.8 Generation des rapports

```bash
npm run report
```

Cette commande utilise Allure Commandline pour generer et ouvrir le rapport. Elle suppose que `allure` est disponible dans le PATH.

---

## 9. Integration CI/CD

### 9.1 Etat constaté

Aucun fichier CI/CD n'a été identifié dans le workspace. En particulier, aucun fichier `.github/workflows`, `.gitlab-ci.yml`, `azure-pipelines.yml`, `Jenkinsfile` ou équivalent n'est present.

### 9.2 Incidences

Le projet ne fournit donc pas actuellement :

- de pipeline d'execution automatique ;
- d'installation des navigateurs dans une CI ;
- de matrice de navigateurs ;
- d'exposition des rapports comme artefacts ;
- de publication automatique Allure ;
- de seuil d'echec ou de gate de qualité ;
- de planification de l'exécution ;
- de secrets CI pour les variables d'environnement.

Ces absences constituent des lacunes identifiees, mais aucun pipeline ne peut être décrit comme existant sans inventer une integration.

---

## 10. Conventions et bonnes pratiques

### 10.1 Conventions observées

#### Organisation

- separation entre features, steps, pages, hooks et API ;
- séparation UI/API dans les repertoires ;
- un dossier config distinct pour les données de paiement ;
- un objet partagé pour la fixture UI.

#### Gherkin

- scénarios écrits en français ;
- utilisation des Background pour la préparation de connexion ;
- utilisation des tags pour identifier les familles fonctionnelles ;
- separation des cas valides et invalides ;
- `Scenario Outline` associé à des tables `Examples`.

#### Page Object

- classes portant les locators comme propriétés en lecture seule ;
- méthodes async retournant `Promise<void>` pour les actions ;
- locators centralisés dans les constructeurs ;
- assertions partagées avec les step definitions ou internes aux Page Objects.

#### Configuration

- `.env` pour les credentials UI ;
- YAML pour les données de carte ;
- URL API centralisée dans `CompteAPI`.

#### Execution

- contexte Playwright indépendant par scenario ;
- screenshots et videos sur les echecs ;
- timeout Cucumber global.

### 10.2 Bonnes pratiques existantes

- utilisation de `Locator` au lieu d'accès DOM JavaScript ;
- utilisation de la waiting automatique des assertions Playwright ;
- attente implicite via les locators Playwright ;
- generation d'un email unique pour éviter les collisions API ;
- séparation des responsabilités UI/API ;
- export des données essentielles dans des fichiers de configuration.

### 10.3 Recommandations sans modification appliquée

Les éléments suivants sont des recommandations et ne sont pas actuellement implémentés :

- remplacer les XPath fragiles par des sélecteurs accessibles ;
- ajouter un fichier de test configuration Cucumber adapté à tous les tags ;
- ajouter des scripts dédiés par type de test ;
- centraliser les URLs UI/API ;
- ajouter une politique de nettoyage API commune ;
- activer le type-check complet hors `transpileOnly` ;
- ajouter du linting et du formatage ;
- ajouter des tests de verification TypeScript dans les scripts npm.

---

## 11. Points d'attention et axes d'amelioration

### 11.1 Tag par defaut potentiellement restrictif

**Constat** : `cucumber.config.js` utilise `tags: '@delete'`.  
**Risque** : `npm test` peut ne sélectionner qu'un scénario ou une partie limitée du périmètre.  
**Recommandation** : configurer un tag de suite plus adapté, supprimer le filtre par défaut ou proposer des scripts nommés pour chaque suite.

### 11.2 Absence de Playwright configuration

**Constat** : aucun fichier `playwright.config.ts` n'est present.  
**Risque** : les paramètres navigateur, les timeouts, les traces et les projets sont dispersés ou absents.  
**Recommandation** : centraliser les paramètres dans un fichier de configuration Playwright associé à un runner approprié, ou ajouter une configuration Cucumber explicite documentée.

### 11.3 Mode headed obligatoire

**Constat** : `chromium.launch({ headless: false })`.  
**Risque** : impossible d'exécuter dans des environnements CI sans display ou sans configuration graphique.  
**Recommandation** : rendre le mode configurable par variable d'environnement tout en conservant un mode par défaut adapté à la CI.

### 11.4 Absence de retry

**Constat** : aucun retry n'est configuré.  
**Risque** : les incidents temporaires peuvent faire échouer les suites sans relance.  
**Recommandation** : déterminer une politique de retry basée sur des tests historiquement instables plutôt que d'appliquer des retries à l'ensemble des scenarios.

### 11.5 Absence de parallelisme

**Constat** : aucun worker ou parallélisme n'est configuré.  
**Risque** : les temps d'exécution peuvent devenir élevés lors de l'ajout de scenarios.  
**Recommandation** : introduire l'exécution parallèle après avoir vérifié la compatibilité des données API et la capacité du site cible.

### 11.6 Isolation UI sans reutilisation

**Constat** : chaque contexte est nouveau et chaque scenario réalise ses propres connexions.  
**Risque** : les suites UI peuvent être lentes et dépendantes de l'état du serveur.  
**Recommandation** : créer une authentification de setup seulement si le système cible le permet, puis partager un `storageState` contrôlé.

### 11.7 Locators fragiles

**Constat** : certains locators reposent sur des chemins XPath ou des classes CSS.  
**Exemples** :

- `src/pages/panierPage.ts` utilise un XPath long pour le bouton d'ajout ;
- plusieurs locators utilisent des structures HTML de liste et des classes.

**Risque** : les changements de mise en page peuvent casser les tests.  
**Recommandation** : privilégier les rôles, les textes accessibles, les attributs `data-*` ou des locators propres.

### 11.8 Duplication des assertions et du flux de connexion

**Constat** : les scenarios UI utilisent plusieurs fois les mêmes étapes de connexion.  
**Risque** : modifications répétées si le parcours de connexion évolue.  
**Recommandation** : conserver les Background mais mutualiser davantage les actions communes entre step definitions et hooks.

### 11.9 Gestion de la fixture incomplete

**Constat** : `pageFixture.logoutPage` est déclaré, mais `LogOutPage` n'est pas instancié dans les hooks ni dans la propriété avec une importation correspondante.  
**Risque** : la propriété peut être inutilisable ou nécessiter une correction de typage.  
**Recommandation** : soit instancier `logoutPage` dans le `Before`, soit supprimer cette propriété si elle n'est pas utilisée.

### 11.10 TypeScript permissif

**Constat** : `ts-node.transpileOnly` est activé et `strict` est utilisé côté compilation, mais il n'existe pas de script `tsc --noEmit`.  
**Risque** : les erreurs de types peuvent ne pas être detectees avant l'exécution.  
**Recommandation** : ajouter une verification `npx tsc --noEmit` dans la validation locale et/ou la CI.

### 11.11 Nettoyage API incomplet

**Constat** : les scenarios API créent ou mettent à jour des comptes mais seul le scénario de suppression supprime explicitement un compte.  
**Risque** : accumulation de données dans l'application de test.  
**Recommandation** : ajouter un hook API de nettoyage utilisant l'identifiant créé lors du scénario.

### 11.12 Secrets

**Constat** : `.env` contient des valeurs réelles de démonstration ou de formation.  
**Risque** : divulgation accidentelle ou partage de secrets.  
**Recommandation** : fournir un `.env.example`, exclure les secrets locaux du versionnage et utiliser des variables d'environnement CI.

### 11.13 Absence de CI/CD

**Constat** : aucun pipeline n'est present.  
**Risque** : absence d'exécution automatique et de publication centralisee des preuves.  
**Recommandation** : introduire une CI minimale exécutant `npm ci`, l'installation de Chromium, un dry-run ou un tag stable, puis la génération des rapports.

### 11.14 Qualité du reporting

**Constat** : plusieurs formats sont générés, mais Allure Commandline est externe au projet.  
**Risque** : `npm run report` échoue si Allure n'est pas installé dans le PATH.  
**Recommandation** : documenter la procédure d'installation ou encapsuler le besoin dans un script d'environnement.

### 11.15 Informations non déterminées

Les informations suivantes n'ont pas pu être déterminées à partir du code :

- historique des executions ;
- niveau de maintenance des tests externes ;
- disponibilite durable du site cible ;
- horaires ou fréquences d'execution ;
- environnement CI réel ;
- stratégie officielle de gestion des tests instables ;
- valeurs réelles de toutes les variables non présentes dans les fichiers ;
- critères de qualité ou seuils de couverture des tests.

---

## 12. Conclusion

Le projet est un framework d'automatisation hybride basé sur Cucumber.js, Playwright, TypeScript et Playwright Request. Il exprime les tests UI et API sous forme de scenarios Gherkin et utilise des Page Objects pour encapsuler les interactions navigateur.

Le cycle d'exécution est organisé autour d'un navigateur Chromium unique pour la suite, d'un contexte Playwright neuf pour chaque scenario et d'un objet `pageFixture` partagé avec les step definitions. Les scenario échoués produisent des screenshots et des videos attachés aux rapports Cucumber. Les rapports disponibles sont JSON, HTML Cucumber et Allure.

Les principales forces du dispositif sont sa lisibilité Gherkin, sa séparation entre comportement, implementation technique et données de configuration, ainsi que son système de preuves visuelles. Les principales limites sont l'absence de configuration Playwright dédiée, le mode headed obligatoire, l'absence de retries et de parallelisme, la présence de locators fragiles, une configuration CI/CD inexistante et une gestion API des données de test qui peut laisser des comptes résiduels.

Une evolution proportionnée consisterait d'abord à clarifier le tag par défaut, rendre le mode navigateur configurable, améliorer les locators, centraliser davantage les variables d'environnement, ajouter un contrôle TypeScript et mettre en place une CI minimale avant d'envisager le parallelisme ou une authentification par session réutilisée.
