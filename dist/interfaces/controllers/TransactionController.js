"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.changeStatus = exports.getId = exports.createTransaction = void 0;
const MongoTransactionRepository_1 = require("../../infraestructure/repositories/MongoTransactionRepository");
const TransactionApp_1 = require("../../application/TransactionApp");
const mongoRepo = new MongoTransactionRepository_1.MongoTransactionRepository;
const TransactionUseCase = new TransactionApp_1.TransactionApplication(mongoRepo);
const createTransaction = async (req, res) => {
    try {
        const body = req.body;
        if (!body.userId)
            return res.status(400).json({ message: "No userID provided" });
        if (!body.amount)
            return res.status(400).json({ message: "No amout provided" });
        if (!body.type)
            return res.status(400).json({ message: "No type provided" });
        if (!body.category)
            return res.status(400).json({ message: "No Category provided" });
        const transactionCreated = await TransactionUseCase.crear(body);
        return res.status(201).json({ message: "Transaction Created", data: transactionCreated });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Internal server error";
        return res.status(500).json({ message });
    }
};
exports.createTransaction = createTransaction;
const getId = async (req, res) => {
    try {
        const { id } = req.params;
        const idObtained = await TransactionUseCase.obtenerPorId(id);
        if (!idObtained)
            return res.status(400).json({ message: "No Transaction with that Id has been found" });
        return res.status(200).json({ data: idObtained });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Internal server error";
        return res.status(500).json({ message });
    }
};
exports.getId = getId;
const changeStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const idObtained = await TransactionUseCase.cambiarEstadoActividad(id);
        if (!idObtained)
            return res.status(400).json({ message: "No Transaction with that Id has been found" });
        return res.status(200).json({ message: "changed status succesfully", data: idObtained });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Internal server error";
        return res.status(500).json({ message });
    }
};
exports.changeStatus = changeStatus;
