import { test, expect, request } from '@playwright/test';
import { getJson, BASE_URL, findById } from '../../utils/api-helpers';
import type { User, Post, NewUser, UserUpdate, CreatedUser } from '../../types/api-types';
import { createData } from '../../utils/data-factory';
import { isPostArray, isUser, isUserArray } from '../../utils/type-guards';

const defaultUser: NewUser = {
  name: 'Test User',
  username: 'testuser',
  email: 'test@example.com',
}

test('получение списка пользователей', async ({ request }) => {
  const users = await getJson<User[]>(request, `${BASE_URL}/users`, isUserArray);  

  expect(users).toHaveLength(10);
  expect(users[0].email).toContain('@');
});

test('получение конкретного пользователя', async ({ request }) => {
  const user = await getJson(request, `${BASE_URL}/users/1`, isUser);
  expect(user.id).toBe(1);
});

test('поиск пользователя в списке по id', async ({ request }) => {
  const users = await getJson<User[]>(request, `${BASE_URL}/users`, isUserArray);

  const user = findById(users, 1);

  expect(user).toBeDefined();
  expect(user!.name).toBe('Leanne Graham');
});

test('запрос несуществующего пользователя возвращает 404', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/users/99999`);
  
  expect(response.status()).toBe(404);
});

test('создание пользователя с кастомным именем (POST)', async ( {request} ) => {
  const newUser = createData(defaultUser, { name: 'Roman' });

  const response = await request.post(`${BASE_URL}/users`, { data: newUser });
  expect(response.status()).toBe(201);

  const created = (await response.json()) as CreatedUser;
  expect(created.id).toBeTruthy();
  expect(created.name).toBe('Roman');
});

test('создание пользователя с кастомным email (POST)', async ( {request} ) => {
  const newUser = createData(defaultUser, { email: 'roman@test.dev' });

  const response = await request.post(`${BASE_URL}/users`, { data: newUser });
  expect(response.status()).toBe(201);

  const created = (await response.json()) as CreatedUser;
  expect(created.id).toBeTruthy();
  expect(created.email).toBe('roman@test.dev');
});

test('частичное обновление пользователя (PATCH)', async ({ request }) => {
  const update: UserUpdate = { email: 'roman@test.dev'};

  const response = await request.patch(`${BASE_URL}/users/1`, { data: update });

  const updated = (await response.json()) as User;
  expect(updated.name).toBeTruthy();
  expect(updated.email).toBe('roman@test.dev');
})

test('получение постов пользователя', async ({ request }) => {
  const posts = await getJson(request, `${BASE_URL}/users/1/posts`, isPostArray);
  
  expect(posts.length).toBeGreaterThan(0);
  
  // Все посты должны принадлежать пользователю с id=1
  for (const post of posts) {
    expect(post.userId, `Пост #${post.id} должен принадлежать user 1`).toBe(1);
  }
});