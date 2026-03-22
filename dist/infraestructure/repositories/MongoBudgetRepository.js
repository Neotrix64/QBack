"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoBudgetRepository = void 0;
const UserModel_1 = require("../models/UserModel");
const BudgetModel_1 = __importDefault(require("../models/BudgetModel"));
class MongoBudgetRepository {
    async crear(budget) {
        const idExists = await UserModel_1.UserModel.findById(budget.userId);
        if (!idExists) {
            throw new Error("non existent user");
        }
        const newBudget = new BudgetModel_1.default(budget);
        const created = newBudget.save();
        const id = (await created).id;
        idExists.budget?.push(id);
        await idExists.save();
        return this.toDomain(created);
    }
    async obtenerPorId(id) {
        const search = await BudgetModel_1.default.findById(id); //Iba a aplicar populate pero lo hare cuando tengamos el desarrollo en front ya
        if (!search) {
            throw new Error("Non existent budget");
        }
        return search ? this.toDomain(search) : null;
    }
    async cambiarEstadoActividad(id) {
        const search = await BudgetModel_1.default.findById(id);
        if (!search) {
            throw new Error("Non existent budget");
        }
        if (search.isActive === true) {
            search.isActive = false;
        }
        else {
            search.isActive = true;
        }
        const newValue = await search.save();
        return newValue ? this.toDomain(newValue) : null;
    }
    toDomain(budgetDoc) {
        return {
            id: budgetDoc._id?.toString(),
            userId: budgetDoc.userId,
            income: budgetDoc.income,
            needs: budgetDoc.needs,
            saving: budgetDoc.saving,
            leisure: budgetDoc.leisure,
            debts: budgetDoc.debts,
            method: budgetDoc.method,
            month: budgetDoc.month,
            isActive: budgetDoc.isActive,
            createdAt: budgetDoc.createdAt,
            updatedAt: budgetDoc.updatedAt,
        };
    }
}
exports.MongoBudgetRepository = MongoBudgetRepository;
