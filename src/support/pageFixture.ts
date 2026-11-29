
import { Page } from "@playwright/test";
import { ProductsPage } from "../pages/produitsPage";
import { PanierPage } from "../pages/panierPage";
import { CheckoutPage } from "../pages/checkoutPage";
import { RegisterPage } from "../pages/register.page";
export const pageFixture = {
// @ts-ignore
  page: undefined as Page,
  // @ts-ignore
  productsPage: undefined as ProductsPage,
 // @ts-ignore
  panierPage: undefined as PanierPage,
  // @ts-ignore
  checkoutPage: undefined as CheckoutPage,
  // @ts-ignore
  logoutPage: undefined as LogOutPage,
   // @ts-ignore
  registerPage: undefined as RegisterPage,
};