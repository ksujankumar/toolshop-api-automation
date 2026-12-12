import { test, expect } from '@playwright/test';

test.describe('Products API', () => {
  test('GET /products returns 200 and a list of products', async ({ request }) => {
    const response = await request.get('/products');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toBeTruthy();
    expect(body.data).toBeDefined();
    expect(Array.isArray(body.data)).toBeTruthy();
    expect(body.data.length).toBeGreaterThan(0);
  });
});