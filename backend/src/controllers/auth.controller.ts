import type { NextFunction, Request, Response } from "express";
import AppError from "../utils/error.utils.js";
import { getMeService, loginService } from "../services/auth.service.js";
import { LoginSchema } from "../validations/auth.validations.js";

export const loginController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const parsed = LoginSchema.safeParse(req.body)

        if (!parsed.success) throw new AppError(400, "Please! Enter valid details.")

        const { accessToken, refreshToken } = await loginService(parsed.data)

        res.cookie('accessToken', accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 15 * 60 * 1000
        });

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({
            message: "Login Successful"
        })
    } catch (err) {
        next(err)
    }
}

export const logoutController = async (req: Request, res: Response, next: NextFunction) => {

}

export const refreshController = async (req: Request, res: Response, next: NextFunction) => {

}

export const getMeController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if (!req.user) {
            throw new AppError(401, "Authentication required.")
        }

        const result = await getMeService(req.user._id)

        return res.status(200).json({
            user: result
        })
    } catch (err) {
        next(err)
    }
}