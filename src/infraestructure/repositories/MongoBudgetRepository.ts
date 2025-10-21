import { UserModel } from "../models/UserModel";
import BudgetModel from "../models/BudgetModel";
import { Budget } from "../../domain/models/Budget";
import { BudgetRepository } from "../../domain/repositories/BudgetRepository";

export class MongoBudgetRepository implements BudgetRepository{
    
    async crear(budget: Budget): Promise<Budget>{
        const idExists = await UserModel.findById(budget.userId);
        if(!idExists){
            throw new Error("non existent user");
        }
        const newBudget = new BudgetModel(budget);
        const created = newBudget.save()
        const id = (await created).id

            idExists.budget?.push(id);
            await idExists.save();

        return this.toDomain(created);
    }

    async obtenerPorId(id: string): Promise<Budget | null>{
        const search = await BudgetModel.findById(id);
        if(!search){
            throw new Error("Non existent budget");
        }

        return search ? this.toDomain(search) : null
    }

        async cambiarEstadoActividad(id: string): Promise<Budget | null>{
        const search = await BudgetModel.findById(id);
        if(!search){
            throw new Error("Non existent budget");
        }

        if(search.isActive === true){
            search.isActive = false
         } else {
            search.isActive = true
         }

         const newValue = await search.save()

         return newValue ? this.toDomain(newValue) : null
    }

    // export interface Budget {
    //   id?: string;
    //   userId: string;
    //   income: number;
    //   needs: number;
    //   saving: number;
    //   leisure: number;
    //   debts: number;
    //   method: number;
    //   month: string;
    //   createdAt?: Date;
    //   updatedAt?: Date;
    //   isActive: boolean;
    // }
    

      private toDomain(budgetDoc: any): Budget {
        return {
          id: budgetDoc._id?.toString(),
          userId: budgetDoc.userId,
          income: budgetDoc.income,
          needs: budgetDoc.needs,
          saving: budgetDoc.saving,
          leisure: budgetDoc.leisure,
          debts: budgetDoc.debts,
          method: budgetDoc.method,
          month: budgetDoc.month,
          isActive: budgetDoc.isActive,
          createdAt: budgetDoc.createdAt,
          updatedAt: budgetDoc.updatedAt,
        };
      }


}