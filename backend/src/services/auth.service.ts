import type { Types } from "mongoose"
import { employeeModel } from "../models/employee.model.js"
import type { LoginType } from "../validations/auth.validations.js"
import AppError from "../utils/error.utils.js"
import bcrypt from "bcrypt"
import { accessTokenGenerator, dateGenerator, refreshTokenGenerator } from "../utils/tokenGenerator.utils.js"
import { sessionModel } from "../models/session.model.js"

export const loginService = async (data: LoginType) => {
    const employee = await employeeModel.findOne({
        companyEmail: data.email
    }).select("+password")

    if (!employee) throw new AppError(401, "Invalid Credentials")

    const isValid = await bcrypt.compare(data.password, employee.password)

    if (!isValid) throw new AppError(401, "Invalid Credentials")

    const accessToken = accessTokenGenerator(employee._id, employee.role)
    const refreshToken = refreshTokenGenerator(employee._id, employee.role)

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

export const getMeService = async (id: Types.ObjectId) => {
    const res = await employeeModel.findOne({
        _id: id
    })

    return res
}