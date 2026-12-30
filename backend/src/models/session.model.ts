import mongoose from "mongoose";
import type { SessionType } from "../types/session.types.js";
import bcrypt from "bcrypt"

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

sessionSchema.pre("save", async function () {
    if (!this.isModified("refreshToken")) return

    this.refreshToken = await bcrypt.hash(this.refreshToken, 10)
})

sessionSchema.index({ expirationDate: 1 }, { expireAfterSeconds: 0 })

export const sessionModel = mongoose.model("Session", sessionSchema)