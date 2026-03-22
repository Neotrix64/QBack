"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserApplication = void 0;
class UserApplication {
    constructor(userRepo, hasher) {
        this.userRepo = userRepo;
        this.hasher = hasher;
    }
    async crear(user) {
        if (user.password) {
            const hashedpassword = await this.hasher.hash(user.password);
            user.password = hashedpassword;
        }
        const nuevoUsuario = await this.userRepo.crear(user);
        return nuevoUsuario;
    }
    async logearse(email, password) {
        const token = await this.userRepo.logearse(email, password);
        return token;
    }
}
exports.UserApplication = UserApplication;
