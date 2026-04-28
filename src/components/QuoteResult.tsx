import type { QuoteResponse } from '@/lib/api';

interface Props {
  quote: QuoteResponse;
  onStartOver: () => void;
}

const fmt = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

export function QuoteResult({ quote, onStartOver }: Props) {
  return (
    <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900 overflow-hidden">
      <div className="border-b border-zinc-800 px-8 py-5 flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-amber-400 mb-1">Estimate Ready</p>
          <h2 className="text-lg font-bold text-white tracking-tight">Your Quote</h2>
        </div>
        <button
          onClick={onStartOver}
          className="text-xs text-zinc-500 hover:text-amber-400 uppercase tracking-widest transition-colors"
        >
          ← New Quote
        </button>
      </div>

      <div className="px-8 py-6 flex flex-col gap-6">
        <p className="text-sm text-zinc-400 leading-relaxed">{quote.summary}</p>

        <div>
          <p className="text-[10px] uppercase tracking-widest text-zinc-600 mb-3">Breakdown</p>
          <div className="flex flex-col divide-y divide-zinc-800/80">
            {quote.lineItems.map((item, i) => (
              <div key={i} className="flex justify-between items-baseline py-2.5">
                <span className="text-sm text-zinc-300">{item.label}</span>
                <span className="font-mono text-sm text-white">{fmt(item.amount)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-800/50 px-5 py-4 flex flex-col gap-2.5">
          <div className="flex justify-between items-baseline text-sm">
            <span className="text-zinc-500">Subtotal</span>
            <span className="font-mono text-zinc-300">{fmt(quote.subtotal)}</span>
          </div>
          <div className="flex justify-between items-baseline text-sm">
            <span className="text-zinc-500">Tax</span>
            <span className="font-mono text-zinc-300">{fmt(quote.tax)}</span>
          </div>
          <div className="h-px bg-zinc-700 my-1" />
          <div className="flex justify-between items-baseline">
            <span className="text-sm font-semibold text-white uppercase tracking-wider">Total</span>
            <span className="font-mono text-xl font-bold text-amber-400">{fmt(quote.total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
