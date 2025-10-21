import { UserModel } from "../models/UserModel";
import { UserRepository } from "../../domain/repositories/UserRepository";
import { User } from "../../domain/models/User";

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
      Country : userDoc.Country,
      Type_user : userDoc.Type_user,
      isActive: userDoc.isActive,
      createdAt: userDoc.createdAt,
      updatedAt: userDoc.updatedAt,
    };
  }
}
