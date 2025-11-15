import { Country } from "../domain/models/Country";
import { CountryRepository } from "../domain/repositories/CountryRepository";

export class CountryApplication{
    constructor(private readonly CountryRepo: CountryRepository){}

        async crear(country: Country): Promise<Country>{
            const newBudget = this.CountryRepo.crear(country);
    
            return newBudget;
        }
    
        async obtenerId(id: string): Promise<Country | null>{
            const idExist = this.CountryRepo.obtenerId(id);
    
            return idExist;
        }
    
        async cambiarEstadoActividad(id: string): Promise<Country | null>{
            const status = this.CountryRepo.cambiarEstadoActividad(id);
    
            return status;
        }

        async findAll(): Promise<Country[]>{
            const all = this.CountryRepo.findAll();

            return all
        }

        async update(id: string, countryData: Partial<Country>): Promise<Country>{
            const updateResult = this.CountryRepo.update(id, countryData);
            return updateResult
        }
}