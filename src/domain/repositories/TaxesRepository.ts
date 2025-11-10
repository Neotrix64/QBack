import { Taxes } from "../models/Taxes";

export interface TaxesRepository{
    crear(Taxes: Taxes): Promise<Taxes>;
    obtenerPorId(id: string): Promise<Taxes>;
    cambiarEstadoActividad(id: string): Promise<Taxes | null>
}