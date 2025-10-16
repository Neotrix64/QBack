import { TransactionModel } from "../models/TransactionModel";
import { TransactionRepository } from "../../domain/repositories/TransactionRepository";
import { Transaction } from "../../domain/models/Transaction";

export class MongoTransactionRepository implements TransactionRepository{
    async crear(transaction: Transaction): Promise<Transaction>{
         const created = new TransactionModel(transaction);
         const saved = await created.save();

         return saved.toObject()
    }


    async obtenerPorId(id: string): Promise<Transaction | null>{
        const idExist = await TransactionModel.findById(id)
        if (!idExist) {
         throw new Error("This ID doesn't exists");
         }

         return idExist.toObject()
    }

    async cambiarEstadoActividad(id: string): Promise<Transaction | null>{
        const transaction = await TransactionModel.findById(id)
        if (!transaction) {
         throw new Error("This ID doesn't exists");
         }

         if(transaction.isActive === true){
            transaction.isActive = false
         } else {
            transaction.isActive = true
         }

         const newData = await transaction.save();

         return newData.toObject()

    }
}


// const idExist = await TransactionModel.findById(id)
//         if (!idExist) {
//          throw new Error("This ID doesn't exists");
//          }