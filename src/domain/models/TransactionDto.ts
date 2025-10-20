//Hay algunos comentarios que los puse para no enredarme con los atributos y explicarlos mejor del porque XD


export interface TransactionDto {
  id?: string; 
  userId: string; // Referencia a User
  amount: string;
  type: 'income' | 'expense' |  'inversion';
  category: string; //si es income puede ser salary, payment, si es gasto puede ser comida , transporte, etc si es inversion seria Acciones, etcAhorro a largo plazo
  description?: string;
  typeIncome?: string; //Para saber de donde viene el dinero, si 'salario', 'freelancing', 'gift'
  typePayment?: string; //Para saber el tipo de pago o en que forma viene el dinero, 'cash', 'creditCard', 'debitCard', 'transferencia', 'Paypal (pago por via digital)'
  recurrent: boolean; //Para saber si la transaccion hecha es recurrente como una paga mensual
  // mi funcion para recurrente es Programar recordatorios automáticos para pagos recurrentes, Generar presupuestos automáticamente considerando gastos e ingresos recurrentes, Detectar patrones financieros del usuario.
  recurrentDate?: Date;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
