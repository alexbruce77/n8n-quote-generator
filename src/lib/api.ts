const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL as string;

export type ClientType = 'Individual' | 'Business' | 'Agency';

export interface QuoteRequest {
  projectDescription: string;
  estimatedHours: number;
  clientType: ClientType;
}

export interface LineItem {
  label: string;
  amount: number;
}

export interface QuoteResponse {
  summary: string;
  lineItems: LineItem[];
  subtotal: number;
  tax: number;
  total: number;
}

export async function fetchQuote(data: QuoteRequest): Promise<QuoteResponse> {
  const res = await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json() as Promise<QuoteResponse>;
}
