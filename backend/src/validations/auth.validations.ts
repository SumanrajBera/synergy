import { Types } from 'mongoose'
import * as zod from 'zod'

export const AccessTokenSchema = zod.object({
    id: zod.string().refine(
        (value) => Types.ObjectId.isValid(value),
        'Invalid employee ID'
    ),
    role: zod.enum(['ADMIN', 'PROJECT_MANAGER', 'EMPLOYEE'])
})

export const RefreshTokenSchema = AccessTokenSchema.omit({
    role: true
})

export const LoginSchema = zod.object({
    email: zod.email().trim().toLowerCase(),
    password: zod.string().min(8),
})

export type LoginType = zod.infer<typeof LoginSchema>