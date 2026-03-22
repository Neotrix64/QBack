"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.changeTaxStatus = exports.getTaxById = exports.createTax = void 0;
const TaxesApp_1 = require("../../application/TaxesApp");
const MongoTaxesRepository_1 = require("../../infraestructure/repositories/MongoTaxesRepository");
const taxesRepo = new MongoTaxesRepository_1.MongoTaxesRepository();
const taxesUseCase = new TaxesApp_1.TaxesApplication(taxesRepo);
//   id?: string; 
//   name : string; // Ej: "ISR", "AFP", "IVA"
//   rate : number; // Ej: 0.15 = 15%
//   exemptAmount?: number; // Optional
//   userType: string; // e.g., "employee", "freelancer", "company"
//   isAutomaticallyWithheld: boolean; // e.g., AFP, SFS
//   validFrom: Date; // valido desde 
//   validUntil?: Date; // valido hasta
//   createdAt?: Date;
//   updatedAt?: Date;
//   isActive: boolean;
const createTax = async (req, res) => {
    try {
        const body = req.body;
        const requiredFields = {
            countryid: "No countryid provided",
            name: "No Name provided",
            rate: "No Rate provided",
            userType: "No Type User provided",
            isAutomaticallyWithheld: "No true or false provided for automatically with held",
        };
        for (const [field, message] of Object.entries(requiredFields)) {
            if (!body[field]) {
                return res.status(400).json({ message });
            }
        }
        const taxeCreated = await taxesUseCase.crear(body);
        return res.status(201).json({ message: "Taxe Created", data: taxeCreated });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Internal server error";
        return res.status(500).json({ message });
    }
};
exports.createTax = createTax;
const getTaxById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id)
            return res.status(400).json({ message: "ID Not provided" });
        const result = await taxesUseCase.obtenerPorId(id);
        if (!result)
            return res.status(400).json({ message: "No result has been found with that ID" });
        return res.status(200).json({ message: result });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Internal server error";
        return res.status(500).json({ message });
    }
};
exports.getTaxById = getTaxById;
const changeTaxStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const idObtained = await taxesUseCase.cambiarEstadoActividad(id);
        if (!idObtained)
            return res.status(400).json({ message: "No Transaction with that Id has been found" });
        return res.status(200).json({ message: "changed status succesfully", data: idObtained });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Internal server error";
        return res.status(500).json({ message });
    }
};
exports.changeTaxStatus = changeTaxStatus;
