import { Router } from "express";
import rateLimit from "express-rate-limit";
import { CreateUser, logIn } from "../controllers/UserController";
import { createTransaction, getId, changeStatus } from "../controllers/TransactionController";
import { createBudget, getBudget, changeBudgetStatus } from "../controllers/BudgetController";
import { createTax, getTaxById, changeTaxStatus } from "../controllers/TaxesController";
import { createCountry, getCountries, getCountryById, updateCountry } from "../controllers/CountryController";
import { chatWithAI } from "../controllers/AIController";
import { verifyToken, verifyAdmin } from "../middlewares/JWT"

const router = Router();

// Rate limiter GENERAL
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 200,
  message: {
    error: 'Too many requests, try again in some minutes'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Limitador para autenticacion
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 10,
  message: {
    error: 'Too many requests, try again in 15 minutes'
  },
  skipSuccessfulRequests: true,
});

// Limitador para escritura post/patch
const writeLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutos
  max: 30,
  message: {
    error: 'Too many requests, wait some minutes'
  }
});

// Limitador para los GET
const readLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minuto
  max: 4,
  message: {
    error: 'Too many requests, try again in some minutes'
  }
});

// LIMITE GENERAL
router.use(generalLimiter);

// RUTAS PUBLICAS

router.post("/profile/create", authLimiter, CreateUser);
router.post("/profile/log", authLimiter, logIn);

// RUTAS PROTEGIDAS

// TRANSACCIONES
router.post('/transaction/create', verifyToken, verifyAdmin, writeLimiter, createTransaction);
router.get('/transaction/:id', verifyToken, verifyAdmin, readLimiter, getId);
router.patch('/transaction/:id', verifyToken, verifyAdmin, writeLimiter, changeStatus);

// PRESUPUESTO
router.post('/budget/create', verifyToken, verifyAdmin, writeLimiter, createBudget);
router.get('/budget/:id', verifyToken, verifyAdmin, readLimiter, getBudget);
router.patch('/budget/:id', verifyToken, verifyAdmin, writeLimiter, changeBudgetStatus);

// IMPUESTOS
router.post('/tax/create', verifyToken, verifyAdmin, writeLimiter, createTax);
router.get('/tax/:id', verifyToken, readLimiter, getTaxById);
router.patch('/tax/:id', verifyToken, writeLimiter, changeTaxStatus);

// PAISES
router.post('/country/create', verifyToken, verifyAdmin, writeLimiter, createCountry);
router.get('/country/all', verifyToken, readLimiter, getCountries);
router.get('/country/:id', verifyToken, readLimiter, getCountryById);
router.patch('/country/:id', verifyToken, verifyAdmin, writeLimiter, updateCountry);

// AI
router.post('/ai/chat', verifyToken, readLimiter, chatWithAI);

export default router;