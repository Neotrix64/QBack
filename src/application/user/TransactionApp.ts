import { Transaction } from "../../domain/models/Transaction";
import { TransactionRepository } from "../../domain/repositories/TransactionRepository";

export class TransactionApplication{
    constructor(private readonly transactionRepo: TransactionRepository){}

        async crear(transaction: Transaction): Promise<Transaction>{
            const newTransaction = this.transactionRepo.crear(transaction);
            return newTransaction;
        }

        async obtenerPorId(id: string): Promise<Transaction | null>{
            const result = this.transactionRepo.obtenerPorId(id);
            return result;
        }

        async cambiarEstadoActividad(id: string): Promise<Transaction | null>{
            const result = this.transactionRepo.cambiarEstadoActividad(id);
            return result;
        }
}