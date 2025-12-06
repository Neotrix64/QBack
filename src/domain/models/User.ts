export interface User{
    id?: string;
    name: string;
    middleName?: string;
    lastName: string;
    secondLastName?: string;
    email: string;
    password: string,
    monthlyIncome: string,
    cargo?: string,
    transactions?: string[],  // Referencia a transaction
    Budget?: string[],
    plan: string;
    Country : string;// con esta propiedad podremos aplicar los impuesto al usuario
    isAdmin?: boolean;
    Type_user : string;// empleado,empresario,freelancer, con esto podemos hacer reportes y aplicar de mejor manera los impuestos
    createdAt?: Date;
    updatedAt?: Date;
    isActive: boolean;
}