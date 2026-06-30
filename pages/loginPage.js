const { By } = require("selenium-webdriver");
const locator = require("../locators/loginLocators");

class LoginPage {

    constructor(driver) {
        this.driver = driver;
    }

    async open() {
        await this.driver.get("https://www.saucedemo.com/");
        await this.driver.manage().window().maximize();
    }

    async login(username, password) {
        await this.driver.findElement(By.id(locator.username)).sendKeys(username);
        await this.driver.findElement(By.id(locator.password)).sendKeys(password);
        await this.driver.findElement(By.id(locator.loginButton)).click();
    }

    async getErrorMessage() {
        return await this.driver.findElement(By.css(locator.errorMessage)).getText();
    }

}

module.exports = LoginPage;