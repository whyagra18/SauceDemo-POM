const { By } = require("selenium-webdriver");
const locator = require("../locators/locatorsCheckout");

class CheckoutPage {

    constructor(driver) {
        this.driver = driver;
    }

    async checkout(firstName, lastName, postalCode) {

        await this.driver.findElement(By.id(locator.checkoutBtn)).click();

        await this.driver.findElement(By.id(locator.firstName)).sendKeys(firstName);

        await this.driver.findElement(By.id(locator.lastName)).sendKeys(lastName);

        await this.driver.findElement(By.id(locator.postalCode)).sendKeys(postalCode);

        await this.driver.findElement(By.id(locator.continueBtn)).click();

        await this.driver.findElement(By.id(locator.finishBtn)).click();

    }

    async getSuccessMessage() {

        return await this.driver.findElement(By.css(locator.successMessage)).getText();

    }

}

module.exports = CheckoutPage;