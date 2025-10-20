import {UserDto} from "../models/UserDto";

export interface UserRepository {
    crear(user: UserDto): Promise<UserDto>;
    obtenerPorId(id: string): Promise<UserDto | null>;
    obtenerPorCorreo(email: string): Promise<UserDto | null>;
    cambiarPlan(id: string, plan: string): Promise<UserDto | null>;
}