import { test, expect, request } from '@playwright/test';
import { getJson, BASE_URL, findById } from '../../utils/api-helpers';
import type { User, Post, NewUser, UserUpdate, CreatedUser } from '../../types/api-types';
import { createData } from '../../utils/data-factory';

const defaultUser: NewUser = {
  name: 'Test User',
  username: 'testuser',
  email: 'test@example.com',
}

test('получение списка пользователей', async ({ request }) => {
  const users = await getJson<User[]>(request, `${BASE_URL}/users`);  

  expect(users).toHaveLength(10);
  expect(users[0].email).toContain('@');
});

test('получение конкретного пользователя', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/users/1`);
  
  expect(response.status()).toBe(200);
  
  const user = await response.json();
  expect(user.id).toBe(1);
  expect(user.name).toBeTruthy();
  expect(user.email).toBeTruthy();
});

test('поиск пользователя в списке по id', async ({ request }) => {
  const users = await getJson<User[]>(request, `${BASE_URL}/users`);

  const user = findById(users, 1);

  expect(user).toBeDefined();
  expect(user!.name).toBe('Leanne Graham');
});

test('запрос несуществующего пользователя возвращает 404', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/users/99999`);
  
  expect(response.status()).toBe(404);
});

// test('создание нового пользователя (POST)', async ({ request }) => {
//   const newUser = {
//     name: 'Test User',
//     username: 'testuser',
//     email: 'test@example.com'
//   };

//   const response = await request.post(`${BASE_URL}/users`, {
//     data: newUser
//   });

//   expect(response.status()).toBe(201);
  
//   const created = await response.json();
//   expect(created.name).toBe('Test User');
//   expect(created.id).toBeTruthy();
// });

test('создание пользователя с кастомным именем (POST)', async ( {request} ) => {
  const newUser = createData(defaultUser, { name: 'Roman' });

  const response = await request.post(`${BASE_URL}/users`, { data: newUser });
  expect(response.status()).toBe(201);

  const created = (await response.json()) as CreatedUser;
  expect(created.name).toBe('Roman');
  expect(findById)
});

test('создание пользователя с кастомным email (POST)', async ( {request} ) => {
  const newUser = createData(defaultUser, { email: 'roman@test.dev' });

  const response = await request.post(`${BASE_URL}/users`, { data: newUser });
  expect(response.status()).toBe(201);

  const created = (await response.json()) as CreatedUser;
  expect(created.email).toBe('roman@test.dev');
});

test('частичное обновление пользователя (PATCH)', async ({ request }) => {
  const update: UserUpdate = { email: 'roman@test.dev'};

  const response = await request.patch(`${BASE_URL}/users/1`, { data: update });

  const updated = (await response.json()) as User;
  expect(updated.email).toBe('roman@test.dev');
  expect(updated.name).toBeTruthy();
})

test('получение постов пользователя', async ({ request }) => {
  const posts = await getJson<Post[]>(request, `${BASE_URL}/users/1/posts`)
  
  expect(posts.length).toBeGreaterThan(0);
  
  // Все посты должны принадлежать пользователю с id=1
  for (const post of posts) {
    expect(post.userId, `Пост #${post.id} должен принадлежать user 1`).toBe(1);
  }
});