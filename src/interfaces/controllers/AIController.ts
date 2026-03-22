import { Request, Response } from "express";
import { AIApplication } from "../../application/AIApplication";
import { GroqAdapter } from "../../infraestructure/services/GroqAdapter";
import { MongoChatRepository } from "../../infraestructure/repositories/MongoChatRepository";

const aiService = new GroqAdapter();
const chatRepo = new MongoChatRepository();
const aiApp = new AIApplication(aiService, chatRepo);

export const chatWithAI = async (req: Request, res: Response): Promise<void> => {
    try {
        const { message } = req.body;
        // Obtenemos el userId desde el token validado (verifyToken lo pone en req.user)
        let userId = req.user?.id;
        
        // Asumiendo que el middleware agrega datos al body
        if(!message) {
            res.status(400).json({ error: "Message is required" });
            return;
        }

        const response = await aiApp.processUserQuery(userId as string, message);
        res.status(200).json({ response });
    } catch (error) {
        console.error("Error in chatWithAI controller:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};
