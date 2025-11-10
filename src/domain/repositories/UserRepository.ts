import {User} from "../models/User";

export interface UserRepository {
    crear(user: User): Promise<User>;
    obtenerPorId(id: string): Promise<User | null>;
    obtenerPorCorreo(email: string): Promise<User | null>;
    cambiarPlan(id: string, plan: string): Promise<User | null>;
    logearse(email: string, password: string): Promise<string>;
}