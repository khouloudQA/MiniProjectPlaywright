import { test, expect } from '@playwright/test';

test('API GET REQUEST', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1', {
    headers: {
      Accept: 'application/json',
    },
  });

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);

  const data = await response.json();
  expect(data.userId).toBe(1);
});

test('API POST REQUEST', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    headers: {
      'Content-Type': 'application/json',
    },
    data: {
      title: 'foo',
      body: 'bar',
      userId: 1,
    },
  });

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(201);

  const data = await response.json();
  expect(data.title).toBe('foo');
  expect(data.body).toBe('bar');
  expect(data.userId).toBe(1);
});

test('API PUT REQUEST', async ({ request }) => {
  const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
    headers: {
      'Content-Type': 'application/json',
    },
    data: {
      id: 1,
      title: 'updated foo',
      body: 'updated bar',
      userId: 1,
    },
  });

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);

  const data = await response.json();
  expect(data.title).toBe('updated foo');
  expect(data.body).toBe('updated bar');
  expect(data.userId).toBe(1);
});

test('API DELETE REQUEST', async ({ request }) => {
  const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1', {
    headers: {
      'Content-Type': 'application/json',
    },
  });

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(204);
});