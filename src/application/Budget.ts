import { Budget } from "../domain/models/Budget";
import { BudgetRepository } from "../domain/repositories/BudgetRepository";

export class BudgetApplication{
    constructor(private readonly budgetRepository: BudgetRepository){}

    async crear(budget: Budget): Promise<Budget>{
        const newBudget = this.budgetRepository.crear(budget);

        return newBudget;
    }

    async obtenerPorId(id: string): Promise<Budget | null>{
        const idExist = this.budgetRepository.obtenerPorId(id);

        return idExist;
    }

    async cambiarEstadoActividad(id: string): Promise<Budget | null>{
        const status = this.budgetRepository.cambiarEstadoActividad(id);

        return status;
    }

}