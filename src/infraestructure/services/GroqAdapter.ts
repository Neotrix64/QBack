import Groq from "groq-sdk";
import { IAIService } from "../../domain/ports/IAIService";

export class GroqAdapter implements IAIService {
    private groq: Groq;

    constructor() {
        this.groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    }

    async chat(message: string, context?: string): Promise<string> {
        const systemPrompt = `Eres un asistente de call center inteligente y profesional. 
        Tu trabajo es:
        - Resolver consultas de clientes de manera clara y eficiente
        - Ser empático pero conciso
        - Proporcionar soluciones prácticas
        - Mantener un tono profesional pero amigable
        - Si no sabes algo, ser honesto al respecto

        ${context ? `Contexto adicional sobre el usuario: ${context}` : ''}`;

        try {
            const completion = await this.groq.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: systemPrompt
                    },
                    {
                        role: "user",
                        content: message,
                    },
                ],
                model: "openai/gpt-oss-20b",
            });

            return completion.choices[0]?.message?.content || "Lo siento, no pude generar una respuesta.";
            
        } catch (error) {
            console.error('Error en GroqAdapter:', error);
            return "Lo siento, ocurrió un error al procesar tu solicitud con la IA.";
        }
    }
}
