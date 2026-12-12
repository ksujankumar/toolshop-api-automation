import { APIRequestContext } from "@playwright/test";


export class ProductsClient{
    constructor(private request:APIRequestContext){}

    async getProducts(){
        return this.request.get('/products')
    }


}

export {expect} from '@playwright/test'