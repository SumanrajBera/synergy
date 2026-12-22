import { Router } from "express";
import { loginController, logoutController, profileController, refreshController, registerController } from "../controllers/auth.controller.js";

const router = Router()

router.post("/register", registerController)
router.post("/login", loginController)
router.post("/logout", logoutController)
router.post("/refresh", refreshController)
router.get("/profile", profileController)

export default router