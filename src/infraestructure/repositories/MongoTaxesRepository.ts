import TaxesModel from "../models/TaxesModel";
import { Taxes } from "../../domain/models/Taxes";
import { TaxesRepository } from "../../domain/repositories/TaxesRepository";

export class MongoTaxesRepository implements TaxesRepository{
    async crear(Taxes: Taxes): Promise<Taxes>{
        const created = new TaxesModel(Taxes);
        const saved = await created.save();

        return saved
    }

    async obtenerPorId(id: string): Promise<Taxes>{
        const idExist = await TaxesModel.findById(id);
        if(!idExist){
            throw new Error("Id Non existent");
        }

        return idExist;
    }

    async cambiarEstadoActividad(id: string): Promise<Taxes | null>{
        const idExist = await TaxesModel.findById(id);
        if(!idExist){
            throw new Error("Id Non existent");
        }

        if(idExist.isActive === true){
            idExist.isActive = false
         } else {
            idExist.isActive = true
         }

         return idExist;
    }

}