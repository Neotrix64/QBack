"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIApplication = void 0;
const UserModel_1 = require("../infraestructure/models/UserModel");
require("../infraestructure/models/TransactionModel");
require("../infraestructure/models/BudgetModel");
class AIApplication {
    constructor(aiService) {
        this.aiService = aiService;
    }
    async processUserQuery(userId, message) {
        // Obtenemos el contexto del usuario poblando sus transacciones y presupuestos
        const user = await UserModel_1.UserModel.findById(userId)
            .populate('transactions')
            .populate('budget')
            .lean();
        let context = "";
        if (user) {
            context = `
                Datos del usuario:
                - Nombre: ${user.name} ${user.lastName}
                - Ingreso Mensual: ${user.monthlyIncome}
                - Plan: ${user.plan}
                
                Transacciones recientes:
                ${user.transactions ? JSON.stringify(user.transactions.slice(0, 10)) : 'Ninguna'}
                
                Presupuestos:
                ${user.budget ? JSON.stringify(user.budget) : 'Ninguno'}
            `;
        }
        return await this.aiService.chat(message, context);
    }
}
exports.AIApplication = AIApplication;
