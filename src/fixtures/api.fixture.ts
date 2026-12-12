import {test as base, expect} from '@playwright/test'
import { BrandsClient } from '../clients/brands.client'

type ApiFixtures = {
    brandsClient: BrandsClient,
}

export const test = base.extend<ApiFixtures>({
    brandsClient: async({request},use)=>{
        await use(new BrandsClient(request))
    }
})


export {expect} from '@playwright/test'
