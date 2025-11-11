import mongoose, { Schema, Document } from "mongoose";

export interface CountryDocument extends Document {

  countryid: string;
  name: string; // Ejemplo: Haiti, Venezuela
  iSO_Code: string; // Ej: "DO", "US", "MX"
  coin: string; // Ej: "DOP", "USD", "MXN"
  taxes?: string[];
  createdAt?: Date;
  updatedAt?: Date;
  isActive: boolean;
}

const CountrySchema: Schema<CountryDocument> = new Schema(
  {
    countryid: { type: String, required: true, unique:true },
    name: { type: String, required: true },
    iSO_Code: { type: String, required: true },
    coin: { type: String, required: true },
    taxes: [{ type: Schema.Types.ObjectId, ref: "Taxes"}],
    isActive: { type: Boolean, required: false, default: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<CountryDocument>("Country", CountrySchema);
