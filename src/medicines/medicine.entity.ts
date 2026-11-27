export interface Medicine {
  id: string;
  title: string;
  price: number;
  dosageMg: number;
  isPrescriptionRequired: boolean;
  expirationDate: string;
}
