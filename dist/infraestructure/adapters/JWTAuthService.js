"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JWTAuthService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = require("dotenv");
(0, dotenv_1.configDotenv)();
class JWTAuthService {
    constructor() {
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not defined in the environment variables.");
        }
        this.secret = process.env.JWT_SECRET;
        this.expiresIn = "1d";
    }
    generateToken(payload) {
        const options = { expiresIn: this.expiresIn };
        return jsonwebtoken_1.default.sign(payload, this.secret, options);
    }
}
exports.JWTAuthService = JWTAuthService;
