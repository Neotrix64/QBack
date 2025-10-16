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
    plan: string
    createdAt?: Date;
    updatedAt?: Date;
    isActive: boolean;
}