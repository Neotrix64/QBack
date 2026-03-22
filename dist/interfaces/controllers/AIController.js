"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatWithAI = void 0;
const AIApplication_1 = require("../../application/AIApplication");
const GroqAdapter_1 = require("../../infraestructure/services/GroqAdapter");
const aiService = new GroqAdapter_1.GroqAdapter();
const aiApp = new AIApplication_1.AIApplication(aiService);
const chatWithAI = async (req, res) => {
    try {
        const { message } = req.body;
        // Obtenemos el userId desde el token validado (verifyToken lo pone en req.user)
        let userId = req.user?.id;
        // Asumiendo que el middleware agrega datos al body
        if (!message) {
            res.status(400).json({ error: "Message is required" });
            return;
        }
        const response = await aiApp.processUserQuery(userId, message);
        res.status(200).json({ response });
    }
    catch (error) {
        console.error("Error in chatWithAI controller:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};
exports.chatWithAI = chatWithAI;
