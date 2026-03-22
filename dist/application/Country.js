"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CountryApplication = void 0;
class CountryApplication {
    constructor(CountryRepo) {
        this.CountryRepo = CountryRepo;
    }
    async crear(country) {
        const newBudget = this.CountryRepo.crear(country);
        return newBudget;
    }
    async obtenerId(id) {
        const idExist = this.CountryRepo.obtenerId(id);
        return idExist;
    }
    async cambiarEstadoActividad(id) {
        const status = this.CountryRepo.cambiarEstadoActividad(id);
        return status;
    }
    async findAll() {
        const all = this.CountryRepo.findAll();
        return all;
    }
    async update(id, countryData) {
        const updateResult = this.CountryRepo.update(id, countryData);
        return updateResult;
    }
}
exports.CountryApplication = CountryApplication;
