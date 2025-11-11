import { Country } from "../models/Country"

export interface CountryRepository{
    crear(country: Country): Promise<Country>;
    obtenerId(id: string): Promise<Country | null>;
    findAll(): Promise<Country[]>;
    cambiarEstadoActividad(id: string): Promise<Country | null>
    update(id: string, countryData: Partial<Country>): Promise<Country>;
}