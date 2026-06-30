const { expect } = require("chai");

const createDriver = require("../utils/driver");

const LoginPage = require("../pages/LoginPage");
const InventoryPage = require("../pages/InventoryPage");
const CheckoutPage = require("../pages/CheckoutPage");

const takeScreenshot = require("../utils/screenshot");

describe("Positive Test SauceDemo", function () {

    this.timeout(30000);

    let driver;
    let loginPage;
    let inventoryPage;
    let checkoutPage;

    before(async function () {

        driver = await createDriver();

        loginPage = new LoginPage(driver);
        inventoryPage = new InventoryPage(driver);
        checkoutPage = new CheckoutPage(driver);

    });

    after(async function () {

        await driver.quit();

    });

    it("Login Success -> Add Cart -> Checkout", async function () {

        await loginPage.open();

        await loginPage.login(
            "standard_user",
            "secret_sauce"
        );

        expect(await driver.getCurrentUrl()).to.include("inventory");

        await takeScreenshot(driver, "login-success");

        await inventoryPage.addBackpack();

        expect(await inventoryPage.getCartBadge()).to.equal("1");

        await takeScreenshot(driver, "add-cart");

        await inventoryPage.openCart();

        await checkoutPage.checkout(
            "John",
            "Doe",
            "12345"
        );

        expect(
            await checkoutPage.getSuccessMessage()
        ).to.equal("Thank you for your order!");

        await takeScreenshot(driver, "checkout-success");

    });

});