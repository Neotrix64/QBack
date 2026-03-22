"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaxesApplication = void 0;
class TaxesApplication {
    constructor(taxesRepo) {
        this.taxesRepo = taxesRepo;
    }
    async crear(Taxes) {
        const created = this.taxesRepo.crear(Taxes);
        return created;
    }
    async obtenerPorId(id) {
        const result = this.taxesRepo.obtenerPorId(id);
        return result;
    }
    async cambiarEstadoActividad(id) {
        const result = this.taxesRepo.cambiarEstadoActividad(id);
        return result;
    }
}
exports.TaxesApplication = TaxesApplication;
