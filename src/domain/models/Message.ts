export interface Message {
    id?: string;
    userId: string;
    role: "user" | "assistant" | "system";
    content: string;
    createdAt?: Date;
    updatedAt?: Date;
}
