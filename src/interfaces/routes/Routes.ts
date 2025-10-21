import { Router } from "express";
import { CreateUser } from "../controllers/UserController";
import { createTransaction, getId, changeStatus } from "../controllers/TransactionController";
import { createBudget } from "../controllers/BudgetController";

const router = Router();

router.post("/create/profile", CreateUser)

router.post('/transaction/create', createTransaction)
router.get('/transaction/:id', getId)
router.patch('/transaction/:id', changeStatus)

router.post('/budget/create', createBudget)

export default router