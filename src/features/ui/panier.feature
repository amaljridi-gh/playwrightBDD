@panier
Feature: Gestion du panier
En tant qu'utilisateur je veux pouvoir ajouter des produits à mon panier.

  Background:
    Given je suis sur la page de connexion
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le button de connexion
    Then je devrais être connecté avec succès et voir mon nom "Logged in as"
    When je clique sur le bouton products

  @ajouterPanier
  Scenario: ajouter un produit au panier depuis la liste des produits
    When je survole le premier produit
    And je clique sur le bouton Add to cart du premier produit
    Then un popup de confirmation d'ajout devrait s'afficher
    When je clique sur le lien View Cart
    Then je vérifie la page panier
    And mon panier devrait contenir 1 produit
    And je devrais voir le produit dans le panier
    And le panier devrait afficher un prix valide
    When je clique sur le lien Logout
    Then je devrais être redirigé vers la page de connexion

  @ajouterProduitPanier
  Scenario: ajouter un produit au panier depuis la page description produit
    When je clique sur le premier produit
    Then je devrais voir le nom du produit
    And je devrais voir le prix du produit
    And je devrais voir la description du produit
    And je clique sur le bouton Add to cart
    Then un popup de confirmation d'ajout devrait s'afficher
    When je clique sur le lien View Cart
    Then je vérifie la page panier
    And mon panier devrait contenir 1 produit
    And je devrais voir le produit dans le panier
    And le panier devrait afficher un prix conforme
    When je clique sur le lien Logout
    Then je devrais être redirigé vers la page de connexion

  @ajouterQuantitéPanier
  Scenario: Ajouter un produit au panier avec une quantité spécifique
    When je clique sur le premier produit
    Then je devrais voir le nom du produit
    And je devrais voir le prix du produit
    And je devrais voir la description du produit
    When je définis la quantité du produit à 3
    And je clique sur le bouton Add to cart
    Then un popup de confirmation d'ajout devrait s'afficher
    When je clique sur le lien View Cart
    Then je vérifie la page panier
    And je devrais voir le produit dans le panier
    And mon panier devrait contenir une quantité de 3 pour ce produit
    And le prix total du produit devrait être égal au prix unitaire multiplié par 3
    When je clique sur le lien Logout
    Then je devrais être redirigé vers la page de connexion

  
    
