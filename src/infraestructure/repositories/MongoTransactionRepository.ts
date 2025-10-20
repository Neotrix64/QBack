import { TransactionModel } from "../models/TransactionModel";
import { TransactionRepository } from "../../domain/repositories/TransactionRepository";
import { Transaction } from "../../domain/models/Transaction";

export class MongoTransactionRepository implements TransactionRepository{
    async crear(transaction: Transaction): Promise<Transaction>{
         const created = new TransactionModel(transaction);
         const saved = await created.save();

         return this.toDomain(saved);
    }


    async obtenerPorId(id: string): Promise<Transaction | null>{
        const idExist = await TransactionModel.findById(id)
        if (!idExist) {
         throw new Error("This ID doesn't exists");
         }

         return idExist ? this.toDomain(idExist) : null;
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

         return newData ? this.toDomain(newData) : null;

    }

      private toDomain(userDoc: any): Transaction {
        return {
          id: userDoc._id?.toString(),
          userId: userDoc.userId,
          type: userDoc.type,
          amount: userDoc.amout,
          category: userDoc.category,
          description: userDoc.description,
          typeIncome: userDoc.typeIncome,
          typePayment: userDoc.typePayment,
          recurrent: userDoc.recurrent,
          isActive: userDoc.isActive,
          createdAt: userDoc.createdAt,
          updatedAt: userDoc.updatedAt,
        };
      }
}
