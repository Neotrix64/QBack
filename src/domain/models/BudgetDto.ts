export interface BudgetDto{

 id?: string;
 userId: string;
 income : number;
 needs : number;
 saving : number;
 leisure : number;
 debts : number;
 method : number;
 month : string ;
 createdAt?: Date;
  updatedAt?: Date;
  isActive: boolean;


}