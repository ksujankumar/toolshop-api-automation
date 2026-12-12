import {APIRequestContext} from '@playwright/test'

export class BrandsClient{
    constructor(private request:APIRequestContext){}

    async getBrands(){
        return this.request.get('/brands')
    }
}