import * as zod from 'zod'
import { Types } from 'mongoose';

export const SessionSchema = zod.object({
    _id: zod.instanceof(Types.ObjectId),
    employeeId: zod.instanceof(Types.ObjectId),
    refreshToken: zod.string(),
    expirationDate: zod.date()
});

export type SessionType = zod.infer<typeof SessionSchema>