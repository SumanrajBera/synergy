import type { NextFunction, Request, Response } from "express";
import { AssignRoleSchema, CreateEmployeeSchema } from "../types/employee.types.js";
import AppError from "../utils/error.utils.js";
import { assignRoleService, getEmployeesService, registrationService } from "../services/employees.service.js";
import mongoose from "mongoose";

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

export const assignRoleController = async (req: Request, res: Response, next: NextFunction) => {

    try {
        const employeeId = req.params.employeeId

        if (typeof employeeId !== "string" || !mongoose.isValidObjectId(employeeId)) {
            throw new AppError(400, "Invalid employee ID");
        }

        const payload = AssignRoleSchema.safeParse(req.body)

        if (!payload.success) throw new AppError(401, "Please specify correct role.")

        await assignRoleService(new mongoose.Types.ObjectId(employeeId), payload.data.role);

        res.status(200).json({
            message: `Role changed successfully for ${employeeId}`
        })
    } catch (err) {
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