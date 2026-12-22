import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
import type { EmployeeType } from '../types/auth.types.js'

const employeeSchema = new mongoose.Schema<EmployeeType>({
    firstname: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        enum: ["ADMIN", "PROJECT_MANAGER", "EMPLOYEE"],
        default: "EMPLOYEE"
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    status: {
        type: String,
        enum: ["ACTIVE", "BLOCKED"],
        default: "ACTIVE"
    },
    isApproved: {
        type: Boolean,
        required: true,
        default: false
    }
}, { timestamps: true })

employeeSchema.pre("save", async function () {
    if (!this.isModified("password")) return

    this.password = await bcrypt.hash(this.password, 10)
})

export const employeeModel = mongoose.model("Employee", employeeSchema)