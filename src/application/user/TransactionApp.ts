import { Transaction } from "../../domain/models/Transaction";
import { TransactionRepository } from "../../domain/repositories/TransactionRepository";

export class TransactionApplication{
    constructor(private readonly transactionRepo: TransactionRepository){}

        async crear(transaction: Transaction): Promise<Transaction>{
            const newTransaction = this.transactionRepo.crear(transaction);
            return newTransaction;
        }
}