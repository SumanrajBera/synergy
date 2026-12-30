import type { NextFunction, Request, Response } from "express";
import { CreateEmployeeSchema } from "../types/employee.types.js";
import AppError from "../utils/error.utils.js";
import { getEmployeesService, registrationService } from "../services/employees.service.js";

export const registerEmployeeController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = CreateEmployeeSchema.safeParse(req.body)

        if (!result.success) {
            throw new AppError(400, "Invalid Employee Details")
        }

        await registrationService(result.data)

        return res.status(201).json({
            message: "Employee Registration Successful."
        })
    } catch (err: unknown) {
        next(err)
    }
}

export const getEmployeesController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await getEmployeesService()

        return res.status(200).json({
            data: result
        })
    } catch (err) {
        next(err)
    }
}