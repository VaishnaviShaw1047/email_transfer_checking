import type { TransactionType } from "@/lib/types";

export type EmailTemplate = {
  id: string;
  displayName: string;
  senderEmails: string[];
  subjectPatterns: RegExp[];
  amountRegex: RegExp;
  merchantRegex?: RegExp;
  fixedMerchant?: string;
  transactionType: TransactionType | "dynamic";
  paymentMethod: string;
  categoryHint?: string;
  confidence: number;
};

export const templates: EmailTemplate[] = [
  {
    id: "phonepe",
    displayName: "PhonePe",
    senderEmails: ["noreply@phonepe.com", "alerts@phonepe.com"],
    subjectPatterns: [/You have (sent|paid) INR ?[\d,]+/i, /Payment (successful|confirmed)/i, /Money received/i],
    amountRegex: /(?:INR|Rs\.?)\s*([\d,]+\.?\d*)/i,
    merchantRegex: /(?:sent to|paid to|transferred to)\s+([A-Za-z0-9 &'.,-]+?)(?:\s*on|\s*via|\n|$)/i,
    transactionType: "dynamic",
    paymentMethod: "upi",
    categoryHint: "transfer",
    confidence: 0.95
  },
  {
    id: "gpay",
    displayName: "Google Pay",
    senderEmails: ["noreply@gpay.com", "googlepay-noreply@google.com"],
    subjectPatterns: [/You sent INR ?[\d,]+/i, /Payment of INR ?[\d,]+/i, /You received INR ?[\d,]+/i],
    amountRegex: /(?:INR|Rs\.?)\s*([\d,]+(?:\.\d{2})?)/i,
    merchantRegex: /(?:sent to|paid to|received from)\s+([A-Za-z0-9 @._-]+?)(?:\s+on|\s+via|\n|$)/i,
    transactionType: "dynamic",
    paymentMethod: "upi",
    categoryHint: "transfer",
    confidence: 0.95
  },
  {
    id: "hdfc_bank",
    displayName: "HDFC Bank",
    senderEmails: ["alerts@hdfcbank.net", "noreply@hdfcbank.com"],
    subjectPatterns: [/Transaction alert/i, /HDFC Bank: (Debit|Credit) of INR/i, /INR [\d,]+ debited/i],
    amountRegex: /(?:INR|Rs\.?)\s*([\d,]+\.?\d*)\s*(?:has been|is|debited|credited)/i,
    merchantRegex: /(?:at|to|Info:)\s+([A-Za-z0-9 /&'.,-]+?)(?:\s+on|\s+Avl|\s+Ref|\.|\n|$)/i,
    transactionType: "dynamic",
    paymentMethod: "debit_card",
    categoryHint: "other",
    confidence: 0.93
  },
  {
    id: "amazon_india",
    displayName: "Amazon India",
    senderEmails: ["order-update@amazon.in", "auto-confirm@amazon.in"],
    subjectPatterns: [/Your Amazon order/i, /Order Confirmation/i, /Payment confirmed/i],
    amountRegex: /(?:Order Total|Total Amount|Grand Total)[:\s]+(?:INR|Rs\.?)\s*([\d,]+\.?\d*)/i,
    fixedMerchant: "Amazon India",
    transactionType: "debit",
    paymentMethod: "dynamic",
    categoryHint: "shopping",
    confidence: 0.97
  },
  {
    id: "swiggy",
    displayName: "Swiggy",
    senderEmails: ["noreply@swiggy.in"],
    subjectPatterns: [/Your Swiggy order/i, /Order confirmed/i],
    amountRegex: /(?:Bill amount|Total)[:\s]+(?:INR|Rs\.?)\s*([\d,]+\.?\d*)/i,
    merchantRegex: /from\s+([A-Za-z0-9 &'.,_-]+?)(?:\s+is|\s+has|\.|\n|$)/i,
    transactionType: "debit",
    paymentMethod: "dynamic",
    categoryHint: "food_dining",
    confidence: 0.96
  },
  {
    id: "airtel",
    displayName: "Airtel",
    senderEmails: ["noreply@airtel.in", "alerts@airtel.in"],
    subjectPatterns: [/Recharge successful/i, /Payment received/i, /Bill payment/i],
    amountRegex: /(?:Rs\.?|INR)\s*([\d,]+\.?\d*)/i,
    fixedMerchant: "Airtel",
    transactionType: "debit",
    paymentMethod: "upi",
    categoryHint: "bills_utilities",
    confidence: 0.94
  }
];

export function findMatchingTemplate(senderEmail: string, subject: string) {
  const lowerSender = senderEmail.toLowerCase();
  const byEmail = templates.find((template) => template.senderEmails.some((email) => email.toLowerCase() === lowerSender));
  if (byEmail) return byEmail;

  const senderDomain = lowerSender.split("@")[1];
  const byDomain = templates.find((template) => template.senderEmails.some((email) => senderDomain && email.endsWith(senderDomain)));
  if (byDomain) return byDomain;

  return templates.find((template) => template.subjectPatterns.some((pattern) => pattern.test(subject))) || null;
}
