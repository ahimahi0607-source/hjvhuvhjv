import { Router } from "express";

import ProductController from "../controllers/ProductController.js";
import auth from "../middleware/auth.js";

const router = Router();


router.get("/", ProductController.GetAll)
router.post ("/create",auth.authUser, ProductController.Create)
router.get(":id", ProductController.GetById)
router.patch(":id", ProductController.Update)
router.delete(":id", ProductController.Delete)



export default router;
