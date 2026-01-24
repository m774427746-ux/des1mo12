
export interface Service {
  id: string;
  name: string;
  qty: number;
  price: number;
}

export interface InvoiceData {
  services: Service[];
  notes: string;
  phone: string;
  email: string;
}
