import { test, expect } from '@playwright/test';

test.describe('Brands API', () => {
  test('GET /brands returns 200 and a list of brands', async ({ request }) => {
    const response = await request.get('/brands');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
  });
});
