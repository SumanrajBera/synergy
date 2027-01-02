import { Router } from "express";
import { assignRoleController, getEmployeesController, registerEmployeeController } from "../controllers/employees.controller.js";
import { isAdmin, verifyUser } from "../middlewares/auth.middlewares.js";

const router = Router()

router.post("/", verifyUser, isAdmin, registerEmployeeController)
router.post("/:employeeId/assignRole", verifyUser, isAdmin, assignRoleController)
router.get("/", verifyUser, getEmployeesController)

export default router