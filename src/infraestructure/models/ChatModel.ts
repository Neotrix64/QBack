import mongoose, { Schema, Document, Types } from "mongoose";

export interface ChatDocument extends Document {
    userId: Types.ObjectId;
    role: string;
    content: string;
    createdAt?: Date;
    updatedAt?: Date;
}

const ChatSchema: Schema = new Schema({
    userId: { type: Types.ObjectId, required: true, ref: "user" },
    role: { type: String, required: true, enum: ["user", "assistant", "system"] },
    content: { type: String, required: true }
}, {
    timestamps: true
});

export const ChatModel = mongoose.model<ChatDocument>('chat', ChatSchema);
