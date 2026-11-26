import { test, expect } from '../../fixtures/page-objects';
import { ensureAuthenticated } from '../../fixtures/auth-helpers';

test('добавление товаров в корзину', async ({ page, productsPage, cartPage }) => {
  const auth = await ensureAuthenticated(page);

  test.info().annotations.push({ type: 'auth-method', description: auth.method });

  await ensureAuthenticated(page, 'standard_user', 'secret_sauce');

  await productsPage.expectPageLoaded();
 // Добавляем товары
  await productsPage.addProductToCart('sauce-labs-backpack');
  await productsPage.addProductToCart('sauce-labs-bike-light');

  // Проверяем счетчик
  await expect(cartPage).toHaveCartCount(2);

  // Открываем корзину
  await cartPage.openCart();

  // Проверяем первый товар
  await expect(cartPage).toHaveProductInCart('Sauce Labs Backpack');
  await expect(cartPage).toHaveProductPrice('Sauce Labs Backpack', '$29.99');

  // Проверяем второй товар
  await expect(cartPage).toHaveProductInCart('Sauce Labs Bike Light');
  await expect(cartPage).toHaveProductPrice('Sauce Labs Bike Light', '$9.99');
});