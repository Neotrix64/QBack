import { Request, Response } from "express";
import { MongoCountryRepository } from "../../infraestructure/repositories/MongoCountryRepository";
import { CountryApplication } from "../../application/Country";
import { Country } from "../../domain/models/Country";

const mongoRepo = new MongoCountryRepository()
const countryUseCase = new CountryApplication(mongoRepo);

export const createCountry = async (req: Request, res: Response) =>{
    try{
    const body : Country = req.body;

    const requiredFields = {
      name: "No name provided",
      iSO_Code: "No iSO_Code provided",
      coin: "No coin provided",
    };

    for (const [field, message] of Object.entries(requiredFields)) {
      if (!body[field as keyof Country]) {
        return res.status(400).json({ message });
      }
    }

    const result = await countryUseCase.crear(body);

    res.status(201).json({data: result})
    } catch (error) {
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return res.status(500).json({ message });
  }
}

export const getCountries = async (req: Request, res: Response) => {
    try {
        const countries = await countryUseCase.findAll();
        return res.status(200).json(countries);
    } catch (error) {
        const message = error instanceof Error ? error.message : "Internal server error";
        return res.status(500).json({ message });
    }
};

export const getCountryById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        if (!id) return res.status(400).json({ message: "No id provided" });

        const country = await countryUseCase.obtenerId(id);
        if (!country) return res.status(404).json({ message: "Country not found" });

        return res.status(200).json(country);
    } catch (error) {
        const message = error instanceof Error ? error.message : "Internal server error";
        return res.status(500).json({ message });
    }
};

export const updateCountry = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const updates: Partial<Country> = req.body;

        if (!id) return res.status(400).json({ message: "No id provided" });
        if (!updates || Object.keys(updates).length === 0)
            return res.status(400).json({ message: "No update data provided" });

        const updated = await countryUseCase.update(id, updates);
        if (!updated) return res.status(404).json({ message: "Country not found" });

        return res.status(200).json(updated);
    } catch (error) {
        const message = error instanceof Error ? error.message : "Internal server error";
        return res.status(500).json({ message });
    }
};