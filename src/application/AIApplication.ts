import { IAIService } from "../domain/ports/IAIService";
import { UserModel } from "../infraestructure/models/UserModel";
import "../infraestructure/models/TransactionModel";
import "../infraestructure/models/BudgetModel";

import { ChatRepository } from "../domain/repositories/ChatRepository";

export class AIApplication {
    constructor(
        private readonly aiService: IAIService,
        private readonly chatRepo: ChatRepository
    ) {}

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

        // Obtener historial de chat
        const history = await this.chatRepo.getRecentByUser(userId, 10);

        // Llamar a Groq con el historial incluido
        const responseMessage = await this.aiService.chat(message, context, history);

        // Guardar ambos mensajes asíncronamente (sin bloquear la respuesta)
        Promise.all([
            this.chatRepo.save({
                userId,
                role: "user",
                content: message
            }),
            this.chatRepo.save({
                userId,
                role: "assistant",
                content: responseMessage
            })
        ]).catch(err => console.error("Error guardando el historial de chat:", err));

        return responseMessage;
    }
}
