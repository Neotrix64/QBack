import { Router } from "express";
import { CreateUser, logIn } from "../controllers/UserController";
import { createTransaction, getId, changeStatus } from "../controllers/TransactionController";
import { createBudget, getBudget, changeBudgetStatus } from "../controllers/BudgetController";
import { createTaxe, getTaxeById, changeTaxeStatus } from "../controllers/TaxesController";

const router = Router();

router.post("/profile/create", CreateUser)
router.post("/profile/log", logIn)

router.post('/transaction/create', createTransaction)
router.get('/transaction/:id', getId)
router.patch('/transaction/:id', changeStatus)

router.post('/budget/create', createBudget)
router.get('/budget/:id', getBudget)
router.patch('/budget/:id', changeBudgetStatus)

router.post('/taxes/create', createTaxe)
router.get('/taxes/:id', getTaxeById)
router.patch('/taxes/:id', changeTaxeStatus)

export default router