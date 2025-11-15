export interface Taxes {
  id?: string; 
  countryid?: string;
  name : string; // Ej: "ISR", "AFP", "IVA"
  rate : number; // Ej: 0.15 = 15%
  exemptAmount?: number; // Optional
  userType: string; // e.g., "employee", "freelancer", "company"
  isAutomaticallyWithheld: boolean; // e.g., AFP, SFS
  validFrom: Date; // valido desde 
  validUntil?: Date; // valido hasta
  createdAt?: Date;
  updatedAt?: Date;
  isActive: boolean;
}
