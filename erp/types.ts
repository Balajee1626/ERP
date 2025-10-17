
export interface InventoryItem {
  id: number;
  name: string;
  qty: number;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
}

export interface BillingItem {
  id: number;
  product: string;
  qty: number;
  price: number;
}

export interface Sale {
  month: string;
  sales: number;
}

export interface ProductDistribution {
  name: string;
  value: number;
}

export interface RevenueReport {
  quarter: string;
  revenue: number;
}

export type Section = 'dashboard' | 'billing' | 'inventory' | 'customers' | 'reports' | 'chatbot' | 'whatsapp';

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}
