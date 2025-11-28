import { Locator, Page } from "playwright";

export class TredgateShopRegister {
  readonly page: Page;
  readonly url = "https://tredgate.com/eshop/";
  readonly myAccount: Locator;
  readonly clickRegister: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly telephoneInput: Locator;
  readonly passwordInput: Locator;
  readonly passwordConfirm: Locator;
  readonly clickButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.myAccount = page.locator("#top-links a i.fa-user");
    // prettier-ignore
    this.clickRegister = page.locator("ul.dropdown-menu.dropdown-menu-right a[href='https://tredgate.com/eshop/index.php?route=account/register']");
    this.firstNameInput = page.locator("#input-firstname");
    this.lastNameInput = page.locator("#input-lastname");
    this.emailInput = page.locator("#input-email");
    this.telephoneInput = page.locator("#input-telephone");
    this.passwordInput = page.locator("#input-password");
    this.passwordConfirm = page.locator("#input-confirm");
    this.clickButton = page.locator("input[value='Continue']");
  }

  async open() {
    await this.page.goto(this.url);
  }
  async clickAccountButton() {
    await this.myAccount.click();
  }

  async clickRegisterRollUp() {
    await this.clickRegister.click();
  }
  async fillFirstName(firstNameInput: string) {
    await this.firstNameInput.fill(firstNameInput);
  }
  async fillLastName(lastNameInput: string) {
    await this.lastNameInput.fill(lastNameInput);
  }

  async fillEmail(emailInput: string) {
    await this.emailInput.fill(emailInput);
  }

  async fillTelephone(fillTelephone: string) {
    await this.telephoneInput.fill(fillTelephone);
  }
  async fillPassword(fillPassword: string) {
    await this.passwordInput.fill(fillPassword);
  }

  async confirmPassword(confirmPassword: string) {
    await this.passwordInput.fill(confirmPassword);
  }

  async clickRegisterButton() {
    await this.clickButton.click();
  }
}

/* ZADÁNÍ_HOMEWORK
Vytvořte testy na registraci v Tredgate Eshopu
Branch: hw_page_objects
Eshop url: https://tredgate.com/eshop/
Složka PO: src/pages/tredgate-eshop
Složka Test: tests/homeworks
Soubor: homework_page_objects.spec.ts

Vytvořte test s pomocí page objectů, který:
Otevře eshop.
Otevře registraci (klik na MyAccount ikonu (panáček) a potom na klik na Register).
Vyplní registrační formulář (JEN textová pole).
Klikne na tlačítko submit (vypíše se chyba, že nejsou vyplněná všechna pole, ale to nevadí.
Po dokončení úkolu, vytvořte Pull Request na lektora.

Selektory:
My Account: #top-links a i.fa-user
Register: .dropdown-menu a[href="https://tredgate.com/eshop/index.php?route=account/register&quot;]
First Name Input: #input-firstname
Last Name Input: #input-lastname
E-mail Input: #input-email
Telephone Input: #input-telephone
Password Input: #input-password
Password Confirm: #input-confirm
Continue Button: input[type="submit"]

 */
