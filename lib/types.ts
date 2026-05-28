export type TransactionType = "debit" | "credit" | "refund" | "unknown";

export type Transaction = {
  id: string;
  amount: number;
  currency: "INR" | "USD";
  transaction_type: TransactionType;
  merchant_name: string;
  merchant_normalized: string;
  category: string;
  subcategory?: string;
  description: string;
  transaction_date: string;
  source: string;
  payment_method: string;
  reference_number?: string;
  is_gst_applicable: boolean;
  gst_amount?: number;
  raw_email_snippet?: string;
  parser_confidence: number;
  is_verified: boolean;
  tags: string[];
};

export type DashboardStats = {
  totalSpent: number;
  totalReceived: number;
  netFlow: number;
  transactionCount: number;
  topCategory: string;
};
