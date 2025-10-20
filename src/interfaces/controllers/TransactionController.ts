import { Request, Response } from "express";
import { Transaction } from "../../domain/models/Transaction";
import { MongoTransactionRepository } from "../../infraestructure/repositories/MongoTransactionRepository";
import { TransactionApplication } from "../../application/user/TransactionApp";

const mongoRepo = new MongoTransactionRepository;
const TransactionUseCase = new TransactionApplication(mongoRepo);

export const createTransaction = async (req: Request, res: Response) =>{
    try{
        const body : Transaction = req.body;
        if(!body.userId) res.status(404).json({message: "No userID provided"});
        if(!body.amount) res.status(404).json({message: "No amout provided"});
        if(!body.type) res.status(404).json({message: "No type provided"});
        if(!body.category) res.status(404).json({message: "No Category provided"});

        const transactionCreated = await TransactionUseCase.crear(body);
        return res.status(201).json({message: "Transaction Created", data: transactionCreated})
        
    } catch (error){
        res.status(500).json({message: error})
    }
}