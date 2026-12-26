import type { NextFunction, Request, Response } from "express";
import AppError from "../utils/error.utils.js";
import jwt from 'jsonwebtoken'
import { configEnv } from "../config/configurations.js";
import { AccessTokenSchema } from "../validations/auth.validations.js";
import { Types } from "mongoose";

export const verifyUser = (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies.accessToken

        if (!token) throw new AppError(401, "Token or Session has expired.");

        let decoded = jwt.verify(token, configEnv.ACCESS_TOKEN_SECRET)

        const payload = AccessTokenSchema.safeParse(decoded)

        if (!payload.success) {
            throw new AppError(401, "Invalid access token.")
        }

        req.user = {
            _id: new Types.ObjectId(payload.data._id),
            role: payload.data.role
        }

        next()
    } catch (err) {
        if (err instanceof jwt.TokenExpiredError ||
            err instanceof jwt.JsonWebTokenError) {
            return next(new AppError(401, "Invalid or expired access token."))
        }

        next(err)
    }
}

export const isAdmin = (req: Request, res: Response, next: NextFunction) => {
    try {
        if (req.user?.role !== "ADMIN") throw new AppError(403, "Access denied. Admin privileges are required.")

        next()
    } catch (err) {
        next(err)
    }
}