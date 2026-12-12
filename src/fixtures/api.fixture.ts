import { APIRequest, APIRequestContext, test as base, expect, request } from '@playwright/test'
import { BrandsClient } from '../clients/brands.client'
import { ProductsClient } from '../clients/products.client'
import { AuthClient } from '../clients/auth.client'
import { ENV } from '../config/env'
import { UsersClient } from '../clients/user.client'


type ApiFixtures = {
    brandsClient: BrandsClient,
    productsClient: ProductsClient,
    authClient: AuthClient,
    authRequest: APIRequestContext,
    usersClient: UsersClient


    // Auth
    accessToken: string

}

export const test = base.extend<ApiFixtures>({
    brandsClient: async ({ request }, use) => {
        await use(new BrandsClient(request))
    },

    productsClient: async ({ request }, use) => {
        await use(new ProductsClient(request))
    },

    authClient: async ({ request }, use) => {
        await use(new AuthClient(request))
    },

    accessToken: async ({ authClient }, use) => {
        const res = await authClient.login(ENV.USER_EMAIL, ENV.USER_PASSWORD)
        const body = await res.json()
        await use(body.access_token)
    },


    usersClient: async ({authRequest }, use) => {
        await use(
            new UsersClient(authRequest)
        )
    },

    authRequest: async ({ accessToken }, use) => {
        const authRequest = await request.newContext({
            extraHTTPHeaders: {
                Authorization: `Bearer ${accessToken}`
            }
        })

        await use(authRequest)

        await authRequest.dispose()

    }



})


export { expect } from '@playwright/test'
