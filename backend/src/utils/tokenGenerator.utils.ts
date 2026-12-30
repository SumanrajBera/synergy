import jwt from "jsonwebtoken"
import type { Types } from "mongoose"
import { configEnv } from "../config/configurations.js"

export const dateGenerator = (num: number) => {
    return new Date(Date.now() + num * 1000)
}

export const accessTokenGenerator = (id: Types.ObjectId, role: "ADMIN" | "EMPLOYEE" | "PROJECT_MANAGER") => {
    const token = jwt.sign({ id, role }, configEnv.ACCESS_TOKEN_SECRET, { expiresIn: "15m" })

    return token
}

export const refreshTokenGenerator = (id: Types.ObjectId, role: "ADMIN" | "EMPLOYEE" | "PROJECT_MANAGER") => {
    const token = jwt.sign({ id, role }, configEnv.REFRESH_TOKEN_SECRET, { expiresIn: "1d" })

    return token
}