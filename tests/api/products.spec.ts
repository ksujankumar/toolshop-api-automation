import { test, expect } from '../../src/fixtures/api.fixture';


test.describe('Products API', () => {
  test('should return products', async ({ productsClient }) => {

    
    const response = await productsClient.getProducts()

    expect(response).toBeOK()

    const body = await response.json();

    expect(body.data.length).toBeGreaterThan(0);

  });
});