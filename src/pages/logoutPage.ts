import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";

export class LogOutPage extends BasePage {

    //déclarer les locators
    readonly logoutLink: Locator;
    readonly loginTitle: Locator;


    constructor(page: Page) {
        super(page);
        this.logoutLink = this.page.locator('a[href="/logout"]');
        this.loginTitle = this.page.locator('.login-form');

    }

   async clickLogout(): Promise<void> {
        await this.logoutLink.click();
    }

}