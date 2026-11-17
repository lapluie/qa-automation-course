import { type Page, type Locator, expect} from "@playwright/test";

export class CartPage {
    readonly page: Page;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;
    readonly cartTitle: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartLink = page.locator('.shopping_cart_link');
        this.cartTitle = page.locator('.title');
    }

    productItem(productName: string): Locator {
        return this.page.locator('.cart_item').filter({ hasText: productName });
    }

    async getCartCount(): Promise<number> {
        const text = await this.cartBadge.innerText();
        return parseInt(text, 10);
    }

    async openCart() {
        await this.cartLink.click();
        await expect(this.cartTitle).toHaveText('Your Cart');
    }

    async expectProductInCart(productName: string): Promise<void> {
        await expect(
            this.productItem(productName).locator('.inventory_item_name')
        ).toHaveText(productName);
    }

    async getProductPrice(productName: string): Promise<string> {
        return await this.productItem(productName).locator('.inventory_item_price').innerText();
    }
}