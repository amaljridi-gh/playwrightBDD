import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";
import 'dotenv/config';
import { config } from "../../config/configLoader";

export class CheckoutPage extends BasePage {

    //déclarer les locators
    readonly checkoutBtn: Locator;
    readonly orderReview: Locator;
    readonly totalOrder: Locator;
    readonly commentTextarea: Locator;
    readonly placeOrderBtn: Locator;
    readonly paymentPage: Locator;
    readonly nameOnCard: Locator;
    readonly cardNumber: Locator;
    readonly cvcCard: Locator;
    readonly expiryMonth: Locator;
    readonly expiryYear: Locator;
    readonly payButton: Locator;
    readonly orderPlaced: Locator;
    readonly confirmationMsg: Locator;


    constructor(page: Page) {
        super(page);
        this.checkoutBtn = this.page.locator('.btn.btn-default.check_out');
        this.orderReview = this.page.locator('[data-qa="checkout-info"]');
        this.totalOrder = this.page.locator('.cart_total_price').last();
        this.commentTextarea = this.page.locator('textarea[name="message"]');
        this.placeOrderBtn = this.page.locator('a[href="/payment"]');
        this.paymentPage = this.page.getByRole('heading', { name: 'Payment', exact: true });

        this.nameOnCard = this.page.locator('[data-qa="name-on-card"]');
        this.cardNumber = this.page.locator('[data-qa="card-number"]');
        this.cvcCard = this.page.locator('[data-qa="cvc"]');
        this.expiryMonth = this.page.locator('[data-qa="expiry-month"]');
        this.expiryYear = this.page.locator('[data-qa="expiry-year"]');

        this.payButton = this.page.locator('#submit');
        this.orderPlaced = this.page.locator('h2.title.text-center b');
        this.confirmationMsg = this.page.locator('div.col-sm-9.col-sm-offset-1 p');

    }

    // Cliquer sur Proceed To Checkout
    async proceedToCheckout(): Promise<void> {
        await this.checkoutBtn.click();
    }
    // Saisir un commentaire
    async addComment(comment: string): Promise<void> {
        await this.commentTextarea.fill(comment);
    }
    // Cliquer sur Place Order
    async clickPlaceOrder(): Promise<void> {
        await this.placeOrderBtn.click();
    }

    // Saisir les informations de la carte bancaire
    async enterCardDetails(): Promise<void> {
        await this.nameOnCard.fill(config.payment.cardName);
        await this.cardNumber.fill(config.payment.cardNumber);
        await this.cvcCard.fill(config.payment.cvc);
        await this.expiryMonth.fill(config.payment.expiryMonth);
        await this.expiryYear.fill(config.payment.expiryYear);

        /*
        await this.nameOnCard.fill(process.env.NAME_ON_CARD || "");
        await this.cardNumber.fill(process.env.CARD_NUMBER || "");
        await this.cvcCard.fill(process.env.CVC || "");
        await this.expiryMonth.fill(process.env.EXPIRY_MONTH || "");
        await this.expiryYear.fill(process.env.EXPIRY_YEAR || "");
        */
    }
    // Confirmer le paiement
    async confirmPayment(): Promise<void> {
        await this.payButton.click();
    }

}