import { Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";

export class ProductsPage extends BasePage {

    //déclarer les locators
    readonly btnProduct: Locator;
    readonly productList: Locator;
    readonly productItem: Locator;
    readonly searchInput: Locator;
    readonly searchBtn: Locator;
    readonly productDetailsBtn: Locator;
    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly productDesc: Locator;

    constructor(page: Page) {
        super(page);
        this.btnProduct = this.page.locator('a[href="/products"]');
        this.productList = this.page.locator('.features_items');
        this.productItem = this.page.locator('.features_items .col-sm-4');
        this.searchInput = this.page.locator('#search_product');
        this.searchBtn = this.page.locator('#submit_search');
        this.productDetailsBtn = this.page.locator('a[href="/product_details/1"]');
        this.productName = this.page.locator('.product-information h2');
        this.productPrice = this.page.locator('.product-information span span');
        this.productDesc = this.page.locator('.product-information p').nth(1);
        

    }

    async clicBtnProduct(): Promise<void> {
        await this.btnProduct.click();
    }

    async getProductCount(): Promise<number> {
        return await this.productItem.count();
    }

    async searchProduct(nomProduit: string): Promise<void> {
        await this.searchInput.fill(nomProduit);
        await this.searchBtn.click();
    }

    async getSearchResultText(): Promise<string[]> {

        const count = await this.productItem.count();
        const nomProduits: string[] = [];
        for (let i = 0; i < count; i++) {
            const text = await this.productItem.nth(i).locator('.productinfo p').textContent() ?? '';
            nomProduits.push(text.toLocaleLowerCase().trim());
        }
        return nomProduits;

    }
    async clickFirstProductDetailBtn(): Promise<void> {
        await this.productDetailsBtn.click();
    }
    
    async getProductName(): Promise<string> {
        return await this.productName.textContent() ?? '';
    }
    async getProductPrice(): Promise<string> {
        return await this.productPrice.textContent() ?? '';
    }
    async getProductDesc(): Promise<string> {
        return await this.productDesc.textContent() ?? '';
    }
 
}