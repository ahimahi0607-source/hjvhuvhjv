import { Router } from "express";
import UserController from "../controllers/UserController.js";
import auth from "../middleware/auth.js";

const router = Router()

router.post("/api/auth/register",UserController.register ) 
router.post("/api/auth/login", UserController.login )
router.get("/api/profile", auth.authUser, UserController.getMe )


export default router;