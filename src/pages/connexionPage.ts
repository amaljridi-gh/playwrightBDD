import { Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";
import 'dotenv/config';

export class LoginPage extends BasePage {

    //déclarer les locators (elements web):
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly loggedInText: Locator;
    readonly erreurMsg: Locator;
    

    constructor(page: Page) {
        super (page);
        this.emailInput = this.page.locator('[data-qa="login-email"]');
        this.passwordInput = this.page.locator('[data-qa="login-password"]');
        this.loginButton = this.page.locator('[data-qa="login-button"]');
        this.loggedInText = this.page.locator('li').filter({hasText: 'Logged in as' });
        this.erreurMsg = this.page.locator('form[action="/login"] p');
       
    }

    //définition des méthodes:
    async navigate(): Promise<void> {
        await this.page.goto(process.env.BASE_URL || "" )
        this.acceptCookies();

    }

async fillEmail (): Promise<void> {
    await this.emailInput.fill(process.env.TEST_USER_EMAIL || "");

 }
async fillPassword (): Promise<void> {
    await this.passwordInput.fill(process.env.TEST_USER_PASSWORD || "");

 }

 async fillEmailInvalide (email:string): Promise<void> {
    await this.emailInput.fill(email);

 }
async fillPasswordInvalide (password: string): Promise<void> {
    await this.passwordInput.fill(password);

 }

 async clickLoginButton (): Promise<void> {
    await this.loginButton.click();

 }
 async getLoggedIn (): Promise<string> {
    const textObtenu = await this.loggedInText.textContent() ?? '';
    return (textObtenu).trim();
}

async getValidationMsg(): Promise<string> {
return await this.emailInput.evaluate(el => {
    return(el as HTMLInputElement).validationMessage;
})
}
}