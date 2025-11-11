import CountryModel from "../models/CountryModel";
import { Country } from "../../domain/models/Country";
import { CountryRepository } from "../../domain/repositories/CountryRepository";

export class MongoCountryRepository implements CountryRepository {
  async crear(country: Country): Promise<Country> {
    const created = new CountryModel(country);
    const result = await created.save();

    return result;
  }

  async obtenerId(id: string): Promise<Country | null> {
    const result = await CountryModel.findById(id);
    if (!result) {
      throw new Error("User Not Found");
    }

    return result;
  }

  async cambiarEstadoActividad(id: string): Promise<Country | null> {
    const transaction = await CountryModel.findById(id);
    if (!transaction) {
      throw new Error("This ID doesn't exists");
    }

    if (transaction.isActive === true) {
      transaction.isActive = false;
    } else {
      transaction.isActive = true;
    }

    const newData = await transaction.save();

    return newData;
  }

  async update(id: string, countryData: Partial<Country>): Promise<Country> {
    const updatedCountry = await CountryModel.findByIdAndUpdate(
      id,
      countryData,
      { new: true }
    );

    if (!updatedCountry) {
      throw new Error("Id non existent");
    }

    return updatedCountry;
  }

  async findAll(): Promise<Country[]> {
    const result = await CountryModel.find();
    if (!result) {
      throw new Error("There's no data available");
    }

    return result;
  }
}