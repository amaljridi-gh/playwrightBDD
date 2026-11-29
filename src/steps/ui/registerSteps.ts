import { Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { pageFixture } from "../../support/pageFixture";

Given('je suis sur la page d\'inscription', async function () {
    await pageFixture.registerPage.navigate();
});

When('je clique sur New User Signup', async function () {
    await expect(pageFixture.registerPage.nameInput).toBeVisible();
    await expect(pageFixture.registerPage.emailInput).toBeVisible();
});

When('je saisis le nom {string}', async function (name: string) {
    await pageFixture.registerPage.fillName(name);
});

When('je saisis l\'email {string}', async function (email: string) {
    const testEmail = email.includes("unique")
        ? email.replace("unique", `${Date.now()}`)
        : email;
    await pageFixture.registerPage.fillEmail(testEmail);
});

When('je clique sur le bouton d\'inscription', async function () {
    await pageFixture.registerPage.clickSignup();
});

Then('je devrais être redirigé vers la page d\'inscription', async function () {
    await expect(pageFixture.page).toHaveURL(/\/signup$/);
});

When('je sélectionne le titre {string}', async function (title: string) {
    expect(["Mr", "Mrs"]).toContain(title);
    await pageFixture.registerPage.selectTitle(title as "Mr" | "Mrs");
});

When('je saisis le mot de passe {string}', async function (password: string) {
    await pageFixture.registerPage.fillPassword(password);
});

When('je renseigne la date de naissance {string}, {string}, {string}', async function (day: string, month: string, year: string) {
    await pageFixture.registerPage.selectBirthDate(day, month, year);
});

When('je coche la newsletter', async function () {
    await pageFixture.registerPage.setNewsletter(true);
});

When('je coche les offres spéciales', async function () {
    await pageFixture.registerPage.setSpecialOffers(true);
});

When('je renseigne les informations personnelles {string}, {string}, {string}', async function (firstName: string, lastName: string, company: string) {
    await pageFixture.registerPage.fillFirstName(firstName);
    await pageFixture.registerPage.fillLastName(lastName);
    await pageFixture.registerPage.fillCompany(company);
});

When('je renseigne l\'adresse {string}, {string}, {string}, {string}, {string}, {string}, {string}', async function (
    address: string,
    address2: string,
    country: string,
    state: string,
    city: string,
    zipcode: string,
    mobileNumber: string
) {
    await pageFixture.registerPage.fillAddress(address);
    await pageFixture.registerPage.fillAddress2(address2);
    await pageFixture.registerPage.selectCountry(country);
    await pageFixture.registerPage.fillState(state);
    await pageFixture.registerPage.fillCity(city);
    await pageFixture.registerPage.fillZipcode(zipcode);
    await pageFixture.registerPage.fillMobileNumber(mobileNumber);
});

When('je clique sur le bouton de création du compte', async function () {
    await pageFixture.registerPage.clickCreateAccount();
});

Then('je devrais voir le message {string}', async function (message: string) {
    await expect(pageFixture.registerPage.accountCreatedText).toBeVisible();
    const actualMessage = await pageFixture.registerPage.accountCreatedText.textContent();
    expect(actualMessage?.toUpperCase()).toContain(message.toUpperCase());
});

Then('je douvrais voir le message d\'erreur du formulaire d\'inscription {string}', async function (expectedMessage: string) {
    if (expectedMessage === "Veuillez renseigner ce champ.") {
        const validationMessage = await pageFixture.registerPage.firstNameInput.evaluate(element => {
            return (element as HTMLInputElement).validationMessage;
        });
        expect(validationMessage).toContain(expectedMessage);
    } else {
        throw new Error(`Message d'erreur non pris en charge : ${expectedMessage}`);
    }
});