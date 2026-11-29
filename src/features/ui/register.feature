@inscription
Feature: Inscription Utilisateur
en tant qu'un nouvel utilisateur, je souhaite créer un compte sur l'application.

  Background:
    Given je suis sur la page d'inscription

  @inscriptionValide
  Scenario: inscription réussie d'un nouvel utilisateur.
    When je clique sur New User Signup
    And je saisis le nom "Amal Test"
    And je saisis l'email "amal.register.unique@example.com"
    And je clique sur le bouton d'inscription
    Then je devrais être redirigé vers la page d'inscription
    When je sélectionne le titre "Mr"
    And je saisis le mot de passe "Test2026!"
    And je renseigne la date de naissance "22", "November", "1995"
    And je coche la newsletter
    And je coche les offres spéciales
    And je renseigne les informations personnelles "Amal", "Test", "Formation"
    And je renseigne l'adresse "10 Rue de Test", "Bâtiment A", "India", "Tunis", "Tunis", "1000", "20123456"
    And je clique sur le bouton de création du compte
    Then je devrais voir le message "ACCOUNT CREATED!"

  @champsObligatoires
  Scenario: vérification des champs obligatoires.
    When je clique sur New User Signup
    And je saisis le nom "Amal Test"
    And je saisis l'email "amal.register.unique@example.com"
    And je clique sur le bouton d'inscription
    When je sélectionne le titre "Mr"
    And je saisis le mot de passe "Test2026!"
    And je renseigne la date de naissance "22", "November", "1995"
    And je clique sur le bouton de création du compte
    Then je douvrais voir le message d'erreur du formulaire d'inscription "Veuillez renseigner ce champ."
