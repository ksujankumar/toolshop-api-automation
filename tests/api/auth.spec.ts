import {test,expect} from '../../src/fixtures/api.fixture'
import {ENV} from '../../src/config/env'
import { loginResponseSchema } from '../../src/schemas/login-response.shema'


test('user can login', async({authClient})=>{
    const loginResponse = await authClient.login(
       ENV.USER_EMAIL,
       ENV.USER_PASSWORD
    )
    expect(loginResponse.status()).toBe(200)

    const body = await loginResponse.json()
    
    // schema validation
    const validateResponse = loginResponseSchema.parse(body)
    expect(validateResponse.access_token).toBeTruthy()


})