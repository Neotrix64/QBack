"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const UserController_1 = require("../controllers/UserController");
const TransactionController_1 = require("../controllers/TransactionController");
const BudgetController_1 = require("../controllers/BudgetController");
const TaxesController_1 = require("../controllers/TaxesController");
const CountryController_1 = require("../controllers/CountryController");
const AIController_1 = require("../controllers/AIController");
const JWT_1 = require("../middlewares/JWT");
const router = (0, express_1.Router)();
// Rate limiter GENERAL
const generalLimiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 200,
    message: {
        error: 'Too many requests, try again in some minutes'
    },
    standardHeaders: true,
    legacyHeaders: false,
});
// Limitador para autenticacion
const authLimiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 10,
    message: {
        error: 'Too many requests, try again in 15 minutes'
    },
    skipSuccessfulRequests: true,
});
// Limitador para escritura post/patch
const writeLimiter = (0, express_rate_limit_1.default)({
    windowMs: 5 * 60 * 1000, // 5 minutos
    max: 30,
    message: {
        error: 'Too many requests, wait some minutes'
    }
});
// Limitador para los GET
const readLimiter = (0, express_rate_limit_1.default)({
    windowMs: 1 * 60 * 1000, // 1 minuto
    max: 4,
    message: {
        error: 'Too many requests, try again in some minutes'
    }
});
// LIMITE GENERAL
router.use(generalLimiter);
// RUTAS PUBLICAS
router.post("/profile/create", authLimiter, UserController_1.CreateUser);
router.post("/profile/log", authLimiter, UserController_1.logIn);
// RUTAS PROTEGIDAS
// TRANSACCIONES
router.post('/transaction/create', JWT_1.verifyToken, JWT_1.verifyAdmin, writeLimiter, TransactionController_1.createTransaction);
router.get('/transaction/:id', JWT_1.verifyToken, JWT_1.verifyAdmin, readLimiter, TransactionController_1.getId);
router.patch('/transaction/:id', JWT_1.verifyToken, JWT_1.verifyAdmin, writeLimiter, TransactionController_1.changeStatus);
// PRESUPUESTO
router.post('/budget/create', JWT_1.verifyToken, JWT_1.verifyAdmin, writeLimiter, BudgetController_1.createBudget);
router.get('/budget/:id', JWT_1.verifyToken, JWT_1.verifyAdmin, readLimiter, BudgetController_1.getBudget);
router.patch('/budget/:id', JWT_1.verifyToken, JWT_1.verifyAdmin, writeLimiter, BudgetController_1.changeBudgetStatus);
// IMPUESTOS
router.post('/tax/create', JWT_1.verifyToken, JWT_1.verifyAdmin, writeLimiter, TaxesController_1.createTax);
router.get('/tax/:id', JWT_1.verifyToken, readLimiter, TaxesController_1.getTaxById);
router.patch('/tax/:id', JWT_1.verifyToken, writeLimiter, TaxesController_1.changeTaxStatus);
// PAISES
router.post('/country/create', JWT_1.verifyToken, JWT_1.verifyAdmin, writeLimiter, CountryController_1.createCountry);
router.get('/country/all', JWT_1.verifyToken, readLimiter, CountryController_1.getCountries);
router.get('/country/:id', JWT_1.verifyToken, readLimiter, CountryController_1.getCountryById);
router.patch('/country/:id', JWT_1.verifyToken, JWT_1.verifyAdmin, writeLimiter, CountryController_1.updateCountry);
// AI
router.post('/ai/chat', JWT_1.verifyToken, readLimiter, AIController_1.chatWithAI);
exports.default = router;
