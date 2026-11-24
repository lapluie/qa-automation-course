import { test, expect } from "../../../../../fixtures/page-objects";

test.describe('Visual regression', () => {
    test('страница логина выглядит корректно @visual', async ({ page, loginPage }) => {
        await loginPage.goto();

        await expect(page).toHaveScreenshot('login-page.png', {
            fullPage: true,
        });
    });

    test('страница товаров выглядит корректно @visual', async ({ page, loginPage, productsPage }) => {
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await productsPage.expectPageLoaded();
        // await page.evaluate(() => {
        //     document.querySelector('.title')!.setAttribute('style', 'color: red; font-size: 40px;');
        // });
        // Скриншот всей страницы
        await expect(page).toHaveScreenshot('products-page.png', {
            fullPage: true,
        });
    });

    test('корзина с товарами выглядит корректно @visual', async ({ page, loginPage, productsPage, cartPage }) => {
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await productsPage.expectPageLoaded();

        await productsPage.addProductToCart('sauce-labs-backpack');
        await productsPage.addProductToCart('sauce-labs-bike-light');
        await cartPage.openCart();
        // await page.evaluate(() => {
        //     document.querySelector('.title')!.setAttribute('style', 'color: red; font-size: 40px;');
        // });
        // Скриншот всей страницы
        await expect(page).toHaveScreenshot('cart-with-products.png', {
            fullPage: true,
        });
    });

    test('иконка корзины с товарами выглядит корректно @visual', async ({ page, loginPage, productsPage, cartPage }) => {
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await productsPage.expectPageLoaded();

        await productsPage.addProductToCart('sauce-labs-backpack');
        await productsPage.addProductToCart('sauce-labs-bike-light');
        await cartPage.openCart();

        await expect(page.locator('.shopping_cart_container')).toHaveScreenshot('cart-icon.png');
    });
});