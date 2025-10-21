import { Budget } from "../models/Budget"

export interface BudgetRepository{
    crear(budget: Budget): Promise<Budget>;
    obtenerPorId(id: string): Promise<Budget | null>;
    cambiarEstadoActividad(id: string): Promise<Budget | null>
}