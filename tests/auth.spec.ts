import {test,expect} from '../src/fixtures/api.fixture'
import {ENV} from '../src/config/env'


test('user can login', async({authClient})=>{
    const loginResponse = await authClient.login(
       ENV.USER_EMAIL,
       ENV.USER_PASSWORD
    )
    expect(loginResponse.status()).toBe(200)

    const {access_token} = await loginResponse.json()
    expect(access_token).toBeTruthy()

})