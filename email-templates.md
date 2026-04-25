# InboxLedger — Email Parser Templates
> Proprietary regex templates for 30+ Indian financial email senders

---

## Template Structure

```typescript
interface EmailTemplate {
  id: string
  source_name: string           // internal identifier
  display_name: string          // shown to users
  sender_emails: string[]       // exact sender addresses
  subject_patterns: RegExp[]    // subject line patterns
  amount_regex: RegExp          // captures INR amount
  merchant_regex?: RegExp       // captures merchant/payee
  date_regex?: RegExp           // captures transaction date
  reference_regex?: RegExp      // captures ref/txn ID
  transaction_type: 'debit' | 'credit' | 'dynamic'
  payment_method: string
  category_hint?: string        // default category for this sender
  logo_url?: string
  confidence: number            // base confidence score
}
```

---

## UPI Apps

### PhonePe
```typescript
{
  id: 'phonepe',
  display_name: 'PhonePe',
  sender_emails: ['noreply@phonepe.com', 'alerts@phonepe.com'],
  subject_patterns: [
    /You have (sent|paid) ₹[\d,]+/i,
    /Payment (successful|confirmed)/i,
    /Money received/i
  ],
  amount_regex: /₹\s*([\d,]+\.?\d*)/,
  merchant_regex: /(?:sent to|paid to|transferred to)\s+([A-Za-z0-9 &'.,-]+?)(?:\s*on|\s*via|\n)/i,
  transaction_type: 'dynamic', // debit for sent, credit for received
  payment_method: 'upi',
  confidence: 0.95
}
```

### Google Pay
```typescript
{
  id: 'gpay',
  display_name: 'Google Pay',
  sender_emails: ['noreply@gpay.com', 'googlepay-noreply@google.com'],
  subject_patterns: [
    /You sent ₹[\d,]+/i,
    /Payment of ₹[\d,]+/i,
    /You received ₹[\d,]+/i
  ],
  amount_regex: /₹([\d,]+(?:\.\d{2})?)/,
  merchant_regex: /(?:sent to|paid to)\s+([A-Za-z0-9 @._-]+?)(?:\s+on|\s+via|\n|$)/i,
  transaction_type: 'dynamic',
  payment_method: 'upi',
  confidence: 0.95
}
```

### Paytm
```typescript
{
  id: 'paytm',
  display_name: 'Paytm',
  sender_emails: ['donotreply@paytm.com', 'noreply@paytm.com'],
  subject_patterns: [
    /Payment of Rs\.[\d,]+/i,
    /Your Paytm transaction/i,
    /Money (sent|received)/i
  ],
  amount_regex: /(?:Rs\.|₹)\s*([\d,]+\.?\d*)/i,
  merchant_regex: /(?:paid to|sent to|transfer to)\s+([A-Za-z0-9 .@_-]+?)(?:\s+is|\s+on|\n)/i,
  transaction_type: 'dynamic',
  payment_method: 'upi',
  confidence: 0.92
}
```

---

## Banks — Debit Alerts

### HDFC Bank
```typescript
{
  id: 'hdfc_bank',
  display_name: 'HDFC Bank',
  sender_emails: ['alerts@hdfcbank.net', 'noreply@hdfcbank.com'],
  subject_patterns: [
    /Transaction alert/i,
    /HDFC Bank: (Debit|Credit) of INR/i,
    /INR [\d,]+ debited/i
  ],
  amount_regex: /(?:INR|Rs\.?)\s*([\d,]+\.?\d*)\s*(?:has been|is)/i,
  merchant_regex: /(?:at|to|Info:)\s+([A-Za-z0-9 /&'.,-]+?)(?:\s+on|\s+Avl|\s+Ref|\.|\n)/i,
  date_regex: /on (\d{2}-\d{2}-\d{4})/,
  reference_regex: /(?:Ref|Transaction ID)[:\s]+([A-Z0-9]+)/i,
  transaction_type: 'dynamic',
  payment_method: 'debit_card',
  confidence: 0.93
}
```

### ICICI Bank
```typescript
{
  id: 'icici_bank',
  display_name: 'ICICI Bank',
  sender_emails: ['alerts@icicibank.com', 'noreply@icicibank.com'],
  subject_patterns: [
    /ICICI Bank Account (Debit|Credit)/i,
    /Transaction on your ICICI/i
  ],
  amount_regex: /(?:INR|Rs)\s*([\d,]+\.?\d*)/i,
  merchant_regex: /(?:at|towards|to)\s+([A-Za-z0-9 /&'.,_-]+?)(?:\.\s|on|Avl|Ref|\n)/i,
  transaction_type: 'dynamic',
  payment_method: 'debit_card',
  confidence: 0.92
}
```

### SBI
```typescript
{
  id: 'sbi',
  display_name: 'State Bank of India',
  sender_emails: ['sbiatm@sbi.co.in', 'alerts@sbi.co.in'],
  subject_patterns: [
    /Alert from SBI/i,
    /SBI: Transaction alert/i
  ],
  amount_regex: /(?:Rs\.|INR)\s*([\d,]+\.?\d*)/i,
  merchant_regex: /(?:at|to|Info:)\s+([A-Za-z0-9 /&'.,-]+?)(?:\s+on|Ref|Bal|\n)/i,
  transaction_type: 'dynamic',
  payment_method: 'debit_card',
  confidence: 0.90
}
```

### Axis Bank
```typescript
{
  id: 'axis_bank',
  display_name: 'Axis Bank',
  sender_emails: ['alerts@axisbank.com', 'noreply@axisbank.com'],
  subject_patterns: [
    /Axis Bank: Transaction/i,
    /Debit\/Credit Alert/i
  ],
  amount_regex: /(?:INR|Rs\.?)\s*([\d,]+\.?\d*)/i,
  merchant_regex: /(?:at|to)\s+([A-Za-z0-9 /&'.,_-]+?)(?:\s+on|\s+Ref|Bal|\n)/i,
  transaction_type: 'dynamic',
  payment_method: 'debit_card',
  confidence: 0.91
}
```

---

## Credit Cards

### HDFC Credit Card
```typescript
{
  id: 'hdfc_cc',
  display_name: 'HDFC Credit Card',
  sender_emails: ['hdfcbank.alerts@hdfcbank.com'],
  subject_patterns: [
    /Transaction of INR/i,
    /HDFC Bank Credit Card Alert/i
  ],
  amount_regex: /(?:INR|Rs\.?)\s*([\d,]+\.?\d*)/i,
  merchant_regex: /(?:at|at merchant)\s+([A-Za-z0-9 /&'.,_-]+?)(?:\s+on|\s+Card|Avl|\n)/i,
  transaction_type: 'debit',
  payment_method: 'credit_card',
  confidence: 0.94
}
```

### SBI Credit Card
```typescript
{
  id: 'sbi_cc',
  display_name: 'SBI Card',
  sender_emails: ['sbicard.com@alerts.sbicard.com', 'noreply@sbicard.com'],
  subject_patterns: [
    /SBI Card transaction alert/i,
    /Transaction of Rs\./i
  ],
  amount_regex: /(?:Rs\.|INR)\s*([\d,]+\.?\d*)/i,
  merchant_regex: /(?:at|towards)\s+([A-Za-z0-9 /&'.,_-]+?)(?:\s+on|\s+TXN|Avl|\n)/i,
  transaction_type: 'debit',
  payment_method: 'credit_card',
  confidence: 0.92
}
```

---

## E-commerce

### Amazon India
```typescript
{
  id: 'amazon_india',
  display_name: 'Amazon India',
  sender_emails: ['order-update@amazon.in', 'auto-confirm@amazon.in'],
  subject_patterns: [
    /Your Amazon order/i,
    /Order Confirmation/i,
    /Payment confirmed/i
  ],
  amount_regex: /(?:Order Total|Total Amount|Grand Total)[:\s]+(?:INR|₹|Rs\.?)\s*([\d,]+\.?\d*)/i,
  merchant_regex: () => 'Amazon India', // always Amazon
  date_regex: /Estimated delivery[:\s]+([A-Za-z]+ \d+, \d{4})/i,
  reference_regex: /Order #([0-9-]+)/i,
  transaction_type: 'debit',
  payment_method: 'dynamic', // card/UPI/COD
  category_hint: 'shopping',
  confidence: 0.97
}
```

### Flipkart
```typescript
{
  id: 'flipkart',
  display_name: 'Flipkart',
  sender_emails: ['noreply@flipkart.com', 'order@flipkart.com'],
  subject_patterns: [
    /Order Confirmed!/i,
    /Payment Received/i
  ],
  amount_regex: /(?:Total Amount|Order Total)[:\s]+₹\s*([\d,]+\.?\d*)/i,
  merchant_regex: () => 'Flipkart',
  reference_regex: /Order ID[:\s]+([A-Z0-9]+)/i,
  transaction_type: 'debit',
  payment_method: 'dynamic',
  category_hint: 'shopping',
  confidence: 0.96
}
```

---

## Food & Delivery

### Swiggy
```typescript
{
  id: 'swiggy',
  display_name: 'Swiggy',
  sender_emails: ['noreply@swiggy.in'],
  subject_patterns: [
    /Your Swiggy order/i,
    /Order confirmed/i
  ],
  amount_regex: /(?:Bill amount|Total)[:\s]+₹\s*([\d,]+\.?\d*)/i,
  merchant_regex: /from\s+([A-Za-z0-9 &'.,_-]+?)(?:\s+is|\s+has|\.|\n)/i,
  transaction_type: 'debit',
  payment_method: 'dynamic',
  category_hint: 'food_dining',
  confidence: 0.96
}
```

### Zomato
```typescript
{
  id: 'zomato',
  display_name: 'Zomato',
  sender_emails: ['no-reply@zomato.com'],
  subject_patterns: [
    /Your Zomato order/i,
    /Order #/i
  ],
  amount_regex: /(?:Total|Bill)[:\s]+₹\s*([\d,]+\.?\d*)/i,
  merchant_regex: /from\s+([A-Za-z0-9 &'.,_-]+?)(?:\s+\(|\s+is|\.|\n)/i,
  transaction_type: 'debit',
  payment_method: 'dynamic',
  category_hint: 'food_dining',
  confidence: 0.95
}
```

### Blinkit / BigBasket
```typescript
{
  id: 'blinkit',
  display_name: 'Blinkit',
  sender_emails: ['noreply@blinkit.com', 'orders@grofers.com'],
  subject_patterns: [/Order delivered/i, /Your Blinkit order/i],
  amount_regex: /(?:Total|Paid)[:\s]+₹\s*([\d,]+\.?\d*)/i,
  merchant_regex: () => 'Blinkit',
  transaction_type: 'debit',
  category_hint: 'food_dining',
  confidence: 0.94
}
```

---

## Travel

### MakeMyTrip
```typescript
{
  id: 'makemytrip',
  display_name: 'MakeMyTrip',
  sender_emails: ['bookings@makemytrip.com', 'noreply@makemytrip.com'],
  subject_patterns: [
    /Booking Confirmation/i,
    /Your (flight|hotel|bus) booking/i
  ],
  amount_regex: /(?:Total Amount Paid|Grand Total)[:\s]+(?:INR|₹|Rs\.?)\s*([\d,]+\.?\d*)/i,
  reference_regex: /Booking ID[:\s]+([A-Z0-9]+)/i,
  transaction_type: 'debit',
  category_hint: 'travel_transport',
  confidence: 0.95
}
```

---

## Utilities & Telecom

### Airtel
```typescript
{
  id: 'airtel',
  display_name: 'Airtel',
  sender_emails: ['noreply@airtel.in', 'alerts@airtel.in'],
  subject_patterns: [
    /Recharge successful/i,
    /Payment received/i,
    /Bill payment/i
  ],
  amount_regex: /(?:Rs\.|₹)\s*([\d,]+\.?\d*)/i,
  merchant_regex: () => 'Airtel',
  transaction_type: 'debit',
  category_hint: 'bills_utilities',
  confidence: 0.94
}
```

---

## Subscriptions / OTT

### Netflix India
```typescript
{
  id: 'netflix',
  display_name: 'Netflix',
  sender_emails: ['info@mailer.netflix.com'],
  subject_patterns: [/Your Netflix payment/i, /Receipt for/i],
  amount_regex: /(?:Total|Amount)[:\s]+(?:INR|₹|Rs\.?)\s*([\d,]+\.?\d*)/i,
  merchant_regex: () => 'Netflix',
  transaction_type: 'debit',
  category_hint: 'entertainment',
  confidence: 0.96
}
```

---

## Template Matching Algorithm

```typescript
export function findMatchingTemplate(
  senderEmail: string,
  subject: string
): EmailTemplate | null {
  // Exact sender email match first (fastest)
  const byEmail = TEMPLATES.find(t =>
    t.sender_emails.some(e => e.toLowerCase() === senderEmail.toLowerCase())
  )
  if (byEmail) return byEmail

  // Domain match
  const senderDomain = senderEmail.split('@')[1]
  const byDomain = TEMPLATES.find(t =>
    t.sender_emails.some(e => e.includes(senderDomain))
  )
  if (byDomain) return byDomain

  // Subject pattern match
  const bySubject = TEMPLATES.find(t =>
    t.subject_patterns?.some(p => p.test(subject))
  )

  return bySubject || null
}
```
