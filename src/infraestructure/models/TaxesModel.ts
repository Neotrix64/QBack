import mongoose, { Schema, Document } from "mongoose";

export interface TaxesDocument extends Document {
  countryid?: string;
  name: string; // Ej: "ISR", "AFP", "IVA"
  rate: number; // Ej: 0.15 = 15%
  exemptAmount?: number; // Optional
  userType: string; // e.g., "employee", "freelancer", "company"
  isAutomaticallyWithheld: boolean;
  validFrom: Date; // válido desde
  validUntil?: Date; // válido hasta
  createdAt?: Date;
  updatedAt?: Date;
  isActive: boolean;
}

const TaxesSchema: Schema<TaxesDocument> = new Schema(
  {
    countryid: {type: Schema.Types.ObjectId, required: true, ref: "Country" },
    name: { type: String, required: true },
    rate: { type: Number, required: true },
    exemptAmount: { type: Number, required: false },
    userType: { type: String, required: true },
    isAutomaticallyWithheld: { type: Boolean, required: true },
    validFrom: { type: Date, required: true, default: Date.now }, //ME HAGO UN REMINDER DE CAMBIAR ESTE DATE
    validUntil: { type: Date, required: false },
    isActive: { type: Boolean, required: false, default: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<TaxesDocument>("Taxes", TaxesSchema);
