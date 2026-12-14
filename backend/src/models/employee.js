import mongoose from 'mongoose'
import bcrypt from 'bcrypt'

const employeeSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["ADMIN", "PROJECT_MANAGER", "EMPLOYEE"],
        default: "EMPLOYEE"
    },
    password: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["ACTIVE", "BLOCKED"],
        default: "ACTIVE"
    }
})

employeeSchema.pre("save", async function () {
    if (!this.isModified("password")) return

    this.password = await bcrypt.hash(this.password, 10)
})

export const employeeModel = mongoose.model("Employee", employeeSchema)