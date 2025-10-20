import mongoose, { Schema, Document } from "mongoose";

export interface BudgetDocument extends Document {
  userId: string;
  income: number;
  needs: number;
  saving: number;
  leisure: number;
  debts: number;
  method: number;
  month: string;
  createdAt?: Date;
  updatedAt?: Date;
  isActive: boolean;
}

const BudgetSchema: Schema<BudgetDocument> = new Schema(
  {
    userId: { type: String, required: true },
    income: { type: Number, required: true },
    needs: { type: Number, required: true },
    saving: { type: Number, required: true },
    leisure: { type: Number, required: true },
    debts: { type: Number, required: true },
    method: { type: Number, required: true },
    month: { type: String, required: true },
    isActive: { type: Boolean, required: false, default: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<BudgetDocument>("Budget", BudgetSchema);
