"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BudgetApplication = void 0;
class BudgetApplication {
    constructor(budgetRepository) {
        this.budgetRepository = budgetRepository;
    }
    async crear(budget) {
        const newBudget = this.budgetRepository.crear(budget);
        return newBudget;
    }
    async obtenerPorId(id) {
        const idExist = this.budgetRepository.obtenerPorId(id);
        return idExist;
    }
    async cambiarEstadoActividad(id) {
        const status = this.budgetRepository.cambiarEstadoActividad(id);
        return status;
    }
}
exports.BudgetApplication = BudgetApplication;
