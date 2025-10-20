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

//       id?: string; 
//   userId: string; // Referencia a User
//   amount: string;
//   type: 'income' | 'expense';
//   category: string; //si es income puede ser salary, payment
//   description?: string;
//   typeIncome?: string; //Para saber de donde viene el dinero, si 'salario', 'freelancing', 'gift'
//   typePayment?: string; //Para saber el tipo de pago o en que forma viene el dinero, 'cash', 'creditCard', 'debitCard', 'transferencia', 'Paypal (pago por via digital)'
//   recurrent: boolean; //Para saber si la transaccion hecha es recurrente como una paga mensual
//   // mi funcion para recurrente es Programar recordatorios automáticos para pagos recurrentes, Generar presupuestos automáticamente considerando gastos e ingresos recurrentes, Detectar patrones financieros del usuario.
//   recurrentDate?: Date;
//   isActive: boolean;
//   createdAt?: Date;
//   updatedAt?: Date;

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
