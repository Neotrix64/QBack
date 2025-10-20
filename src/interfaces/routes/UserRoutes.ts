import { Router } from "express";
import { CreateUser } from "../controllers/UserController";
import { createTransaction, getId, changeStatus } from "../controllers/TransactionController";


const router = Router();

router.post('/transaction/create', createTransaction)
router.get('/transaction/:id', getId)
router.patch('/transaction/:id', changeStatus)

router.post("/create/profile", CreateUser)

export default router