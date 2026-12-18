import * as zod from 'zod'
import { ObjectId } from 'mongodb'

export const EmployeeSchema = zod.object({
    _id: zod.instanceof(ObjectId),
    firstname: zod.string().trim().min(1),
    lastname: zod.string().trim().min(1),
    email: zod.email().trim().toLowerCase(),
    password: zod.string().min(8),
    role: zod.enum(["ADMIN", "PROJECT_MANAGER", "EMPLOYEE"]).default("EMPLOYEE"),
    status: zod.enum(["ACTIVE", "BLOCKED"]).default("ACTIVE"),
    createdAt: zod.date(),
    updatedAt: zod.date()
})

// Complete employee
export type EmployeeType = zod.infer<typeof EmployeeSchema>

// Employee before MongoDB insertion
export const CreateEmployeeSchema = EmployeeSchema.omit({
    _id: true,
    createdAt: true,
    updatedAt: true
})

export type CreateEmployeeType = zod.infer<typeof CreateEmployeeSchema>