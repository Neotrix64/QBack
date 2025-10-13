import mongoose, {Schema, Document} from "mongoose";

export interface UserDocument extends Document {
    nombre: string;
    segundoNombre: string;
    apellido: string;
    segundoApellido: string;
    email: string;
    password: string,
    ingresoMensual: string,
    cargo: string,
    plan: string
}

const UserSchema: Schema = new Schema({
    nombre: {type: String, required: true, unique: false},
    segundoNombre: {type: String, required: false, unique: false},
    apellido: {type: String, required: true, unique: false},
    segundoApellido: {type: String, required: false, unique: false},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true, unique: false},
    ingresoMensual: {type: String, required: true, unique: false},
    cargo: {type: String, required: false, unique: false},
    plan: {type: String, required: true, unique: false, default: "free"}
})

export const UserModel = mongoose.model<UserDocument>('user', UserSchema)