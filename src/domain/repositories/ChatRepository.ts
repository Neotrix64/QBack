import { Message } from "../models/Message";

export interface ChatRepository {
    save(message: Message): Promise<Message>;
    getRecentByUser(userId: string, limit: number): Promise<Message[]>;
}
