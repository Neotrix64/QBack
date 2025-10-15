import { UserModel } from "../models/UserModel";
import { UserRepository } from "../../domain/repositories/UserRepository";
import { User } from "../../domain/models/User";

export class MongoUserRepository implements UserRepository {
    async crear(user: User): Promise<User>{
        const created = new UserModel(user)
        const emailExists = await UserModel.findOne({email: created.email});

        if(emailExists){
            throw new Error("This email already exists");
        }

        const saved = await created.save();

        const plain: User = {
            nombre: saved.nombre,
            segundoNombre: saved.segundoNombre,
            apellido: saved.apellido,
            segundoApellido: saved.segundoApellido,
            email: saved.email,
            password: saved.password,
            ingresoMensual: saved.ingresoMensual,
            cargo: saved.cargo,
            plan: saved.plan
        }

        return plain
    }
        async obtenerPorId(id: string): Promise<User | null> {
        const userDoc = await UserModel.findById(id);
        if (!userDoc) return null;
        return userDoc.toObject() as User;
        }


        async obtenerPorCorreo(email: string): Promise<User | null> {
            const userDoc = await UserModel.findOne({ email });
            if (!userDoc) return null;
            return userDoc.toObject() as User;
}


        async cambiarPlan(id: string, plan: string): Promise<User | null> {
            const userId = await UserModel.findById(id);
            if(!userId) return null;
            userId.plan = plan;
            const updated = await userId.save()
            return updated.toObject() as User;
        }
}