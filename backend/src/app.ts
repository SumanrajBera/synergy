import express, { type NextFunction, type Request, type Response } from 'express'
import cookieParser from 'cookie-parser'
import authRouter from './routes/auth.routes.js'
import employeesRouter from './routes/employees.routes.js'
import AppError from './utils/error.utils.js'

export const app = express()

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", authRouter)
app.use("/api/employees", employeesRouter)

app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof AppError) {
        return res.status(err.status).json({
            message: err.message
        })
    }

    console.error(err)

    return res.status(500).json({
        message: "Internal Server Error"
    })
})