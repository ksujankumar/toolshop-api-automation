import {APIRequestContext} from '@playwright/test'

export class AuthClient{
    constructor(private request: APIRequestContext){}

    async login(email:string, password: string){
        return this.request.post('/users/login',{
            data:{
                email,
                password
            }
        })
    }
}