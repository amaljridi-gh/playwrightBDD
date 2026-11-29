import { Locator, Page } from "@playwright/test";

export class RegisterPage {
    private readonly page: Page;

    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly signupButton: Locator;
    readonly mrRadio: Locator;
    readonly mrsRadio: Locator;
    readonly passwordInput: Locator;
    readonly birthDaySelect: Locator;
    readonly birthMonthSelect: Locator;
    readonly birthYearSelect: Locator;
    readonly newsletterCheckbox: Locator;
    readonly specialOffersCheckbox: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly companyInput: Locator;
    readonly addressInput: Locator;
    readonly address2Input: Locator;
    readonly countrySelect: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly zipcodeInput: Locator;
    readonly mobileNumberInput: Locator;
    readonly createAccountButton: Locator;
    readonly accountCreatedText: Locator;

    constructor(page: Page) {
        this.page = page;
        this.nameInput = this.page.locator('[data-qa="signup-name"]');
        this.emailInput = this.page.locator('[data-qa="signup-email"]');
        this.signupButton = this.page.locator('[data-qa="signup-button"]');
        this.mrRadio = this.page.locator('input[name="title"][value="Mr"]');
        this.mrsRadio = this.page.locator('input[name="title"][value="Mrs"]');
        this.passwordInput = this.page.locator('[data-qa="password"]');
        this.birthDaySelect = this.page.locator('[data-qa="days"]');
        this.birthMonthSelect = this.page.locator('[data-qa="months"]');
        this.birthYearSelect = this.page.locator('[data-qa="years"]');
        this.newsletterCheckbox = this.page.locator('#newsletter');
        this.specialOffersCheckbox = this.page.locator('#optin');
        this.firstNameInput = this.page.locator('[data-qa="first_name"]');
        this.lastNameInput = this.page.locator('[data-qa="last_name"]');
        this.companyInput = this.page.locator('[data-qa="company"]');
        this.addressInput = this.page.locator('[data-qa="address"]');
        this.address2Input = this.page.locator('[data-qa="address2"]');
        this.countrySelect = this.page.locator('[data-qa="country"]');
        this.stateInput = this.page.locator('[data-qa="state"]');
        this.cityInput = this.page.locator('[data-qa="city"]');
        this.zipcodeInput = this.page.locator('[data-qa="zipcode"]');
        this.mobileNumberInput = this.page.locator('[data-qa="mobile_number"]');
        this.createAccountButton = this.page.locator('[data-qa="create-account"]');
        this.accountCreatedText = this.page.locator('h2').filter({ hasText: "Account Created!" });
    }

    // Accéder à la page de connexion pour afficher le formulaire d'inscription.
    async navigate(): Promise<void> {
        await this.page.goto("https://automationexercise.com/login");
        await this.acceptCookiePopup();
    }

    // Saisir le nom dans le formulaire d'inscription.
    async fillName(name: string): Promise<void> {
        await this.nameInput.fill(name);
    }

    // Saisir l'adresse e-mail dans le formulaire d'inscription.
    async fillEmail(email: string): Promise<void> {
        await this.emailInput.fill(email);
    }

    // Cliquer sur le bouton d'inscription.
    async clickSignup(): Promise<void> {
        await this.signupButton.click({ force: true });
        await this.page.waitForURL(/\/signup(?:[?#]|$)/, { timeout: 30000 });
    }

    // Sélectionner le titre du compte.
    async selectTitle(title: "Mr" | "Mrs"): Promise<void> {
        if (title === "Mr") {
            await this.mrRadio.waitFor({ state: "visible", timeout: 30000 });
            await this.mrRadio.check();
        } else {
            await this.mrsRadio.waitFor({ state: "visible", timeout: 30000 });
            await this.mrsRadio.check();
        }
    }

    // Renseigner le mot de passe du compte.
    async fillPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    // Sélectionner la date de naissance.
    async selectBirthDate(day: string, month: string, year: string): Promise<void> {
        await this.birthDaySelect.selectOption(day);
        await this.birthMonthSelect.selectOption(month);
        await this.birthYearSelect.selectOption(year);
    }

    // Activer ou désactiver l'inscription à la newsletter.
    async setNewsletter(enabled: boolean): Promise<void> {
        if (enabled) {
            await this.newsletterCheckbox.check();
        } else {
            await this.newsletterCheckbox.uncheck();
        }
    }

    // Activer ou désactiver les offres spéciales.
    async setSpecialOffers(enabled: boolean): Promise<void> {
        if (enabled) {
            await this.specialOffersCheckbox.check();
        } else {
            await this.specialOffersCheckbox.uncheck();
        }
    }

    // Renseigner les informations personnelles obligatoires.
    async fillFirstName(firstName: string): Promise<void> {
        await this.firstNameInput.fill(firstName);
    }

    // Renseigner le nom de famille.
    async fillLastName(lastName: string): Promise<void> {
        await this.lastNameInput.fill(lastName);
    }

    // Renseigner le nom de l'entreprise.
    async fillCompany(company: string): Promise<void> {
        await this.companyInput.fill(company);
    }

    // Renseigner la première adresse.
    async fillAddress(address: string): Promise<void> {
        await this.addressInput.fill(address);
    }

    // Renseigner la deuxième adresse.
    async fillAddress2(address2: string): Promise<void> {
        await this.address2Input.fill(address2);
    }

    // Sélectionner le pays.
    async selectCountry(country: string): Promise<void> {
        await this.countrySelect.selectOption(country);
    }

    // Renseigner l'état.
    async fillState(state: string): Promise<void> {
        await this.stateInput.fill(state);
    }

    // Renseigner la ville.
    async fillCity(city: string): Promise<void> {
        await this.cityInput.fill(city);
    }

    // Renseigner le code postal.
    async fillZipcode(zipcode: string): Promise<void> {
        await this.zipcodeInput.fill(zipcode);
    }

    // Renseigner le numéro de téléphone.
    async fillMobileNumber(mobileNumber: string): Promise<void> {
        await this.mobileNumberInput.fill(mobileNumber);
    }

    // Renseigner les informations du compte.
    async fillAccountInformation(
        title: "Mr" | "Mrs",
        password: string,
        day: string,
        month: string,
        year: string,
        newsletter: boolean,
        specialOffers: boolean
    ): Promise<void> {
        await this.selectTitle(title);
        await this.fillPassword(password);
        await this.selectBirthDate(day, month, year);
        await this.setNewsletter(newsletter);
        await this.setSpecialOffers(specialOffers);
    }

    // Renseigner les informations personnelles et l'adresse.
    async fillAddressInformation(
        firstName: string,
        lastName: string,
        company: string,
        address: string,
        address2: string,
        country: string,
        state: string,
        city: string,
        zipcode: string,
        mobileNumber: string
    ): Promise<void> {
        await this.fillFirstName(firstName);
        await this.fillLastName(lastName);
        await this.fillCompany(company);
        await this.fillAddress(address);
        await this.fillAddress2(address2);
        await this.selectCountry(country);
        await this.fillState(state);
        await this.fillCity(city);
        await this.fillZipcode(zipcode);
        await this.fillMobileNumber(mobileNumber);
    }

    // Cliquer sur le bouton de création du compte.
    async clickCreateAccount(): Promise<void> {
        await this.createAccountButton.click();
    }

    // Vérifier que la création du compte a réussi.
    async isAccountCreated(): Promise<boolean> {
        return await this.accountCreatedText.isVisible();
    }

    // Accepter la fenêtre contextuelle des cookies si elle est présente.
    async acceptCookiePopup(): Promise<void> {
        try {
            await this.page.locator('button[aria-label="Autoriser"]').click({ timeout: 2000 });
        } catch {
            console.log("Pop-up des cookies absente");
        }
    }
}
