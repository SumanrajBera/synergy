import type { Types } from "mongoose";
import { employeeModel } from "../models/employee.model.js";
import type { CreateEmployeeType } from "../types/employee.types.js";
import AppError from "../utils/error.utils.js";

export const registrationService = async (data: CreateEmployeeType) => {
    const employeeExists = await employeeModel.findOne({
        personalEmail: data.personalEmail
    })

    if (employeeExists) throw new AppError(400, "Employee with such email already exists.")

    await employeeModel.create(data)
}

export const assignRoleService = async (id: Types.ObjectId, role: "ADMIN" | "PROJECT_MANAGER" | "EMPLOYEE") => {
    await employeeModel.findOneAndUpdate({ _id: id }, { role })
}

export const getEmployeesService = async () => {
    const res = await employeeModel.find().limit(10)
    return res
}