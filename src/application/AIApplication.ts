import { IAIService } from "../domain/ports/IAIService";
import { UserModel } from "../infraestructure/models/UserModel";
import "../infraestructure/models/TransactionModel";
import "../infraestructure/models/BudgetModel";

export class AIApplication {
    constructor(private readonly aiService: IAIService) {}

    async processUserQuery(userId: string, message: string): Promise<string> {
        // Obtenemos el contexto del usuario poblando sus transacciones y presupuestos
        const user = await UserModel.findById(userId)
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
