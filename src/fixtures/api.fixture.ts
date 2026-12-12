import {test as base, expect} from '@playwright/test'
import { BrandsClient } from '../clients/brands.client'
import { ProductsClient } from '../clients/products.client'
import { AuthClient } from '../clients/auth.client'

type ApiFixtures = {
    brandsClient: BrandsClient,
    productsClient:ProductsClient,
    authClient:AuthClient
}

export const test = base.extend<ApiFixtures>({
    brandsClient: async({request},use)=>{
        await use(new BrandsClient(request))
    },

    productsClient: async({request},use)=>{
        await use(new ProductsClient(request))
    },

    authClient: async ({request},use)=>{
        await use(new AuthClient(request))
    }




})


export {expect} from '@playwright/test'
