import type { Types } from "mongoose"
import { employeeModel } from "../models/employee.model.js"
import { RefreshTokenSchema, type LoginType } from "../validations/auth.validations.js"
import AppError from "../utils/error.utils.js"
import bcrypt from "bcrypt"
import { accessTokenGenerator, dateGenerator, refreshTokenGenerator } from "../utils/tokenGenerator.utils.js"
import { sessionModel } from "../models/session.model.js"
import { configEnv } from "../config/configurations.js"
import jwt from "jsonwebtoken"

export const loginService = async (data: LoginType) => {
    const employee = await employeeModel.findOne({
        companyEmail: data.email
    }).select("+password")

    if (!employee) throw new AppError(401, "Invalid Credentials")

    const isValid = await bcrypt.compare(data.password, employee.password)

    if (!isValid) throw new AppError(401, "Invalid Credentials")

    const accessToken = accessTokenGenerator(employee._id, employee.role)
    const refreshToken = refreshTokenGenerator(employee._id)

    const date = dateGenerator(24 * 60 * 60)

    const session = await sessionModel.findOne({ employeeId: employee._id })

    if (session) {
        session.refreshToken = refreshToken
        session.expirationDate = date
        await session.save()
    } else {
        await sessionModel.create({ employeeId: employee._id, refreshToken, expirationDate: date })
    }

    return { accessToken, refreshToken }
}

export const refreshTokenService = async (token: string | undefined) => {

    if (!token) throw new AppError(401, "Token or Session has expired.");

    let decoded = jwt.verify(token, configEnv.REFRESH_TOKEN_SECRET)

    const payload = RefreshTokenSchema.safeParse(decoded)

    if (!payload.success) {
        throw new AppError(401, "Invalid token.")
    }

    const session = await sessionModel.findOne({ employeeId: payload.data.id })

    let currentDate = new Date()

    if (!session || currentDate >= session.expirationDate) {
        throw new AppError(401, "Token or Session has expired.")
    }

    const isValidToken = await bcrypt.compare(
        token,
        session.refreshToken
    );

    if (!isValidToken) {
        throw new AppError(401, "Invalid refresh token.");
    }

    const employee = await employeeModel.findOne({ _id: payload.data.id })

    if (!employee || employee.status !== "ACTIVE") {
        throw new AppError(401, "Please login again.");
    }

    const accessToken = accessTokenGenerator(employee._id, employee.role)
    const refreshToken = refreshTokenGenerator(employee._id)

    session.refreshToken = refreshToken
    await session.save()

    let remTime = session.expirationDate.getTime() - currentDate.getTime()

    return { accessToken, refreshToken, remTime }
}

export const logoutService = async (id: Types.ObjectId) => {
    await sessionModel.findOneAndDelete({ employeeId: id })
}

export const getMeService = async (id: Types.ObjectId) => {
    const res = await employeeModel.findOne({
        _id: id
    })

    return res
}