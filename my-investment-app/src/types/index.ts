export interface InvestmentRecord {
  id: string; // Unique ID for each record
  type: 'BUY' | 'SELL';
  date: string; // YYYY-MM-DD
  stockName: string;
  quantity: number;
  price: number;
  reason: string;
  // Add other fields as needed based on rough_design.md
}
