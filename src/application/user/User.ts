import { UserModel } from "../../infraestructure/models/UserModel";
import { UserRepository } from "../../domain/repositories/UserRepository";
import { IPasswordHasher } from "../../domain/ports/IPasswordHasher";
import { User } from "../../domain/models/User";

export class UserApplication{
    constructor(
        private readonly userRepo: UserRepository,
        private readonly hasher: IPasswordHasher,
    ){}
        async crear(user: User): Promise<User> {
            if(user.password){
                const hashedpassword = await this.hasher.hash(user.password);
                user.password = hashedpassword
            }
            const nuevoUsuario = await this.userRepo.crear(user);
            return nuevoUsuario;
        }

        async logearse(email: string, password: string): Promise<string>{
            const token = await this.userRepo.logearse(email, password);
            return token
        }
    }
