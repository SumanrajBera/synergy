import * as zod from 'zod'
import { Types } from 'mongoose';

export const EmployeeSchema = zod.object({
    _id: zod.instanceof(Types.ObjectId),
    firstname: zod.string().trim().min(1),
    lastname: zod.string().trim().min(1),
    personalEmail: zod.email().trim().toLowerCase(),
    companyEmail: zod.email().trim().toLowerCase(),
    password: zod.string().min(8),
    role: zod.enum(["ADMIN", "PROJECT_MANAGER", "EMPLOYEE"]).default("EMPLOYEE"),
    status: zod.enum(["ACTIVE", "BLOCKED"]).default("ACTIVE"),
    createdAt: zod.date(),
    updatedAt: zod.date()
})

// Complete employee Type
export type EmployeeType = zod.infer<typeof EmployeeSchema>

// Employee before MongoDB insertion
export const CreateEmployeeSchema = EmployeeSchema.omit({
    _id: true,
    createdAt: true,
    updatedAt: true,
    companyEmail: true,
    role: true
}).extend({
    role: zod.literal("EMPLOYEE").default("EMPLOYEE")
});

// ADMIN creation for initial seed
export const AdminSchema = EmployeeSchema.omit({
    _id: true,
    createdAt: true,
    updatedAt: true,
    companyEmail: true,
    role: true,
}).extend({
    role: zod.literal("ADMIN").default("ADMIN")
});


export type CreateEmployeeType = zod.infer<typeof CreateEmployeeSchema>
// export type AdminType = zod.infer<typeof AdminSchema>