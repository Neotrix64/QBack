import { Transaction } from "../models/Transaction";

export interface TransactionRepository{
    crear(transaction: Transaction): Promise<Transaction>;
    obtenerPorId(id: string): Promise<Transaction | null>;
    cambiarEstadoActividad(id: string): Promise<Transaction | null>
}