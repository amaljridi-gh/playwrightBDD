import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";

export class PanierPage extends BasePage {

    //déclarer les locators
    readonly firstProduct: Locator;
    readonly btnAddToCart: Locator;
    readonly popupConfirmation: Locator;
    readonly lienViewCart: Locator;
    readonly titleCart: Locator;
    readonly cartProduct: Locator;
    readonly cartTotalPrice: Locator;
    readonly productPrice: Locator;
    readonly addToCartBtn: Locator;
    readonly productPrice2: Locator;
    readonly inputQuantity: Locator;
    readonly cartProductQty: Locator;
    readonly cartProductUnitPrice: Locator;


    constructor(page: Page) {
        super(page);
        this.firstProduct = this.page.locator('.features_items .col-sm-4').first();
        this.btnAddToCart = this.page.locator('xpath=//body[1]/section[2]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/a[1]');
        this.popupConfirmation = this.page.locator('#cartModal');
        this.lienViewCart = this.page.locator('#cartModal a[href="/view_cart"]');
        //this.titleCart = this.page.locator('.breadcrumb li.active');
        this.titleCart = this.page.getByText('Shopping Cart');
        this.cartProduct = this.page.locator('#cart_info_table tbody tr[id^="product-"]');
        this.cartTotalPrice = this.page.locator('#cart_info_table tbody tr td.cart_total p');
        this.productPrice = this.firstProduct.locator('.product-overlay h2');
        this.addToCartBtn = this.page.locator('.btn.btn-default.cart');
        this.productPrice2 = this.page.locator('.product-information span span');
        this.inputQuantity = this.page.locator('#quantity');
        this.cartProductQty = this.page.locator('#cart_info_table tbody tr td.cart_quantity');
        this.cartProductUnitPrice = this.page.locator('#cart_info_table tbody tr td.cart_price p');

    }

    // Survoler le premier produit
    async hoverFirstProduct(): Promise<void> {
        await this.firstProduct.hover();
    }
    //récupérer le prix avant ajout
    async getProductPrice(): Promise<string> {
        return await this.productPrice.textContent() ?? '';
    }

    // Ajouter le premier produit au panier
    async clickAddToCart(): Promise<void> {
        await this.btnAddToCart.click();
    }

    // Cliquer sur View Cart
    async clickViewCart(): Promise<void> {
        await this.lienViewCart.click();
    }

    // Vérifier que la page panier est affichée
    async getCartTitle(): Promise<string> {
        const titreObtenu = await this.titleCart.textContent() ?? '';
        return titreObtenu.trim();
    }

    //Vérifier le nombre de produits
    async cartProductCount(quantity: number): Promise<void> {
        await expect(this.cartProduct).toHaveCount(quantity);
    }
    //Vérifier la présence du produit
    async productInCart(): Promise<void> {
        await expect(this.cartProduct.first()).toBeVisible();
    }

    //récupérer le prix dans le panier
    async getTotalCartPrice(): Promise<string> {
        return await this.cartTotalPrice.textContent() ?? '';

    }

    // Ajouter le produit au panier à partir de la page description produit
    async clickAddToCart2(): Promise<void> {
        await this.addToCartBtn.click();
    }

    //récupérer le prix avant ajout scenario 2
    async getProductPrice2(): Promise<string> {
        return await this.productPrice2.textContent() ?? '';
    }

    // Définir la quantité sur la page description produit
    async setProductQty(quantity: number): Promise<void> {
        await this.inputQuantity.fill(String(quantity));
    }

    // Vérifier la quantité dans le panier
    async verifyCartProductQuantity(quantity: number): Promise<void> {
        await expect(this.cartProductQty).toHaveCount(quantity);
    }

    //retourner le prix produit unitaire:
    async getUnitProductPrice(): Promise<string> {
        return await this.cartProductUnitPrice.textContent() ?? '';
    }

}