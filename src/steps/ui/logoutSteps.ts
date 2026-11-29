import { Then, When } from "@cucumber/cucumber";
import { pageFixture } from "../../support/pageFixture";
import { expect } from "@playwright/test";
import { LogOutPage } from "../../pages/logoutPage";

let logoutPage: LogOutPage;
When('je clique sur le lien Logout', async function () {
   logoutPage = new LogOutPage(pageFixture.page)
   await logoutPage.clickLogout();
});

Then('je devrais être redirigé vers la page de connexion', async function () {
   await expect(pageFixture.page).toHaveURL('https://www.automationexercise.com/login');
});

