"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyAdmin = exports.verifyToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = require("dotenv");
(0, dotenv_1.configDotenv)();
const verifyToken = (req, res, next) => {
    try {
        // Obtener el token del header Authorization
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({
                error: 'Non existent token'
            });
        }
        const token = authHeader.split(' ')[1];
        if (!token) {
            return res.status(401).json({
                error: 'invalid token format'
            });
        }
        // Verificar el token
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error("JWT_SECRET is not defined in the environment variables.");
        }
        const decoded = jsonwebtoken_1.default.verify(token, secret);
        // Agregar los datos del usuario al request
        req.user = {
            id: decoded.id,
            email: decoded.email,
            isAdmin: decoded.isAdmin
        };
        next();
    }
    catch (error) {
        if (error instanceof jsonwebtoken_1.default.TokenExpiredError) {
            return res.status(401).json({
                error: 'Token expired'
            });
        }
        if (error instanceof jsonwebtoken_1.default.JsonWebTokenError) {
            return res.status(401).json({
                error: 'Token invalid'
            });
        }
        return res.status(500).json({
            error: 'Error in token verification'
        });
    }
};
exports.verifyToken = verifyToken;
//ESTE CONTROLADOR LO TERMINARE DE IMPLEMENTAR EN VERSIONES FUTURAS
const verifyAdmin = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            error: 'No autenticado'
        });
    }
    const isAdmin = req.user.isAdmin;
    if (!isAdmin) {
        return res.status(403).json({
            error: 'No tienes permisos de administrador'
        });
    }
    next();
};
exports.verifyAdmin = verifyAdmin;
