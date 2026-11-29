import { Then, When } from "@cucumber/cucumber";
import { PanierPage } from "../../pages/panierPage";
import { pageFixture } from "../../support/pageFixture";
import { expect } from "@playwright/test";


//scenario 1: 
When('je survole le premier produit', async function () {
    await pageFixture.panierPage.hoverFirstProduct();
    this.prixProduit = await pageFixture.panierPage.getProductPrice();
});

When('je clique sur le bouton Add to cart du premier produit', async function () {
    await pageFixture.panierPage.clickAddToCart();
});

Then('un popup de confirmation d\'ajout devrait s\'afficher', async function () {
    await expect(pageFixture.panierPage.popupConfirmation).toBeVisible();
});

When('je clique sur le lien View Cart', async function () {
    await pageFixture.panierPage.clickViewCart();
});

Then('je vérifie la page panier', async function () {
    const title = await pageFixture.panierPage.getCartTitle();
    await expect(title).toContain('Shopping Cart');
});

Then('mon panier devrait contenir {int} produit', async function (quantity: number) {
    await pageFixture.panierPage.cartProductCount(quantity);
});


Then('je devrais voir le produit dans le panier', async function () {
    await pageFixture.panierPage.productInCart();
});

Then('le panier devrait afficher un prix valide', async function () {
    expect(await pageFixture.panierPage.getTotalCartPrice()).toContain(this.prixProduit);
});

//scenario 2:
Then('je clique sur le bouton Add to cart', async function () {
    await pageFixture.panierPage.clickAddToCart2();

});

Then('le panier devrait afficher un prix conforme', async function () {
    expect(await pageFixture.panierPage.getTotalCartPrice()).toContain(this.prixProduit2);
    
});

//scenario 3:
When('je définis la quantité du produit à {int}', async function (quantity: number) {

    await pageFixture.panierPage.setProductQty(quantity);
});

Then('mon panier devrait contenir une quantité de {int} pour ce produit', async function (quantity: number) {
    const qty = Number((await pageFixture.panierPage.cartProductQty.textContent())?.trim());
    expect(qty).toBe(quantity);
});

Then('le prix total du produit devrait être égal au prix unitaire multiplié par {int}', async function (quantity: number) {
    const prixUnitText = await pageFixture.panierPage.getUnitProductPrice(); //RS.500
    const prixTotalText = await pageFixture.panierPage.getTotalCartPrice(); // RS.1500

    const extractPrice = (text: string) => {
        return Number(text.replace('RS.', '').trim());
    }
    const prixUnitaire = extractPrice(prixUnitText);
    const prixTotal = extractPrice(prixTotalText);

    expect(prixTotal).toBe(prixUnitaire * quantity);

});

