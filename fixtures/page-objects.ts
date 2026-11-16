import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

type PageObjects = {
    loginPage: LoginPage;
    productsPage: ProductsPage;
    cartPage: CartPage;
};

type TestOptions = {
    blockResources: void;
};

type TestFixtures = PageObjects & TestOptions;

export const test = base.extend<TestFixtures>({
    loginPage: async ({ page }, use ) => {
        await use(new LoginPage(page));
    },
    productsPage: async ({ page }, use ) => {
        await use(new ProductsPage(page));
    },
    cartPage: async ({ page }, use ) =>{
        await use(new CartPage(page));
    },
    blockResources: async ({ page }, use) => {
        await page.route('**/*.{png,jpg,jpeg,gif,svg,woff,woff2}', (route) => {
            route.abort();
        });
        await use();
    },
});

export { expect } from '@playwright/test';