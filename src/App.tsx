import { useState } from 'react';
import { fetchQuote } from '@/lib/api';
import type { QuoteRequest, QuoteResponse } from '@/lib/api';
import { QuoteForm } from '@/components/QuoteForm';
import { QuoteResult } from '@/components/QuoteResult';

function ErrorBanner({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="mt-6 rounded-xl border border-red-900/60 bg-red-950/30 p-5">
      <p className="text-[10px] uppercase tracking-[0.25em] text-red-400 mb-1">Error</p>
      <p className="text-sm text-zinc-400 mb-3">{message}</p>
      <button
        onClick={onRetry}
        className="text-xs text-amber-400 hover:text-amber-300 uppercase tracking-widest transition-colors"
      >
        Try Again →
      </button>
    </div>
  );
}

export default function App() {
  const [quote, setQuote] = useState<QuoteResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formKey, setFormKey] = useState(0);

  async function handleSubmit(data: QuoteRequest) {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchQuote(data);
      setQuote(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleStartOver() {
    setQuote(null);
    setError(null);
    setFormKey(k => k + 1);
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      <main className="mx-auto max-w-lg px-6 py-16">
        <header className="mb-12">
          <p className="text-[10px] uppercase tracking-[0.25em] text-amber-400 mb-4">
            Project Quoting
          </p>
          <h1 className="text-5xl font-black tracking-tighter text-white leading-none mb-4">
            Quote<br />
            <span className="text-amber-400">Generator.</span>
          </h1>
          <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
            Describe your project, set the scope, and receive a structured professional estimate.
          </p>
        </header>

        <QuoteForm key={formKey} onSubmit={handleSubmit} loading={loading} />

        {error && <ErrorBanner message={error} onRetry={() => setError(null)} />}

        {quote && <QuoteResult quote={quote} onStartOver={handleStartOver} />}
      </main>
    </div>
  );
}
