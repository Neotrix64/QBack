"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoTaxesRepository = void 0;
const TaxesModel_1 = __importDefault(require("../models/TaxesModel"));
const CountryModel_1 = __importDefault(require("../models/CountryModel"));
class MongoTaxesRepository {
    async crear(Taxes) {
        const countryExists = await CountryModel_1.default.findById(Taxes.countryid);
        if (!countryExists) {
            throw new Error("Country Id Not Valid, check if the country specified really exists");
        }
        const created = new TaxesModel_1.default(Taxes);
        const saved = await created.save();
        const id = (await created).id;
        countryExists.taxes?.push(id);
        await countryExists.save();
        return saved;
    }
    async obtenerPorId(id) {
        const idExist = await TaxesModel_1.default.findById(id);
        if (!idExist) {
            throw new Error("Id Non existent");
        }
        return idExist;
    }
    async cambiarEstadoActividad(id) {
        const idExist = await TaxesModel_1.default.findById(id);
        if (!idExist) {
            throw new Error("Id Non existent");
        }
        if (idExist.isActive === true) {
            idExist.isActive = false;
        }
        else {
            idExist.isActive = true;
        }
        return idExist;
    }
}
exports.MongoTaxesRepository = MongoTaxesRepository;
