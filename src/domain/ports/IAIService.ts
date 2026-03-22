import { Message } from "../models/Message";

export interface IAIService {
    chat(message: string, context?: string, history?: Message[]): Promise<string>;
}
