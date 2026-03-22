"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GroqAdapter = void 0;
const groq_sdk_1 = __importDefault(require("groq-sdk"));
class GroqAdapter {
    constructor() {
        this.groq = new groq_sdk_1.default({ apiKey: process.env.GROQ_API_KEY });
    }
    async chat(message, context, history = []) {
        const systemPrompt = `Eres un asistente de call center inteligente y profesional. 
        Tu trabajo es:
        - Resolver consultas de clientes de manera clara y eficiente
        - Ser empático pero conciso
        - Proporcionar soluciones prácticas
        - Mantener un tono profesional pero amigable
        - Si no sabes algo, ser honesto al respecto

        ${context ? `Contexto adicional sobre el usuario: ${context}` : ''}`;
        const formattedHistory = history.map(msg => ({
            role: msg.role,
            content: msg.content
        }));
        const messagesPayload = [
            {
                role: "system",
                content: systemPrompt
            },
            ...formattedHistory,
            {
                role: "user",
                content: message,
            },
        ];
        try {
            const completion = await this.groq.chat.completions.create({
                messages: messagesPayload,
                model: "openai/gpt-oss-20b",
            });
            return completion.choices[0]?.message?.content || "Lo siento, no pude generar una respuesta.";
        }
        catch (error) {
            console.error('Error en GroqAdapter:', error);
            return "Lo siento, ocurrió un error al procesar tu solicitud con la IA.";
        }
    }
}
exports.GroqAdapter = GroqAdapter;
