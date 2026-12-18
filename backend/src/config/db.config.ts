import mongoose from "mongoose";
import { configEnv } from "./configurations.js";

export const connectToDB = async () => {
    await mongoose.connect(configEnv.MONGO_URI)
    console.log("Connected to DB")
}