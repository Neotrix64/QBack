import mongoose, { Schema, Document } from "mongoose";

export interface TipsDocument extends Document {

  userid: string;
  message: string;
  category: string;
  createdAt?: Date;
  updatedAt?: Date;
  isActive: boolean;
}

const TipsSchema: Schema<TipsDocument> = new Schema(
  {
    userid: { type: String, required: true },
    message: { type: String, required: true },
    category: { type: String, required: true },
    isActive: { type: Boolean, required: false, default: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<TipsDocument>("Tips", TipsSchema);
