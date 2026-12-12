import {test,expect} from '../src/fixtures/api.fixture'

test('authenticated user can retrieve details',async({usersClient})=>{

    const res = await usersClient.getProfile()
    expect(res.status()).toBe(200);

    const body = await res.json()

    console.log(body)


})


