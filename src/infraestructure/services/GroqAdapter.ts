import Groq from "groq-sdk";
import { IAIService } from "../../domain/ports/IAIService";
import { Message } from "../../domain/models/Message";

export class GroqAdapter implements IAIService {
    private groq: Groq;

    constructor() {
        this.groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    }

    async chat(message: string, context?: string, history: Message[] = []): Promise<string> {
        const systemPrompt = `Eres un asistente de call center inteligente y profesional. 
        Tu trabajo es:
        - Resolver consultas de clientes de manera clara y eficiente
        - Ser empático pero conciso
        - Proporcionar soluciones prácticas
        - Mantener un tono profesional pero amigable
        - Si no sabes algo, ser honesto al respecto

        ${context ? `Contexto adicional sobre el usuario: ${context}` : ''}`;

        const formattedHistory = history.map(msg => ({
            role: msg.role as 'user' | 'assistant' | 'system',
            content: msg.content
        }));

        const messagesPayload: any[] = [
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
            
        } catch (error) {
            console.error('Error en GroqAdapter:', error);
            return "Lo siento, ocurrió un error al procesar tu solicitud con la IA.";
        }
    }
}
