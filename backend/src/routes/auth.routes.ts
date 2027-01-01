import { Router } from "express";
import { loginController, logoutController, getMeController, refreshController } from "../controllers/auth.controller.js";
import { verifyUser } from "../middlewares/auth.middlewares.js";

const router = Router()

router.post("/login", loginController)
router.post("/logout", verifyUser, logoutController)
router.post("/refresh", refreshController)
router.get("/me", verifyUser, getMeController)

export default router