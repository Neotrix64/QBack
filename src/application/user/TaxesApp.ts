import { Taxes } from "../../domain/models/Taxes";
import { TaxesRepository } from "../../domain/repositories/TaxesRepository";

export class TaxesApplication{
    constructor(private readonly taxesRepo: TaxesRepository){}
    async crear(Taxes: Taxes): Promise<Taxes>{
        const created = this.taxesRepo.crear(Taxes);
        return created;
    }

    async obtenerPorId(id: string): Promise<Taxes>{
        const result = this.taxesRepo.obtenerPorId(id);
        return result;
    }

    async cambiarEstadoActividad(id: string): Promise<Taxes | null>{
        const result = this.taxesRepo.cambiarEstadoActividad(id);
        return result;
    }

}