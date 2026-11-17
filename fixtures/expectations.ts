import { expect as baseExpect } from '@playwright/test';
import type { CartPage } from '../pages/CartPage';
import type { ProductsPage } from '../pages/ProductsPage';

export const expect = baseExpect.extend({
  /**
   * Проверяет, что в корзине есть товар с указанным именем
   */
  async toHaveProductInCart(cartPage: CartPage, productName: string) {
    const assertionName = 'toHaveProductInCart';
    let pass = false;
    let matcherResult: any;

    try {
      // Делегируем встроенной проверке — она умеет retry!
      await baseExpect(
        cartPage.productItem(productName).locator('.inventory_item_name')
      ).toHaveText(productName);
      pass = true;
    } catch (e: any) {
      matcherResult = e.matcherResult;
      pass = false;
    }

    const message = () =>
      this.utils.matcherHint(assertionName, undefined, undefined, { isNot: this.isNot }) +
      '\n\n' +
      `Товар: ${this.utils.printExpected(productName)}\n` +
      (matcherResult
        ? `В корзине: ${this.utils.printReceived(matcherResult.actual)}`
        : 'Товар найден в корзине');

    return { message, pass };
  },

  /**
   * Проверяет цену товара в корзине
   */
  async toHaveProductPrice(cartPage: CartPage, productName: string, price: string) {
    const assertionName = 'toHaveProductPrice';
    let pass = false;
    let matcherResult: any;

    try {
      await baseExpect(
        cartPage.productItem(productName).locator('.inventory_item_price')
      ).toHaveText(price);
      pass = true;
    } catch (e: any) {
      matcherResult = e.matcherResult;
      pass = false;
    }

    const message = () =>
      this.utils.matcherHint(assertionName, undefined, undefined, { isNot: this.isNot }) +
      '\n\n' +
      `Товар: ${productName}\n` +
      `Ожидали цену: ${this.utils.printExpected(price)}\n` +
      (matcherResult ? `Получили: ${this.utils.printReceived(matcherResult.actual)}` : '');

    return { message, pass };
  },

  /**
   * Проверяет счётчик корзины
   */
  async toHaveCartCount(cartPage: CartPage, count: number) {
    const assertionName = 'toHaveCartCount';
    let pass = false;
    let matcherResult: any;

    try {
      await baseExpect(cartPage.cartBadge).toHaveText(String(count));
      pass = true;
    } catch (e: any) {
      matcherResult = e.matcherResult;
      pass = false;
    }

    const message = () =>
      this.utils.matcherHint(assertionName, undefined, undefined, { isNot: this.isNot }) +
      '\n\n' +
      `Ожидали в корзине товаров: ${this.utils.printExpected(count)}\n` +
      (matcherResult ? `Счётчик показывает: ${this.utils.printReceived(matcherResult.actual)}` : '');

    return { message, pass };
  },
});