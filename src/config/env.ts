function getEnv(key:string){
    const value = process.env[key]

    if(!value){
        throw new Error(`Missing required environment varialble: ${key}`)
    }

    return value
}

export const ENV = {
    BASE_URL: process.env.BASE_URL || 'https://api.practicesoftwaretesting.com',
    USER_EMAIL: getEnv('USER_EMAIL'),
    USER_PASSWORD: getEnv('USER_PASSWORD')
}