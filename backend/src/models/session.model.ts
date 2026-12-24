import mongoose from "mongoose";
import type { SessionType } from "../types/session.types.js";

const sessionSchema = new mongoose.Schema<SessionType>({
    employeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true,
        unique: true
    },
    refreshToken: {
        type: String,
        required: true
    },
    expirationDate: {
        type: Date,
        required: true
    }
})

sessionSchema.index({ expirationDate: 1 }, { expireAfterSeconds: 0 })

export const sessionModel = mongoose.model("Session", sessionSchema)