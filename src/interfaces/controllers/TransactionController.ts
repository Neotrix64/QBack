import { Request, Response } from "express";
import { Transaction } from "../../domain/models/Transaction";
import { MongoTransactionRepository } from "../../infraestructure/repositories/MongoTransactionRepository";
import { TransactionApplication } from "../../application/user/TransactionApp";

const mongoRepo = new MongoTransactionRepository;
const TransactionUseCase = new TransactionApplication(mongoRepo);

export const createTransaction = async (req: Request, res: Response) =>{
    try{
        const body : Transaction = req.body;
        if(!body.userId) return res.status(400).json({message: "No userID provided"});
        if(!body.amount) return res.status(400).json({message: "No amout provided"});
        if(!body.type) return res.status(400).json({message: "No type provided"});
        if(!body.category) return res.status(400).json({message: "No Category provided"});

        const transactionCreated = await TransactionUseCase.crear(body);

        return res.status(201).json({message: "Transaction Created", data: transactionCreated})
        
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Internal server error";
      return res.status(500).json({ message });
    }
}

interface Params {
  id: string;
}

export const getId = async (req: Request<Params>, res: Response) =>{
    try{
        const {id} = req.params;
    const idObtained = await TransactionUseCase.obtenerPorId(id)

    if(!idObtained) return res.status(400).json({message: "No Transaction with that Id has been found"})

    return res.status(200).json({data: idObtained})
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Internal server error";
      return res.status(500).json({ message });
    }
}

export const changeStatus = async (req: Request<Params>, res: Response) =>{
    try{
        const {id} = req.params;
    const idObtained = await TransactionUseCase.cambiarEstadoActividad(id)

    if(!idObtained) return res.status(400).json({message: "No Transaction with that Id has been found"})

    return res.status(200).json({message: "changed status succesfully", data: idObtained})
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Internal server error";
      return res.status(500).json({ message });
    }
}