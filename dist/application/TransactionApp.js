"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionApplication = void 0;
class TransactionApplication {
    constructor(transactionRepo) {
        this.transactionRepo = transactionRepo;
    }
    async crear(transaction) {
        const newTransaction = this.transactionRepo.crear(transaction);
        return newTransaction;
    }
    async obtenerPorId(id) {
        const result = this.transactionRepo.obtenerPorId(id);
        return result;
    }
    async cambiarEstadoActividad(id) {
        const result = this.transactionRepo.cambiarEstadoActividad(id);
        return result;
    }
}
exports.TransactionApplication = TransactionApplication;
