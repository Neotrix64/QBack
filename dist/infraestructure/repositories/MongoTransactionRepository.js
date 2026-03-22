"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoTransactionRepository = void 0;
const TransactionModel_1 = require("../models/TransactionModel");
const UserModel_1 = require("../models/UserModel");
class MongoTransactionRepository {
    async crear(transaction) {
        const idExists = await UserModel_1.UserModel.findById(transaction.userId);
        if (!idExists) {
            throw new Error("non existent user");
        }
        const created = new TransactionModel_1.TransactionModel(transaction);
        const saved = await created.save();
        const id = (await created).id;
        idExists.transactions?.push(id);
        await idExists.save();
        return this.toDomain(saved);
    }
    async obtenerPorId(id) {
        const idExist = await TransactionModel_1.TransactionModel.findById(id);
        if (!idExist) {
            throw new Error("This ID doesn't exists");
        }
        return idExist ? this.toDomain(idExist) : null;
    }
    async cambiarEstadoActividad(id) {
        const transaction = await TransactionModel_1.TransactionModel.findById(id);
        if (!transaction) {
            throw new Error("This ID doesn't exists");
        }
        if (transaction.isActive === true) {
            transaction.isActive = false;
        }
        else {
            transaction.isActive = true;
        }
        const newData = await transaction.save();
        return newData ? this.toDomain(newData) : null;
    }
    toDomain(userDoc) {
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
exports.MongoTransactionRepository = MongoTransactionRepository;
