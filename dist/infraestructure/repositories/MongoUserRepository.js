"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoUserRepository = void 0;
const UserModel_1 = require("../models/UserModel");
const JWTAuthService_1 = require("../adapters/JWTAuthService");
const BcryptPassHasher_1 = require("../adapters/BcryptPassHasher");
const authService = new JWTAuthService_1.JWTAuthService();
const PasswordHasherService = new BcryptPassHasher_1.BcryptPasswordHasher();
class MongoUserRepository {
    async crear(user) {
        const emailExists = await UserModel_1.UserModel.findOne({ email: user.email });
        if (emailExists) {
            throw new Error("This email already exists");
        }
        const created = new UserModel_1.UserModel(user);
        const saved = await created.save();
        return this.toDomain(saved);
    }
    async obtenerPorId(id) {
        const userDoc = await UserModel_1.UserModel.findById(id);
        return userDoc ? this.toDomain(userDoc) : null;
    }
    async obtenerPorCorreo(email) {
        const userDoc = await UserModel_1.UserModel.findOne({ email });
        return userDoc ? this.toDomain(userDoc) : null;
    }
    async cambiarPlan(id, plan) {
        const userDoc = await UserModel_1.UserModel.findById(id);
        if (!userDoc)
            return null;
        userDoc.plan = plan;
        const updated = await userDoc.save();
        return this.toDomain(updated);
    }
    async logearse(email, password) {
        const user = await UserModel_1.UserModel.findOne({ email: email }).select('+password');
        if (!user) {
            throw new Error("Invalid credentials (email)");
        }
        const isPasswordCorrect = await PasswordHasherService.compare(password, user.password);
        if (!isPasswordCorrect) {
            throw new Error("Invalid credentials (password)");
        }
        const token = authService.generateToken({
            id: user.id,
            email: user.email,
            isAdmin: user.isAdmin
        });
        return token;
    }
    toDomain(userDoc) {
        return {
            id: userDoc._id?.toString(),
            name: userDoc.name,
            middleName: userDoc.middleName,
            lastName: userDoc.lastName,
            secondLastName: userDoc.secondLastName,
            email: userDoc.email,
            password: userDoc.password,
            monthlyIncome: userDoc.monthlyIncome,
            cargo: userDoc.cargo,
            plan: userDoc.plan,
            transactions: userDoc.transactions?.map((t) => t.toString()) ?? [],
            Budget: userDoc.budget?.map((t) => t.toString()) ?? [],
            Country: userDoc.Country,
            Type_user: userDoc.Type_user,
            isAdmin: userDoc.isAdmin,
            isActive: userDoc.isActive,
            createdAt: userDoc.createdAt,
            updatedAt: userDoc.updatedAt,
        };
    }
}
exports.MongoUserRepository = MongoUserRepository;
