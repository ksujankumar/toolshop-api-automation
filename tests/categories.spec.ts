import { test, expect } from '@playwright/test';

test.describe('Categories API', () => {
  test('GET /categories returns 200 and a list of categories', async ({ request }) => {
    const response = await request.get('/categories');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
  });
});