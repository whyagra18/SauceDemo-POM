const { expect } = require("chai");

const createDriver = require("../utils/driver");

const LoginPage = require("../pages/LoginPage");

const takeScreenshot = require("../utils/screenshot");

describe("Negative Test SauceDemo", function () {

    this.timeout(30000);

    let driver;
    let loginPage;

    beforeEach(async function () {

        driver = await createDriver();

        loginPage = new LoginPage(driver);

        await loginPage.open();

    });

    afterEach(async function () {

        await driver.quit();

    });

    it("Invalid Username", async function () {

        await loginPage.login(
            "abcde",
            "secret_sauce"
        );

        const error = await loginPage.getErrorMessage();

        expect(error).to.include("Username and password do not match");

        await takeScreenshot(driver, "invalid-username");

    });

    it("Wrong Password", async function () {

        await loginPage.login(
            "standard_user",
            "123456"
        );

        const error = await loginPage.getErrorMessage();

        expect(error).to.include("Username and password do not match");

        await takeScreenshot(driver, "wrong-password");

    });

    it("Locked Out User", async function () {

        await loginPage.login(
            "locked_out_user",
            "secret_sauce"
        );

        const error = await loginPage.getErrorMessage();

        expect(error).to.include("Sorry, this user has been locked out");

        await takeScreenshot(driver, "locked-user");

    });

});