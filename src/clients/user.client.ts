import { APIRequestContext } from "@playwright/test";

export class UsersClient{
    constructor(
        private request:APIRequestContext,
        private accessToken:string
    ){}

    async getProfile(){
        return this.request.get('/users/me',{
            headers:{
                Authorization: `Bearer ${this.accessToken}`
            }
        })
    }
}