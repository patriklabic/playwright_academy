import test from "playwright/test";
import { TredgateShopRegister } from "../../src/pages/tredgate-eshop/tredgate_shop.ts";

test("Domácí úkol: Page Objecty", async ({ page }) => {
  const tredgateShopNewRegister = new TredgateShopRegister(page);

  await tredgateShopNewRegister.open();
  await tredgateShopNewRegister.clickAccountButton();
  await tredgateShopNewRegister.clickRegisterRollUp();

  await tredgateShopNewRegister.fillFirstName("Patrik ");
  await tredgateShopNewRegister.fillLastName("Testičovič");
  await tredgateShopNewRegister.fillEmail("patrik@patrik.cz");
  await tredgateShopNewRegister.fillTelephone("+420 777 777 777");
  await tredgateShopNewRegister.fillPassword("Heslo2025");
  await tredgateShopNewRegister.confirmPassword("Heslo2025");
  await tredgateShopNewRegister.clickRegisterButton();
});
