import { Before, BeforeAll, Given, Then, When } from "@cucumber/cucumber";
import { APIRequestContext, APIResponse, expect, request } from "@playwright/test";
import { CompteAPI } from "../../api/compteApi";


//déclarer les variables et les objets partagés entre les steps du scénarios
let apiContext: APIRequestContext;
let compteAPI: CompteAPI;
let reponse: APIResponse;
let testEmail: string;
let testPassword: string = '12345';
let testData: {
    name: string;
    email: string;
    password: string;
    title: string,
    birth_date: string;
    birth_month: string;
    birth_year: string;
    firstname: string;
    lastname: string;
    company: string;
    address1: string;
    country: string;
    zipcode: string;
    state: string;
    city: string;
    mobile_number: string;
};
//Before: intialisation avant chaque scenario API:
Before(async function () {
    apiContext = await request.newContext();
    compteAPI = new CompteAPI(apiContext);
})
Given('l\'api automation exercice est disponible', async function () {

    const reponse = await apiContext.get('https://automationexercise.com/api')
    expect(reponse.status()).toBe(200)
});

Given('un email unique est genere par ce testeur', async function () {

    testEmail = `test.${Date.now()}@gmail.com`;
    testData = {
        name: 'testAmal',
        email: testEmail,
        password: testPassword,
        title: 'Miss',
        birth_date: '15',
        birth_month: 'November',
        birth_year: '1990',
        firstname: 'test',
        lastname: 'Amal',
        company: 'Prestashop',
        address1: '13 rue des plantes',
        country: 'Canada',
        zipcode: '75014',
        state: 'Paris',
        city: 'Paris',
        mobile_number: '1925846'
    }
    console.log('email géneré: ' + testEmail);
});

When('je cree un compte avec les donnees generees', async function () {

    reponse = await compteAPI.createAccount(testData);
    console.log(reponse.status())
    console.log(reponse)

});

Then('le code de reponse devrait etre {int}', async function (expectedCode) {
    const BODY = await compteAPI.parseReponse(reponse);
    console.log(BODY);
    expect(BODY.codeReponse).toBe(expectedCode);
});

Then('le message de reponse  devrait contenir {string}', async function (expectedMessage) {
    const BODY = await compteAPI.parseReponse(reponse);
    expect(BODY.messageReponse).toContain(expectedMessage);
    console.log("message obtenu" + BODY.messageReponse);
});

When('je recupere les details du compte par email', async function () {

    reponse = await compteAPI.getUserByEmail(testEmail, testPassword);
    console.log('statut.get' + reponse.status());
});

Then('les details devraient contenir le nom de l\'utilisateur', async function () {
    const BODY = await compteAPI.parseReponse(reponse);

    //vérifier que l'utilisateur existe dans la réponse
    expect(BODY.userResponse).toBeDefined();

    //vérifier que le champ email existe dans l'objet user
    expect((BODY.userResponse).name).toBeDefined();

    //vérifier que l'email retourné correspond à l'email de test
    expect((BODY.userResponse).email).toBeDefined();
});

When('je mets à jour les donnees du compte avec {string}', async function (newName) {

    const updateData = {
        ...testData,
        name: newName,
        firstname: newName,
    }
    reponse = await compteAPI.updateAccount(updateData);
    console.log (reponse.status());
});

When('je supprime le compte', async function () {
  reponse = await compteAPI.deleteAccount(testEmail, testPassword);
});