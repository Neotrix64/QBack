import { ChatModel } from "../models/ChatModel";
import { ChatRepository } from "../../domain/repositories/ChatRepository";
import { Message } from "../../domain/models/Message";

export class MongoChatRepository implements ChatRepository {
    async save(message: Message): Promise<Message> {
        const created = new ChatModel(message);
        const saved = await created.save();
        return this.toDomain(saved);
    }

    async getRecentByUser(userId: string, limit: number): Promise<Message[]> {
        const docs = await ChatModel.find({ userId })
            .sort({ createdAt: -1 })
            .limit(limit)
            .exec();
            
        // Los revertimos para que estén en orden cronológico (los más antiguos primero)
        return docs.reverse().map(doc => this.toDomain(doc));
    }

    private toDomain(doc: any): Message {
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
