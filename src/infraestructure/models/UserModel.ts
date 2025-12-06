import mongoose, {Schema, Document, Types} from "mongoose";

export interface UserDocument extends Document {
    name: string;
    middleName?: string;
    lastName: string;
    secondLastName?: string;
    email: string;
    password: string,
    monthlyIncome: string,
    cargo?: string,
    transactions?: string[],
    budget?: string[],
    plan: string
    Country : string;
    Type_user : string;
    createdAt?: Date;
    updatedAt?: Date;
    isAdmin?: boolean,
    isActive: string,
}

const UserSchema: Schema = new Schema({
    name: {type: String, required: true, unique: false},
    middleName: {type: String, required: false, unique: false},
    lastName: {type: String, required: true, unique: false},
    secondLastName: {type: String, required: false, unique: false},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true, unique: false, select: false},
    monthlyIncome: {type: String, required: true, unique: false},
    cargo: {type: String, required: false, unique: false},
    transactions: [{ type: Types.ObjectId, ref: "Transaction" }],
    budget: [{type: Types.ObjectId, ref: "Budget"}],
    plan: {type: String, required: true, unique: false, default: "free"},
    Country : {type : String, required: true, unique: true},
    Type_user : {type : String , required : true , unique: true},
    isAdmin: {type: Boolean, required: false, unique: false, default: false},
    isActive: {type: Boolean, required: false, unique: false, default: true}
},{
    timestamps: true
});

export const UserModel = mongoose.model<UserDocument>('user', UserSchema)