"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCountry = exports.getCountryById = exports.getCountries = exports.createCountry = void 0;
const MongoCountryRepository_1 = require("../../infraestructure/repositories/MongoCountryRepository");
const Country_1 = require("../../application/Country");
const mongoRepo = new MongoCountryRepository_1.MongoCountryRepository();
const countryUseCase = new Country_1.CountryApplication(mongoRepo);
const createCountry = async (req, res) => {
    try {
        const body = req.body;
        const requiredFields = {
            name: "No name provided",
            iSO_Code: "No iSO_Code provided",
            coin: "No coin provided",
        };
        for (const [field, message] of Object.entries(requiredFields)) {
            if (!body[field]) {
                return res.status(400).json({ message });
            }
        }
        const result = await countryUseCase.crear(body);
        res.status(201).json({ data: result });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Internal server error";
        return res.status(500).json({ message });
    }
};
exports.createCountry = createCountry;
const getCountries = async (req, res) => {
    try {
        const countries = await countryUseCase.findAll();
        return res.status(200).json(countries);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Internal server error";
        return res.status(500).json({ message });
    }
};
exports.getCountries = getCountries;
const getCountryById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id)
            return res.status(400).json({ message: "No id provided" });
        const country = await countryUseCase.obtenerId(id);
        if (!country)
            return res.status(404).json({ message: "Country not found" });
        return res.status(200).json(country);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Internal server error";
        return res.status(500).json({ message });
    }
};
exports.getCountryById = getCountryById;
const updateCountry = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        if (!id)
            return res.status(400).json({ message: "No id provided" });
        if (!updates || Object.keys(updates).length === 0)
            return res.status(400).json({ message: "No update data provided" });
        const updated = await countryUseCase.update(id, updates);
        if (!updated)
            return res.status(404).json({ message: "Country not found" });
        return res.status(200).json(updated);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Internal server error";
        return res.status(500).json({ message });
    }
};
exports.updateCountry = updateCountry;
