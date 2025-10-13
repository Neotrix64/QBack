export interface User{
    nombre: string;
    segundoNombre?: string;
    apellido: string;
    segundoApellido?: string;
    email: string;
    password: string,
    ingresoMensual: string,
    cargo?: string,
    plan: string
}