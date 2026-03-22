"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoChatRepository = void 0;
const ChatModel_1 = require("../models/ChatModel");
class MongoChatRepository {
    async save(message) {
        const created = new ChatModel_1.ChatModel(message);
        const saved = await created.save();
        return this.toDomain(saved);
    }
    async getRecentByUser(userId, limit) {
        const docs = await ChatModel_1.ChatModel.find({ userId })
            .sort({ createdAt: -1 })
            .limit(limit)
            .exec();
        // Los revertimos para que estén en orden cronológico (los más antiguos primero)
        return docs.reverse().map(doc => this.toDomain(doc));
    }
    toDomain(doc) {
        return {
            id: doc._id?.toString(),
            userId: doc.userId?.toString(),
            role: doc.role,
            content: doc.content,
            createdAt: doc.createdAt,
            updatedAt: doc.updatedAt
        };
    }
}
exports.MongoChatRepository = MongoChatRepository;
