export interface CountryDto {
  id?: string; 
  countryid : string;
  name : string;// nombre del pais completo ejemplo Haiti, Venezuela etc
  iSO_Code : string; // Ej: "DO", "US", "MX"
  coin : string; // Ej: "DOP", "USD", "MXN"
  taxes?: string[], //relacion con los diferentes tipos de taxes que hay en cada pais 
  createdAt?: Date;
  updatedAt?: Date;
  isActive: boolean;
}
