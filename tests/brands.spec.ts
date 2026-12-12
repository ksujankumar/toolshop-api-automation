import { test, expect } from '../src/fixtures/api.fixture';

test.describe('Brands API', () => {


  test('GET /brands returns 200 and a list of brands', async ({ brandsClient }) => {


    const response = await brandsClient.getBrands();
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);

    console.log(body)
  });



});
