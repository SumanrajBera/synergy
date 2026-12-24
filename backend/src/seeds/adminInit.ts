import mongoose from "mongoose";
import { employeeModel } from "../models/employee.model.js";
import { AdminSchema } from "../types/employee.types.js";
import 'dotenv/config';

async function createAdmin() {
    try {
        const mongoUri = process.env.MONGO_URI;

        if (!mongoUri) {
            throw new Error("MONGO_URI is not configured");
        }

        await mongoose.connect(mongoUri)

        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (!adminEmail) {
            throw new Error("Admin details are not configured");
        }

        if (!adminPassword) {
            throw new Error("Admin details are not configured");
        }

        const existingAdmin = await employeeModel.findOne({
            personalEmail: adminEmail
        });

        if (existingAdmin) {
            console.log("Admin already exists. Skipping seed.");
            return;
        }

        const adminData = AdminSchema.parse({
            firstname: "Admin",
            lastname: "User",
            personalEmail: process.env.ADMIN_EMAIL,
            password: process.env.ADMIN_PASSWORD
        });

        await employeeModel.create(adminData);

        console.log("Admin created successfully.");

    } catch (error) {
        console.error("Admin seeding failed:", error);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin()