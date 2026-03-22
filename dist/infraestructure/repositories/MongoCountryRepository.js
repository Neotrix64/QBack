"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoCountryRepository = void 0;
const CountryModel_1 = __importDefault(require("../models/CountryModel"));
class MongoCountryRepository {
    async crear(country) {
        const created = new CountryModel_1.default(country);
        const result = await created.save();
        return result;
    }
    async obtenerId(id) {
        const result = await CountryModel_1.default.findById(id);
        if (!result) {
            throw new Error("User Not Found");
        }
        return result;
    }
    async cambiarEstadoActividad(id) {
        const transaction = await CountryModel_1.default.findById(id);
        if (!transaction) {
            throw new Error("This ID doesn't exists");
        }
        if (transaction.isActive === true) {
            transaction.isActive = false;
        }
        else {
            transaction.isActive = true;
        }
        const newData = await transaction.save();
        return newData;
    }
    async update(id, countryData) {
        const updatedCountry = await CountryModel_1.default.findByIdAndUpdate(id, countryData, { new: true });
        if (!updatedCountry) {
            throw new Error("Id non existent");
        }
        return updatedCountry;
    }
    async findAll() {
        const result = await CountryModel_1.default.find();
        if (!result) {
            throw new Error("There's no data available");
        }
        return result;
    }
}
exports.MongoCountryRepository = MongoCountryRepository;
