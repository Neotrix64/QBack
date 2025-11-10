export interface Tips {
  id?: string; 
  userid : string;
  message : string;
  category : string;
  createdAt?: Date;
  updatedAt?: Date;
  isActive: boolean;
}
