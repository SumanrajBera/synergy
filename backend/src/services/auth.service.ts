import type { Types } from "mongoose"
import { employeeModel } from "../models/employee.model.js"

export const getMeService = async (id: Types.ObjectId) => {
    const res = await employeeModel.findOne({
        _id: id
    })

    return res
}