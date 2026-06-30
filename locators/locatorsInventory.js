const { By } = require("selenium-webdriver");
const locator = require("../locators/locatorsInventory");

class InventoryPage {

    constructor(driver) {
        this.driver = driver;
    }

    async addBackpack() {
        await this.driver.findElement(By.id(locator.backpack)).click();
    }

    async openCart() {
        await this.driver.findElement(By.css(locator.cart)).click();
    }

    async getCartBadge() {
        return await this.driver.findElement(By.css(locator.cartBadge)).getText();
    }

}

module.exports = {
    backpack: "add-to-cart-sauce-labs-backpack",
    cart: ".shopping_cart_link",
    cartBadge: ".shopping_cart_badge"
};