import { Request, Response } from "express";
import { Taxes } from "../../domain/models/Taxes";
import { TaxesApplication } from "../../application/TaxesApp";
import { MongoTaxesRepository } from "../../infraestructure/repositories/MongoTaxesRepository";

const taxesRepo = new MongoTaxesRepository();
const taxesUseCase = new TaxesApplication(taxesRepo);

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


export const createTax = async (req: Request, res: Response) => {
  try {
    const body: Taxes = req.body;
    const requiredFields = {
      countryid: "No countryid provided",
      name: "No Name provided",
      rate: "No Rate provided",
      userType: "No Type User provided",
      isAutomaticallyWithheld:
        "No true or false provided for automatically with held",
    };

    for (const [field, message] of Object.entries(requiredFields)) {
      if (!body[field as keyof Taxes]) {
        return res.status(400).json({ message });
      }
    }

    const taxeCreated = await taxesUseCase.crear(body);

    return res.status(201).json({message: "Taxe Created", data: taxeCreated})
        
  } catch (error) {
      const message =
        error instanceof Error ? error.message : "Internal server error";
      return res.status(500).json({ message });
    }
};

export const getTaxById = async (req: Request, res: Response) =>{
  try{
    const {id} = req.params;
    if(!id) return res.status(400).json({message: "ID Not provided"})

    const result = await taxesUseCase.obtenerPorId(id);

    if(!result) return res.status(400).json({message: "No result has been found with that ID"})

    return res.status(200).json({message: result})
  } catch (error) {
      const message =
        error instanceof Error ? error.message : "Internal server error";
      return res.status(500).json({ message });
    }
}

export const changeTaxStatus = async (req: Request, res: Response) =>{
    try{
        const {id} = req.params;
    const idObtained = await taxesUseCase.cambiarEstadoActividad(id)

    if(!idObtained) return res.status(400).json({message: "No Transaction with that Id has been found"})

    return res.status(200).json({message: "changed status succesfully", data: idObtained})
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Internal server error";
      return res.status(500).json({ message });
    }
}