import { After, AfterAll, Before, BeforeAll, setDefaultTimeout, Status } from "@cucumber/cucumber";
import { Browser, BrowserContext, chromium } from "@playwright/test";
import { pageFixture } from "../support/pageFixture";
import { ProductsPage } from "../pages/produitsPage";
import { PanierPage } from "../pages/panierPage";
import { CheckoutPage } from "../pages/checkoutPage";
import { RegisterPage } from "../pages/register.page";
import * as fs from "fs";


let browser: Browser;
let context: BrowserContext;

// Définit le délai maximal accordé à chaque étape Cucumber.
setDefaultTimeout(60000);

BeforeAll(async function () {
    // Lance le navigateur une seule fois pour toute la suite de tests.
    browser = await chromium.launch({ headless: false });
    console.log("Navigateur lancé");
})


Before(async function () {
    // Chaque scénario dispose d'un contexte isolé et d'une vidéo distincte.
    context = await browser.newContext({
        recordVideo: {
           dir: './rapports/videos/',
           size: {width: 1280, height: 720}
        }
    });

    // Initialise la page et les page objects utilisés par les step definitions.
    pageFixture.page = await context.newPage();
    pageFixture.page.setDefaultNavigationTimeout(30000);
    pageFixture.productsPage = new ProductsPage(pageFixture.page);
    pageFixture.panierPage = new PanierPage(pageFixture.page);
    pageFixture.checkoutPage = new CheckoutPage(pageFixture.page);
    pageFixture.registerPage = new RegisterPage(pageFixture.page);
})

After(async function ({ pickle, result }) {
    // Capture l'état de l'application uniquement lorsqu'un scénario échoue.
    if (result?.status === Status.FAILED) {
        const img = await pageFixture.page.screenshot({
            path: `./rapports/screenshots/${pickle.name}.png`,
            type: 'png'
        });

        await this.attach(img, 'image/png');
    }

    // Libère les ressources du scénario avant de passer au suivant.
    await pageFixture.page.close();
    await context.close();

    // Joint la vidéo à Cucumber pour faciliter le diagnostic des échecs.
    const videoPath = await pageFixture.page.video()?.path();
    if (result?.status === Status.FAILED && videoPath){
        const video = fs.readFileSync(videoPath);
        await this.attach(video, 'video/webm');
    }
})

AfterAll(async function () {
    // Ferme Chromium une fois tous les scénarios terminés.
    await browser.close();
})

//test github action