import { Then, When } from "@cucumber/cucumber";
import { pageFixture } from "../../support/pageFixture";
import { expect } from "@playwright/test";

When('je clique sur le bouton Proceed To Checkout', async function () {
    await pageFixture.checkoutPage.proceedToCheckout();
});

Then('je devrais voir le récap de ma commande', async function () {
    await expect(pageFixture.checkoutPage.orderReview).toBeVisible();
});

Then('je devrais voir le total de la commande finale', async function () {
    await expect(pageFixture.checkoutPage.totalOrder).toBeVisible();
});

When('je saisis le commentaire {string}', async function (comment) {
    await pageFixture.checkoutPage.addComment(comment);
});

When('je clique sur le bouton Place Order', async function () {
    await pageFixture.checkoutPage.clickPlaceOrder();
});

Then('je devrais être sur la page de paiement', async function () {
    await expect(pageFixture.checkoutPage.paymentPage).toBeVisible();
});

When('je saisis les informations de ma carte bancaire', async function () {
    await pageFixture.checkoutPage.enterCardDetails();
});

When('je confirme le paiement', async function () {
    await pageFixture.checkoutPage.confirmPayment();
});

Then('je devrais voir la confirmation de commande', async function () {
   await expect(pageFixture.checkoutPage.orderPlaced).toBeVisible();
});

Then('le message de confirmation devrait contenir {string}', async function (string) {
    await expect(pageFixture.checkoutPage.confirmationMsg).toBeVisible();
});