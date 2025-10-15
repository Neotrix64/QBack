import { Router } from "express";
import { CreateUser } from "../controllers/UserController";

const router = Router();

router.post("/create/profile", CreateUser)

export default router