import { Request, Response } from "express";
import { Budget } from "../../domain/models/Budget";
import { BudgetApplication } from "../../application/Budget";
import { MongoBudgetRepository } from "../../infraestructure/repositories/MongoBudgetRepository";

const mongoRepository = new MongoBudgetRepository();
const budgetUseCase = new BudgetApplication(mongoRepository);

// export interface Budget {
//   id?: string;
//   userId: string;
//   income: number;
//   needs: number;
//   saving: number;
//   leisure: number;
//   debts: number;
//   method: number;
//   month: string;
//   createdAt?: Date;
//   updatedAt?: Date;
//   isActive: boolean;
// }

export const createBudget = async (req: Request, res: Response) => {
  try {
    const body: Budget = req.body;

    const requiredFields = {
      userId: "No userId provided",
      income: "No income provided",
      needs: "No needs provided",
      saving: "No saving provided",
      leisure: "No leisure provided",
      debts: "No debts provided",
      method: "No method provided",
      month: "No month provided",
    };

    for (const [field, message] of Object.entries(requiredFields)) {
      if (!body[field as keyof Budget]) {
        return res.status(400).json({ message });
      }
    }

    const created = await budgetUseCase.crear(body);

    return res.status(201).json({ message: "created succesfully" });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return res.status(500).json({ message });
  }
};
