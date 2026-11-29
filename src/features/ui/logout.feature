@logout
Feature: Logout 
En tant qu'utilisateur je veux pouvoir me déconnecter de mon compte.

  Background:
    Given je suis sur la page de connexion
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le button de connexion
    Then je devrais être connecté avec succès et voir mon nom "Logged in as"

  @deconnection
  Scenario: Se deconnecter de son compte
    When je clique sur le lien Logout
    Then je devrais être redirigé vers la page de connexion
 
