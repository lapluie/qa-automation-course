import { test, expect } from '@playwright/test';

// Мини-страница: кнопка грузит данные из API и показывает их
const TEST_PAGE = `
  <button id="load">Загрузить пользователя</button>
  <div id="result"></div>
  <div id="error" style="color:red"></div>
  <script>
    document.getElementById('load').addEventListener('click', async () => {
      try {
        const res = await fetch('https://api.myapp.com/users/1');
        if (!res.ok) {
          document.getElementById('error').textContent = 'Ошибка: ' + res.status;
          return;
        }
        const data = await res.json();
        document.getElementById('result').textContent = data.name;
      } catch (e) {
        document.getElementById('error').textContent = 'Сеть недоступна';
      }
    });
  </script>
`;

test('mock: успешный ответ API', async ({ page }) => {
    // 1. Перехватываем запрос и возвращаем СВОИ данные
    await page.route('**/api.myapp.com/users/1', (route) => {
        route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ name: 'Смокированный Иван' }),
        });
    });


// 2. Открываем стенд
await page.setContent(TEST_PAGE);

// 3. Кликаем и проверяем, что UI показал НАШИ данные
    await page.click('#load');
    await expect(page.locator('#result')).toHaveText('Смокированный Иван');
});

test('mock: сервер вернул 500', async ({ page }) => {
    await page.route('**/api.myapp.com/users/1', (route) => {
        route.fulfill({ status: 500, body: 'Internal Server Error' });
    });

    await page.setContent(TEST_PAGE);
    await page.click('#load');

    // UI должен показывать ошибку
    await expect(page.locator('#error')).toHaveText('Ошибка: 500');
});

test('mock: медленный ответ показывает loader', async ({ page }) => {
    await page.route('**/api.myapp.com/users/1', async (route) => {
        await new Promise((r) => setTimeout(r, 2000));  // Задержка 2 секунды
        route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ name: 'Поздний Иван' }),
        });
    });

    await page.setContent(TEST_PAGE);
    await page.click('#load');

    // Здесь можно проверить, что показывается спиннер/loader
    // await expect(page.locator('.spinner')).toBeVisible();
    await expect(page.locator('#result')).toHaveText('Поздний Иван');
});

test('mock: проверка тела POST запроса', async ({ page }) => {
    let captureBody: string = '';

    await page.route('**/api.myapp.com/orders', (route) => {
        // Обрабатываем preflight OPTIONS запрос
        if (route.request().method() === 'OPTIONS') {
            route.fulfill({
                status: 204,
                headers: {
                    'Access-Control-Allow-Origin': '*',
                    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
                    'Access-Control-Allow-Headers': 'Content-Type',
                },
            });
            return;
        }

        // Основной POST запрос 
        captureBody = route.request().postData() || '';
        route.fulfill({ 
            status: 201,
            headers: {
                'Access-Control-Allow-Origin': '*',  //  ВАЖНО: разрешаем origin
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ id: 42 }),
        });
    });

    await page.setContent(`
        <button id="send">Отправить заказ</button>
        <script>
            document.getElementById('send').addEventListener('click', () => {
                fetch('https://api.myapp.com/orders', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ product: 'Backpack', qty: 2 }),
                });
            });
        </script>
    `);
    
    // КЛЮЧЕВОЕ: сначала создаём промис ожидания (подписка), ПОТОМ кликаем
    const responsePromise = page.waitForResponse(
        (resp) => resp.url().includes('/orders') && resp.status() === 201
    );

    await page.click('#send');
    const response = await responsePromise;
    expect(response.status()).toBe(201);

    // Проверяем, что фронтенд отправил правильное тело
    expect(JSON.parse(captureBody)).toEqual({ product: 'Backpack', qty: 2 });
});