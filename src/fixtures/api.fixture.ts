import {test as base, expect} from '@playwright/test'
import { BrandsClient } from '../clients/brands.client'
import { ProductsClient } from '../clients/products.client'

type ApiFixtures = {
    brandsClient: BrandsClient,
    productsClient:ProductsClient
}

export const test = base.extend<ApiFixtures>({
    brandsClient: async({request},use)=>{
        await use(new BrandsClient(request))
    },

    productsClient: async({request},use)=>{
        await use(new ProductsClient(request))
    }

})


export {expect} from '@playwright/test'
