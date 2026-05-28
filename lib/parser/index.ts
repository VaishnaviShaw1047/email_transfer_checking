import OpenAI from "openai";
import { z } from "zod";
import { env, requireEnv } from "@/lib/env";
import type { Transaction } from "@/lib/types";
import { findMatchingTemplate } from "@/lib/parser/templates";

const parsedTransactionSchema = z.object({
  is_financial: z.boolean().default(true),
  amount: z.number().positive(),
  currency: z.enum(["INR", "USD"]).default("INR"),
  transaction_type: z.enum(["debit", "credit", "refund", "unknown"]),
  merchant_name: z.string().min(1),
  category: z.string().default("other"),
  transaction_date: z.string(),
  source: z.string().default("ai_fallback"),
  payment_method: z.string().default("unknown"),
  reference_number: z.string().nullable().optional(),
  is_gst_applicable: z.boolean().default(false),
  gst_amount: z.number().nullable().optional()
});

export type ParseInput = {
  body: string;
  senderEmail: string;
  subject: string;
  receivedAt?: string;
};

function cleanAmount(value: string) {
  return Number(value.replace(/,/g, ""));
}

function dynamicType(subject: string, body: string) {
  const haystack = `${subject} ${body}`.toLowerCase();
  if (haystack.includes("received") || haystack.includes("credited")) return "credit" as const;
  if (haystack.includes("refund")) return "refund" as const;
  if (haystack.includes("debit") || haystack.includes("sent") || haystack.includes("paid")) return "debit" as const;
  return "unknown" as const;
}

function normalizeMerchant(value: string) {
  return value.replace(/\s+/g, " ").trim().slice(0, 120);
}

export async function parseEmail(input: ParseInput): Promise<Transaction | null> {
  const template = findMatchingTemplate(input.senderEmail, input.subject);
  if (template) {
    const amountMatch = input.body.match(template.amountRegex) || input.subject.match(template.amountRegex);
    if (amountMatch?.[1]) {
      const merchantMatch = template.merchantRegex ? input.body.match(template.merchantRegex) || input.subject.match(template.merchantRegex) : null;
      const merchant = normalizeMerchant(template.fixedMerchant || merchantMatch?.[1] || template.displayName);
      const type = template.transactionType === "dynamic" ? dynamicType(input.subject, input.body) : template.transactionType;
      return {
        id: `parsed_${Date.now()}`,
        amount: cleanAmount(amountMatch[1]),
        currency: "INR",
        transaction_type: type,
        merchant_name: merchant,
        merchant_normalized: merchant,
        category: template.categoryHint || "other",
        description: input.subject,
        transaction_date: input.receivedAt || new Date().toISOString(),
        source: template.id,
        payment_method: template.paymentMethod,
        is_gst_applicable: /GST|invoice|tax/i.test(input.body),
        raw_email_snippet: input.body.slice(0, 500),
        parser_confidence: template.confidence,
        is_verified: false,
        tags: []
      };
    }
  }

  if (!env.OPENAI_API_KEY) return null;
  return parseWithOpenAI(input);
}

async function parseWithOpenAI(input: ParseInput): Promise<Transaction | null> {
  const openai = new OpenAI({ apiKey: requireEnv("OPENAI_API_KEY") });
  const completion = await openai.chat.completions.create({
    model: env.OPENAI_MODEL,
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "inboxledger_transaction",
        strict: true,
        schema: {
          type: "object",
          additionalProperties: false,
          properties: {
            is_financial: { type: "boolean" },
            amount: { type: "number" },
            currency: { type: "string", enum: ["INR", "USD"] },
            transaction_type: { type: "string", enum: ["debit", "credit", "refund", "unknown"] },
            merchant_name: { type: "string" },
            category: {
              type: "string",
              enum: ["food_dining", "travel_transport", "shopping", "bills_utilities", "entertainment", "healthcare", "financial", "transfer", "education", "other"]
            },
            transaction_date: { type: "string" },
            source: { type: "string" },
            payment_method: { type: "string" },
            reference_number: { type: ["string", "null"] },
            is_gst_applicable: { type: "boolean" },
            gst_amount: { type: ["number", "null"] }
          },
          required: [
            "is_financial",
            "amount",
            "currency",
            "transaction_type",
            "merchant_name",
            "category",
            "transaction_date",
            "source",
            "payment_method",
            "reference_number",
            "is_gst_applicable",
            "gst_amount"
          ]
        }
      }
    },
    temperature: 0,
    messages: [
      {
        role: "system",
        content:
          "You extract Indian financial transaction data from emails. Return JSON only. If the email is not financial, return {\"is_financial\":false}. Categories: food_dining, travel_transport, shopping, bills_utilities, entertainment, healthcare, financial, transfer, education, other."
      },
      {
        role: "user",
        content: `From: ${input.senderEmail}\nSubject: ${input.subject}\nReceived: ${input.receivedAt || new Date().toISOString()}\n\n${input.body.slice(0, 2400)}`
      }
    ],
    max_tokens: 450
  });

  const content = completion.choices[0]?.message.content;
  if (!content) return null;
  const raw = JSON.parse(content);
  if (raw.is_financial === false) return null;
  const parsed = parsedTransactionSchema.parse(raw);

  return {
    id: `ai_${Date.now()}`,
    amount: parsed.amount,
    currency: parsed.currency,
    transaction_type: parsed.transaction_type,
    merchant_name: parsed.merchant_name,
    merchant_normalized: normalizeMerchant(parsed.merchant_name),
    category: parsed.category,
    description: input.subject,
    transaction_date: parsed.transaction_date,
    source: parsed.source,
    payment_method: parsed.payment_method,
    reference_number: parsed.reference_number || undefined,
    is_gst_applicable: parsed.is_gst_applicable,
    gst_amount: parsed.gst_amount || undefined,
    raw_email_snippet: input.body.slice(0, 500),
    parser_confidence: 0.75,
    is_verified: false,
    tags: ["ai_fallback"]
  };
}
