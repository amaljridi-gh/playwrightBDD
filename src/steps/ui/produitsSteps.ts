import { Then, When, } from "@cucumber/cucumber";
import { pageFixture } from "../../support/pageFixture";
import { expect } from "@playwright/test";



When('je clique sur le bouton products', async function () {

    await pageFixture.productsPage.clicBtnProduct();
});

//scenario 1:
Then('je devrais voir la liste des produits', async function () {
    expect(pageFixture.productsPage.productList).toBeVisible()
});

Then('le nombre de produits affichés devraient être supérieur à {int}', async function (count: number) {
    expect(await pageFixture.productsPage.getProductCount()).toBeGreaterThan(count)
});

//scenario 2:
When('je recherche le produit {string}', async function (nomProduit) {

    await pageFixture.productsPage.searchProduct(nomProduit);

});

Then('je devrais voir un résultat de recherche', async function () {

    await expect(pageFixture.productsPage.productItem.first()).toBeVisible();

});

Then('chaque résultat devrait contenir le mot {string}', async function (textAttendu) {

    const tabObtenu = await pageFixture.productsPage.getSearchResultText();
    for (const textObtenu of tabObtenu) {
        console.log(textObtenu);
        expect(textObtenu).toContain(textAttendu.toLocaleLowerCase());
    }
});

//scenario 3: 
When('je clique sur le premier produit', async function () {
    await pageFixture.productsPage.clickFirstProductDetailBtn();

});

Then('je devrais voir le nom du produit', async function () {
    const name = await pageFixture.productsPage.getProductName();
    expect(name.length).toBeGreaterThan(0);
});

Then('je devrais voir le prix du produit', async function () {
    expect(await pageFixture.productsPage.getProductPrice()).toContain('Rs.');
    
});

Then('je devrais voir la description du produit', async function () {
    expect(await pageFixture.productsPage.getProductDesc()).toContain('Availability:');
});