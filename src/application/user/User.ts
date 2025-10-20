import { UserDto } from "../../domain/models/UserDto";
import { UserRepository } from "../../domain/repositories/UserRepository";
import { IPasswordHasher } from "../../domain/ports/IPasswordHasher";

export class UserApplication{
    constructor(
        private readonly userRepo: UserRepository,
        private readonly hasher: IPasswordHasher
    ){}
        async crear(user: UserDto): Promise<UserDto> {
            if(user.password){
                const hashedpassword = await this.hasher.hash(user.password);
                user.password = hashedpassword
            }
            const nuevoUsuario = await this.userRepo.crear(user);
            return nuevoUsuario;
        }
    }
