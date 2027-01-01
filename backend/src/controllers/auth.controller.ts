import type { NextFunction, Request, Response } from "express";
import AppError from "../utils/error.utils.js";
import { getMeService, loginService, logoutService, refreshTokenService } from "../services/auth.service.js";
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
    try {
        if (!req.user?._id) throw new AppError(400, "Already logged out.")

        await logoutService(req.user?._id)

        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax' as const
        };

        res.clearCookie("accessToken", cookieOptions)
        res.clearCookie("refreshToken", cookieOptions)

        return res.status(200).json({
            message: "Logout successful! See You Tomorrow."
        })
    } catch (err) {
        next(err)
    }
}

export const refreshController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { accessToken, refreshToken, remTime } = await refreshTokenService(req.cookies.refreshToken)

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
            maxAge: remTime,
        });

        return res.status(200).json({
            message: "Token refresh successful"
        })
    } catch (err) {
        next(err)
    }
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