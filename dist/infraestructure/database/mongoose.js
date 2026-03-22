"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.conectarDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
require("dotenv/config");
const MONGO_URI = process.env.MONGO_URI || "";
const conectarDB = async () => {
    try {
        await mongoose_1.default.connect(MONGO_URI);
        console.log("Conectado a la base de datos");
    }
    catch (error) {
        console.error("Error conectando a MongoDB:", error);
        process.exit(1);
    }
};
exports.conectarDB = conectarDB;
