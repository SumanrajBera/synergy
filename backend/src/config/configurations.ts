interface Configuration {
    NODE_ENV: string,
    ACCESS_TOKEN_SECRET: string,
    REFRESH_TOKEN_SECRET: string,
    MONGO_URI: string
}

if (!process.env.NODE_ENV) {
    throw new Error("NODE_ENV is not available in environment variables")
}

if (!process.env.ACCESS_TOKEN_SECRET) {
    throw new Error("ACCESS_TOKEN_SECRET is not available in environment variables")
}

if (!process.env.REFRESH_TOKEN_SECRET) {
    throw new Error("REFRESH_TOKEN_SECRET is not available in environment variables")
}

if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not available in environment variables")
}


export const configEnv: Configuration = {
    NODE_ENV: process.env.NODE_ENV,
    ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
    REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
    MONGO_URI: process.env.MONGO_URI
}