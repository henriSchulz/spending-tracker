export interface GeminiProduct {
  name: string;
  price: number;
  category: string;
}

export interface GeminiReceipt {
  storeName: string;
  date: string;
  totalAmount: number;
  category: string;
  products: GeminiProduct[];
}
