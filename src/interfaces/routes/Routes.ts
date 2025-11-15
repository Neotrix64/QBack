import { Router } from "express";
import { CreateUser, logIn } from "../controllers/UserController";
import { createTransaction, getId, changeStatus } from "../controllers/TransactionController";
import { createBudget, getBudget, changeBudgetStatus } from "../controllers/BudgetController";
import { createTax, getTaxById, changeTaxStatus } from "../controllers/TaxesController";
import { createCountry, getCountries, getCountryById, updateCountry } from "../controllers/CountryController";

const router = Router();

router.post("/profile/create", CreateUser)
router.post("/profile/log", logIn)

router.post('/transaction/create', createTransaction)
router.get('/transaction/:id', getId)
router.patch('/transaction/:id', changeStatus)

router.post('/budget/create', createBudget)
router.get('/budget/:id', getBudget)
router.patch('/budget/:id', changeBudgetStatus)

router.post('/tax/create', createTax)
router.get('/tax/:id', getTaxById)
router.patch('/tax/:id', changeTaxStatus)

router.post('/country/create', createCountry);
router.get('/country/all', getCountries);
router.get('/country/:id', getCountryById);
router.patch('/country/:id', updateCountry);


export default router