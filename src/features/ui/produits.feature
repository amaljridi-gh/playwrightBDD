@produit
Feature: gestion des produits
En tant qu'utilisateur je veux pouvoir consulter la liste des produits afin de trouver un article qui m'intérese.

  Background:
    Given je suis sur la page de connexion
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le button de connexion
    Then je devrais être connecté avec succès et voir mon nom "Logged in as"
    When je clique sur le bouton products

  @afficherListe
  Scenario: afficher la liste des produits
    Then je devrais voir la liste des produits
    And le nombre de produits affichés devraient être supérieur à 0
    When je clique sur le lien Logout
    Then je devrais être redirigé vers la page de connexion

  @rechercheProduit
  Scenario Outline: recherche d'un produit par nom
    When je recherche le produit "<nomProduit>"
    Then je devrais voir un résultat de recherche
    And chaque résultat devrait contenir le mot "<nomProduit>"
    When je clique sur le lien Logout
    Then je devrais être redirigé vers la page de connexion

    Examples:
      | nomProduit |
      | Blue       |

  @afficherProduit
  Scenario: affichage du détail d'un produit
    When je clique sur le premier produit
    Then je devrais voir le nom du produit
    And je devrais voir le prix du produit
    And je devrais voir la description du produit
    When je clique sur le lien Logout
    Then je devrais être redirigé vers la page de connexion
