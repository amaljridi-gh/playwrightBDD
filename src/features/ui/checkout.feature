@checkout
Feature: process de commande
En tant qu'un utilisateur connecté je souhaite finaliser ma commande.

  Background:
#Authentification:
    Given je suis sur la page de connexion
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le button de connexion
    Then je devrais être connecté avec succès et voir mon nom "Logged in as"
    When je clique sur le bouton products
#Ajout produit au panier:
    When je survole le premier produit
    And je clique sur le bouton Add to cart du premier produit
    Then un popup de confirmation d'ajout devrait s'afficher
    When je clique sur le lien View Cart
    Then je vérifie la page panier
    And mon panier devrait contenir 1 produit
    And je devrais voir le produit dans le panier
    And le panier devrait afficher un prix valide

  @paiement
  Scenario: parcours du checkout
#proceed to checkout
    When je clique sur le bouton Proceed To Checkout
    Then je devrais voir le récap de ma commande
    Then je devrais voir le total de la commande finale
#place order
    When je saisis le commentaire "commande de test"
    And je clique sur le bouton Place Order
#paiement
    Then je devrais être sur la page de paiement
    When je saisis les informations de ma carte bancaire
    And je confirme le paiement
#confirmation de paiement
    Then je devrais voir la confirmation de commande
    And le message de confirmation devrait contenir "Congratulations!"
    When je clique sur le lien Logout
    Then je devrais être redirigé vers la page de connexion
