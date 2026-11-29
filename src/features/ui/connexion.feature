@connexion
Feature: Authentification Utilisateur
en tant qu'un utilisateur enregistré dans l'application, je souhaite me connecter sur l'application.

  Background:
    Given je suis sur la page de connexion

  @connexionValide
  Scenario: connexion avec des identifiants valides.
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le button de connexion
    Then je devrais être connecté avec succès et voir mon nom "Logged in as"
    When je clique sur le lien Logout
    Then je devrais être redirigé vers la page de connexion

  @connexionInvalide
  Scenario Outline: connexion échouée avec des identifiants invalides.
    When je saisis l'email invalide "<mail>"
    And je saisis le mot de passe invalide "<password>"
    And je clique sur le button de connexion
    Then je douvrais voir le message d'erreur "<erreurAttendu>"

    Examples:
      | mail                  | password | erreurAttendu                        |
      | bhamza.amal@gmail.com | Test     | Your email or password is incorrect! |
      | test@gmail.com        | testqa   | Your email or password is incorrect! |
      |                       |          | Veuillez renseigner ce champ.        |
