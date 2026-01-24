
export interface Service {
  id: string;
  name: string;
  qty: number;
  price: number;
}

export interface InvoiceTheme {
  primary: string;
  secondary: string;
  accent: string;
}

export interface InvoiceSettings {
  notes: string;
  phone: string;
  email: string;
  logo: string | null;
  invoiceNumber: string;
  theme: InvoiceTheme;
}
