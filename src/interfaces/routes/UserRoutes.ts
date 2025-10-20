import { Router } from "express";
import { CreateUser } from "../controllers/UserController";
import { createTransaction } from "../controllers/TransactionController";


const router = Router();

router.post('/create/transaction', createTransaction)

router.post("/create/profile", CreateUser)

export default router