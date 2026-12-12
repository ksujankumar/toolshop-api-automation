import { APIRequestContext } from "@playwright/test";

export class UsersClient{
    constructor(
        private request:APIRequestContext,
    ){}

    async getProfile(){
        return this.request.get('/users/me')
    }
}