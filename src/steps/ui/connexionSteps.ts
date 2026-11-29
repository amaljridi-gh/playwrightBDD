import { Given, Then, When } from "@cucumber/cucumber";
import { LoginPage } from "../../pages/connexionPage";
import { pageFixture } from "../../support/pageFixture";
import { expect } from "@playwright/test";

//Déclarer une instance de la calsse LoginPage (l'instance est partagée entre toutes les étapes du scénario)
let loginPage : LoginPage;

Given('je suis sur la page de connexion', async function () {
 loginPage = new LoginPage (pageFixture.page);

 //Appel de la méthode navigate 
 await loginPage.navigate();

});

When('je saisis l\'email', async function () {
await loginPage.fillEmail();
});

When('je saisis le mot de passe', async function () {
await loginPage.fillPassword();
});

When('je clique sur le button de connexion', async function () {
await loginPage.clickLoginButton();
});

Then('je devrais être connecté avec succès et voir mon nom {string}', async function (resultatAttendu) {
  expect(await loginPage.getLoggedIn()).toContain(resultatAttendu);
});


When('je saisis l\'email invalide {string}', async function (email) {
 await loginPage.fillEmailInvalide(email);
});

When('je saisis le mot de passe invalide {string}', async function (password) {
  await loginPage.fillPasswordInvalide(password);
 
});

Then('je douvrais voir le message d\'erreur {string}', async function (erreurAttendu) {

    if (erreurAttendu === 'Veuillez renseigner ce champ.'){
        const validationMessage = await loginPage.getValidationMsg();
        expect (validationMessage).toContain(erreurAttendu);

    } else {
        await expect(loginPage.erreurMsg).toBeVisible({timeout: 10000});
        await expect(loginPage.erreurMsg).toHaveText(erreurAttendu);
    }
  
});


