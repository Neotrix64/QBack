import TaxesModel from "../models/TaxesModel";
import CountryModel from "../models/CountryModel";
import { Taxes } from "../../domain/models/Taxes";
import { TaxesRepository } from "../../domain/repositories/TaxesRepository";

export class MongoTaxesRepository implements TaxesRepository{
    async crear(Taxes: Taxes): Promise<Taxes>{
        const countryExists = await CountryModel.findById(Taxes.countryid);
        if(!countryExists){
            throw new Error("Country Id Not Valid, check if the country specified really exists");
        }

        const created = new TaxesModel(Taxes);
        const saved = await created.save();

        const id = (await created).id

         countryExists.taxes?.push(id);
         await countryExists.save();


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