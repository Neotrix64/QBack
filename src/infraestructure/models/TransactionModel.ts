import mongoose, {Schema, Document, Types} from "mongoose";

export interface TransactionDocument extends Document{
  userId: string; // Referencia a User
  amount: string;
  type: 'income' | 'expense' |  'inversion';
  category: string;
  description?: string;
  typeIncome?: string;
  typePayment?: string;
  recurrent: boolean;
  recurrentDate?: Date;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
} 

const TransactionSchema: Schema = new Schema({
    userId: {type: Types.ObjectId, required: true, ref: "user"},
    amount: {type: String, required: true},
    type: {type: String, required: true},
    category: {type: String, required: false},
    description: {type: String, required: false},
    typeIncome: {type: String, required: false},
    typePayment: {type: String, required: false},
    recurrent: {type: Boolean, required: false, default: false},
    recurrentDate: {type: Date, required: false, default: null},
    isActive: {type: Boolean, required: false, default: true}
}, {
    timestamps: true
})

export const TransactionModel = mongoose.model<TransactionDocument>('transaction', TransactionSchema)