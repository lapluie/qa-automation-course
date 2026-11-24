# 🧪 QA Automation Course

[![Playwright Tests](https://github.com/lapluie/qa-automation-course/actions/workflows/playwright.yml/badge.svg)](https://github.com/lapluie/qa-automation-course/actions/workflows/playwright.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat&logo=playwright&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=flat&logo=node.js&logoColor=white)

> Проект по автоматизации тестирования на **TypeScript + Playwright**.
> UI, API, mock и visual regression тесты с собственной архитектурой фикстур,
> Page Object Model и кастомными matchers.

---

## 🛠️ Технологии

| Технология | Назначение |
|:-----------|:-----------|
| **TypeScript** | Язык программирования (строгая типизация фикстур и данных) |
| **Playwright** | UI, API, mock и visual тесты |
| **Node.js** | Среда выполнения |
| **GitHub Actions** | CI/CD pipeline |

---

## 🏗️ Архитектура

- **Fixtures + storageState** — автоматическая авторизация для 3 ролей (`standard_user`, `problem_user`, `locked_out_user`), setup-проект создаёт сессии один раз для всего прогона
- **Hybrid-авторизация** — fallback-логин через `ensureAuthenticated`, если storageState не применился (устойчивость к flaky)
- **Page Object Model** — локаторы и действия в классах страниц, в тестах только бизнес-логика
- **Custom matchers** — `toHaveProductInCart`, `toHaveProductPrice`, `toHaveCartCount` с auto-retry и информативными сообщениями об ошибках
- **API Mocking** — `page.route()`: подмена ответов, симуляция ошибок 500 и обрыва сети, инспекция тела запросов
- **Opt-in фикстуры** — `blockResources` для ускорения тестов (применяется выборочно, чтобы не ломать visual/image проверки)
- **Visual Regression** — `toHaveScreenshot()` с эталонами и diff-отчётами

---

## 📁 Структура проекта

```text
qa-automation-course/
├── .github/
│   └── workflows/
│       └── playwright.yml              # CI/CD (visual-тесты исключены через --grep-invert @visual)
├── fixtures/
│   ├── auth.setup.ts                   # Setup: создание storageState для 3 ролей
│   ├── auth-helpers.ts                 # ensureAuthenticated: hybrid-авторизация с fallback
│   ├── page-objects.ts                 # Custom fixtures: PageObjects & TestOptions
│   └── expectations.ts                 # Custom matchers (expect.extend)
├── pages/                              # Page Object Model
│   ├── LoginPage.ts                    # Страница логина
│   ├── ProductsPage.ts                 # Страница товаров
│   └── CartPage.ts                     # Страница корзины
├── tests/
│   ├── ui/
│   │   ├── anonymous/                  # Тесты "чистой" сессии (без storageState)
│   │   │   ├── login.spec.ts           # Успешный логин
│   │   │   └── login-error.spec.ts     # Негативные сценарии логина
│   │   ├── problem/                    # Тесты problem_user
│   │   │   └── problemUser.spec.ts     # Проверка сломанных изображений
│   │   ├── locked/                     # Тесты locked_out_user
│   │   ├── mocks/                      # API mocking через page.route()
│   │   │   └── api-mock.spec.ts        # fulfill / abort / инспекция запросов
│   │   ├── visual/                     # Visual regression (@visual)
│   │   │   ├── visual.spec.ts          # Скриншотные тесты страниц и элементов
│   │   │   └── visual.spec.ts-snapshots/  # Эталонные скриншоты
│   │   ├── cart.spec.ts                # Корзина: товары, счётчик, цены
│   │   └── locators.spec.ts            # Разные типы локаторов
│   └── api/                            # API-тесты (без авторизации, без браузера)
│       └── api-users.spec.ts           # GET / POST / 404 / вложенные ресурсы
├── playwright/
│   └── .auth/                          # storageState файлы (gitignored)
├── test-results/                       # Результаты прогонов (gitignored)
├── playwright-report/                  # HTML-отчёт (gitignored)
├── playwright.config.ts                # 6 проектов: setup, ui-anonymous, ui-user, ui-problem, ui-locked, api
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
└── README.md
```

---

## 🎭 Проекты Playwright

| Проект | Авторизация | Что запускает |
|:-------|:------------|:--------------|
| `setup` | — | Создаёт storageState для всех ролей |
| `ui-anonymous` | Чистая сессия | Тесты самого процесса логина |
| `ui-user` | `standard_user` | Корзина, локаторы, mock, visual |
| `ui-problem` | `problem_user` | Специфичное поведение (сломанные картинки) |
| `ui-locked` | `locked_out_user` | Заблокированный пользователь |
| `api` | Не нужна | API-тесты без браузера и зависимостей |

---

## 🚀 Установка

```bash
# Установить зависимости
npm install

# Установить браузеры Playwright
npx playwright install
```

---

## ▶️ Запуск тестов

<details>
<summary><b>🧪 Все тесты</b></summary>

```bash
npx playwright test
```

</details>

<details>
<summary><b>🎭 Отдельный проект</b></summary>

```bash
npx playwright test --project=ui-user
npx playwright test --project=api
```

</details>

<details>
<summary><b>🌐 Только API-тесты (мгновенно, без setup)</b></summary>

```bash
npx playwright test --project=api
```

</details>

<details>
<summary><b>📸 Visual regression тесты</b></summary>

```bash
npx playwright test tests/ui/visual/

# Обновить эталоны после намеренных изменений UI
npx playwright test tests/ui/visual/ --update-snapshots
```

⚠️ Visual-тесты запускаются локально: эталоны зависят от ОС (рендеринг шрифтов),
поэтому в CI они исключены через `--grep-invert @visual`.

</details>

<details>
<summary><b>📊 С HTML-отчётом</b></summary>

```bash
npx playwright test
npx playwright show-report
```

</details>

<details>
<summary><b>🐛 В режиме отладки</b></summary>

```bash
npx playwright test --debug
```

</details>

---

## 🎯 Тестовые среды

| Тип | URL | Описание |
|:----|:----|:---------|
| **UI** | [saucedemo.com](https://www.saucedemo.com) | Учебный e-commerce сайт с ролями пользователей |
| **API** | [jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com) | REST API (стабилен в CI, корректные 404) |
| **Mock** | `api.myapp.com` (перехватывается) | Виртуальный API для тестирования edge cases |

> API-тесты мигрировали с fakestoreapi.com на JSONPlaceholder:
> fakestoreapi блокировал запросы из GitHub Actions (403).

---

## ✅ Покрытие тестами

### 🖥️ UI-тесты

- [x] Успешный логин
- [x] Логин с неверным паролем (негативный сценарий)
- [x] Добавление товаров в корзину + счётчик + цены
- [x] Разные типы локаторов (CSS, role, data-test)
- [x] `problem_user`: одинаковые сломанные изображения товаров
- [x] `locked_out_user`: блокировка входа

### 🌐 API-тесты

- [x] Получение списка пользователей (GET)
- [x] Получение конкретного пользователя (GET)
- [x] Создание пользователя (POST, проверка 201)
- [x] Несуществующий ресурс (404)
- [x] Вложенные ресурсы (посты пользователя)

### 🎭 Mock-тесты (изоляция от бэкенда)

- [x] Подмена успешного ответа (`route.fulfill`)
- [x] Ошибка сервера 500 → проверка обработки в UI
- [x] Обрыв сети (`route.abort`) → проверка обработки в UI
- [x] Инспекция тела POST-запроса (проверка контракта)

### 📸 Visual regression

- [x] Страница логина
- [x] Страница товаров
- [x] Корзина с товарами
- [x] Скриншот отдельного элемента

---

## ⚙️ CI/CD

GitHub Actions запускает тесты при каждом пуше в `main`:

- Установка зависимостей и браузеров
- Прогон всех проектов, кроме visual (`--grep-invert @visual`)
- HTML-отчёт сохраняется как артефакт (30 дней)

---

## 👨‍💻 Автор

**Roman Sims**
*QA Automation Engineer*

[![GitHub](https://img.shields.io/badge/GitHub-lapluie-181717?style=flat&logo=github)](https://github.com/lapluie)

---

<div align="center">

### 📚 TypeScript • Playwright • POM • Fixtures • Custom Matchers • API Mocking • Visual Regression

</div>