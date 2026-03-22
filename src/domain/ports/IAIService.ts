export interface IAIService {
    chat(message: string, context?: string): Promise<string>;
}
