# Formation Playwright BDD

Projet d'automatisation de tests web et API base sur Playwright, Cucumber et TypeScript. Les tests couvrent les parcours utilisateurs et les operations CRUD du compte sur le site `Automation Exercise`.

## Technologies

- Node.js et npm
- TypeScript
- Playwright
- Cucumber.js
- Allure Reports
- dotenv
- YAML

## Fonctionnalites testees

### Interface utilisateur

- Connexion valide et invalide
- Consultation et recherche de produits
- Consultation du detail d'un produit
- Ajout d'un produit au panier
- Modification de la quantite d'un produit
- Parcours de commande et paiement
- Deconnexion

Les scenarios UI sont definis dans `src/features/ui/`.

### API

- Creation d'un compte
- Consultation d'un compte
- Mise a jour d'un compte
- Suppression d'un compte

Les scenarios API sont definis dans `src/features/api/compte.feature`.

## Architecture

```text
src/
  features/       Scenarios Gherkin UI et API
  hooks/          Cycle de vie Cucumber et Playwright
  pages/          Page Objects et locators
  steps/          Definitions des etapes Gherkin
  api/            Client HTTP pour les operations sur les comptes
  support/        Etat partage entre les hooks et les step definitions
config/           Configuration YAML
scripts/          Generation du rapport Allure
rapports/         Resultats JSON, HTML, screenshots et videos
allure-results/   Resultats bruts Allure
allure-report/    Rapports Allure generes
```

Le pattern Page Object encapsule les locators et les actions Playwright. `src/support/pageFixture.ts` partage la page courante et les pages instanciees avec les step definitions. Les hooks de `src/hooks/hooks.ts` creent un contexte isole pour chaque scenario, enregistrent une video et capturent un screenshot en cas d'echec.

## Prerequis

- Node.js 18 ou une version plus recente
- npm
- Allure Commandline pour generer le rapport Allure

Verifier Allure avec :

```bash
allure --version
```

## Installation

Installer les dependances :

```bash
npm install
```

Installer les navigateurs Playwright si necessaire :

```bash
npx playwright install
```

## Configuration

Créer un fichier `.env` a la racine du projet :

```env
BASE_URL=https://www.automationexercise.com/login
TEST_USER_EMAIL=adresse@example.com
TEST_USER_PASSWORD=mot_de_passe
```

- `BASE_URL` doit pointer vers la page de connexion.
- `TEST_USER_EMAIL` et `TEST_USER_PASSWORD` doivent correspondre a un compte valide sur le site de test.

Les informations de carte utilisees par le checkout sont chargees depuis `config/config.yaml` par `config/configLoader.ts`. Les valeurs presentes dans ce fichier sont des donnees de test et ne doivent jamais etre remplacees par de vraies informations bancaires.

Ne pas commiter de credentials reels dans `.env` ou `config/config.yaml`.

## Execution des tests

Verifier les scenarios sans les executer :

```bash
npm run test:dry
```

Executer les tests :

```bash
npm test
```

La configuration Cucumber est definie dans `cucumber.config.js`. Elle charge automatiquement :

- Les fonctionnalites dans `src/features/**/*.feature`
- Les hooks depuis `src/hooks/hooks.ts`
- Les step definitions depuis `src/steps/**/*.ts`
- TypeScript via `ts-node/register`

Par defaut, `cucumber.config.js` selectionne le tag `@delete`. Pour executer les autres scenarios, utilisez une option Cucumber avec un tag different :

```bash
npx cucumber-js --config cucumber.config.js --tags "@connexion"
npx cucumber-js --config cucumber.config.js --tags "@panier"
npx cucumber-js --config cucumber.config.js --tags "@paiement"
npx cucumber-js --config cucumber.config.js --tags "@apiCompte"
```

Plusieurs tags peuvent etre combines :

```bash
npx cucumber-js --config cucumber.config.js --tags "@connexion or @panier"
npx cucumber-js --config cucumber.config.js --tags "@apiCompte and not @delete"
```

## Rapports

L'execution genere plusieurs sorties :

- Rapport JSON : `rapports/cucumber-report.json`
- Rapport HTML Cucumber : `rapports/cucumber-report.html`
- Resultats Allure : `allure-results/`
- Videos des scenarios : `rapports/videos/`
- Screenshots des scenarios echoues : `rapports/screenshots/`

Pour nettoyer les anciens resultats Allure :

```bash
npm run clean
```

Pour generer et ouvrir un rapport Allure date :

```bash
npm run report
```

Le rapport est genere dans un dossier horodate sous `allure-report/`.

## VS Code

Le dossier `.vscode` configure :

- La detection des fichiers Gherkin
- L'association avec les step definitions
- La navigation entre les etapes Gherkin et les fonctions TypeScript
- Une extension d'autocompletion Cucumber recommandee

Installer l'extension recommande dans VS Code, puis utiliser **Developer: Reload Window** pour recharger la configuration.

## Ajouter un test

1. Ajouter une fonctionnalite ou un Scenario dans `src/features/`.
2. Creer ou reutiliser une methode dans le Page Object correspondant.
3. Implementer l'etape dans `src/steps/ui/` ou `src/steps/api/`.
4. Executer un `dry-run` pour verifier l'association des etapes.
5. Executer le tag concerne.
