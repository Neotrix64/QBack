import { UserModel } from "../models/UserModel";
import { UserRepository } from "../../domain/repositories/UserRepository";
import { User } from "../../domain/models/User";
import { JWTAuthService } from "../adapters/JWTAuthService";
import {BcryptPasswordHasher} from "../adapters/BcryptPassHasher"

  const authService = new JWTAuthService();
  const PasswordHasherService = new BcryptPasswordHasher();

export class MongoUserRepository implements UserRepository {
  async crear(user: User): Promise<User> {
    const emailExists = await UserModel.findOne({ email: user.email });
    if (emailExists) {
      throw new Error("This email already exists");
    }

    const created = new UserModel(user);
    const saved = await created.save();

    return this.toDomain(saved);
  }

  async obtenerPorId(id: string): Promise<User | null> {
    const userDoc = await UserModel.findById(id);
    return userDoc ? this.toDomain(userDoc) : null;
  }

  async obtenerPorCorreo(email: string): Promise<User | null> {
    const userDoc = await UserModel.findOne({ email });
    return userDoc ? this.toDomain(userDoc) : null;
  }

  async cambiarPlan(id: string, plan: string): Promise<User | null> {
    const userDoc = await UserModel.findById(id);
    if (!userDoc) return null;

    userDoc.plan = plan;
    const updated = await userDoc.save();
    return this.toDomain(updated);
  }

  async logearse(email: string, password: string): Promise<string> {
    const user = await UserModel.findOne({email: email}).select('+password');
    if (!user) {
      throw new Error("Invalid credentials (email)");
    }

    const isPasswordCorrect = await PasswordHasherService.compare(password, user.password);

    if(!isPasswordCorrect){
      throw new Error("Invalid credentials (password)");
    }

    const token = authService.generateToken({
      id: user.id,
      email: user.email,
      isAdmin: user.isAdmin
    });
    return token
  }


  private toDomain(userDoc: any): User {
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
      transactions: userDoc.transactions?.map((t: any) => t.toString()) ?? [],
      Budget: userDoc.budget?.map((t: any) => t.toString()) ?? [],
      Country: userDoc.Country,
      Type_user: userDoc.Type_user,
      isAdmin: userDoc.isAdmin,
      isActive: userDoc.isActive,
      createdAt: userDoc.createdAt,
      updatedAt: userDoc.updatedAt,
    };
  }
}
