import type { Transaction } from "@/lib/types";

export const categories = [
  { slug: "food_dining", label: "Food & Dining", color: "#ff6b35" },
  { slug: "travel_transport", label: "Travel & Transport", color: "#4ecdc4" },
  { slug: "shopping", label: "Shopping", color: "#45b7d1" },
  { slug: "bills_utilities", label: "Bills & Utilities", color: "#96ceb4" },
  { slug: "entertainment", label: "Entertainment", color: "#f7b84b" },
  { slug: "healthcare", label: "Healthcare", color: "#dda0dd" },
  { slug: "financial", label: "Financial Services", color: "#98d8c8" },
  { slug: "transfer", label: "Transfers", color: "#b8b8b8" },
  { slug: "education", label: "Education", color: "#82b4ff" },
  { slug: "other", label: "Other", color: "#cccccc" }
];

export const sampleTransactions: Transaction[] = [
  {
    id: "txn_001",
    amount: 1240,
    currency: "INR",
    transaction_type: "debit",
    merchant_name: "Swiggy",
    merchant_normalized: "Swiggy",
    category: "food_dining",
    subcategory: "food_delivery",
    description: "Dinner orders and platform fees",
    transaction_date: "2026-05-25T10:30:00.000Z",
    source: "swiggy",
    payment_method: "upi",
    reference_number: "SWG284113",
    is_gst_applicable: true,
    gst_amount: 58,
    parser_confidence: 0.96,
    is_verified: true,
    tags: ["food", "gst"]
  },
  {
    id: "txn_002",
    amount: 4260,
    currency: "INR",
    transaction_type: "debit",
    merchant_name: "Amazon India",
    merchant_normalized: "Amazon India",
    category: "shopping",
    subcategory: "electronics",
    description: "Office accessories order",
    transaction_date: "2026-05-22T08:15:00.000Z",
    source: "amazon_india",
    payment_method: "credit_card",
    reference_number: "AMZ-48291",
    is_gst_applicable: true,
    gst_amount: 650,
    parser_confidence: 0.97,
    is_verified: false,
    tags: ["business"]
  },
  {
    id: "txn_003",
    amount: 18000,
    currency: "INR",
    transaction_type: "credit",
    merchant_name: "Acme Design Client",
    merchant_normalized: "Acme Design Client",
    category: "financial",
    description: "Invoice payment received via UPI",
    transaction_date: "2026-05-20T12:45:00.000Z",
    source: "gpay",
    payment_method: "upi",
    reference_number: "UPI922104",
    is_gst_applicable: false,
    parser_confidence: 0.9,
    is_verified: true,
    tags: ["income"]
  },
  {
    id: "txn_004",
    amount: 799,
    currency: "INR",
    transaction_type: "debit",
    merchant_name: "Airtel",
    merchant_normalized: "Airtel",
    category: "bills_utilities",
    subcategory: "mobile_recharge",
    description: "Monthly postpaid bill",
    transaction_date: "2026-05-18T04:10:00.000Z",
    source: "airtel",
    payment_method: "upi",
    is_gst_applicable: true,
    gst_amount: 122,
    parser_confidence: 0.94,
    is_verified: true,
    tags: ["utility"]
  },
  {
    id: "txn_005",
    amount: 3499,
    currency: "INR",
    transaction_type: "debit",
    merchant_name: "MakeMyTrip",
    merchant_normalized: "MakeMyTrip",
    category: "travel_transport",
    subcategory: "hotel",
    description: "Business travel booking",
    transaction_date: "2026-05-12T15:25:00.000Z",
    source: "makemytrip",
    payment_method: "credit_card",
    reference_number: "MMT44103",
    is_gst_applicable: true,
    gst_amount: 533,
    parser_confidence: 0.95,
    is_verified: false,
    tags: ["travel", "business"]
  }
];

export function getDashboardStats(transactions = sampleTransactions) {
  const totalSpent = transactions
    .filter((transaction) => transaction.transaction_type === "debit")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const totalReceived = transactions
    .filter((transaction) => transaction.transaction_type === "credit")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const byCategory = transactions.reduce<Record<string, number>>((acc, transaction) => {
    if (transaction.transaction_type === "debit") acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount;
    return acc;
  }, {});
  const topCategory = Object.entries(byCategory).sort(([, a], [, b]) => b - a)[0]?.[0] || "none";

  return {
    totalSpent,
    totalReceived,
    netFlow: totalReceived - totalSpent,
    transactionCount: transactions.length,
    topCategory
  };
}
