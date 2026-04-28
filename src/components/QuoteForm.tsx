import { useState } from 'react';
import type { QuoteRequest, ClientType } from '@/lib/api';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface Props {
  onSubmit: (data: QuoteRequest) => void;
  loading: boolean;
}

interface Fields {
  projectDescription: string;
  estimatedHours: string;
  clientType: string | null;
}

interface Touched {
  projectDescription: boolean;
  estimatedHours: boolean;
  clientType: boolean;
}

function validate(fields: Fields) {
  const errors: Partial<Fields> = {};
  if (!fields.projectDescription.trim()) {
    errors.projectDescription = 'Project description is required.';
  } else if (fields.projectDescription.trim().length < 10) {
    errors.projectDescription = 'Description must be at least 10 characters.';
  }
  const hours = parseInt(fields.estimatedHours, 10);
  if (!fields.estimatedHours) {
    errors.estimatedHours = 'Estimated hours is required.';
  } else if (isNaN(hours) || hours <= 0) {
    errors.estimatedHours = 'Must be a positive whole number.';
  }
  if (!fields.clientType) {
    errors.clientType = 'Please select a client type.';
  }
  return errors;
}

function fieldClass(invalid: boolean) {
  return [
    'w-full rounded-lg bg-zinc-800 border px-3.5 py-2.5 text-sm text-white',
    'placeholder:text-zinc-600 outline-none transition-all duration-150',
    invalid
      ? 'border-red-500 ring-2 ring-red-500/20'
      : 'border-zinc-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20',
  ].join(' ');
}

export function QuoteForm({ onSubmit, loading }: Props) {
  const [fields, setFields] = useState<Fields>({
    projectDescription: '',
    estimatedHours: '',
    clientType: '',
  });
  const [touched, setTouched] = useState<Touched>({
    projectDescription: false,
    estimatedHours: false,
    clientType: false,
  });

  const errors = validate(fields);
  const hasErrors = Object.keys(errors).length > 0;

  function touch(name: keyof Touched) {
    setTouched(t => ({ ...t, [name]: true }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ projectDescription: true, estimatedHours: true, clientType: true });
    if (hasErrors) return;
    onSubmit({
      projectDescription: fields.projectDescription.trim(),
      estimatedHours: parseInt(fields.estimatedHours, 10),
      clientType: fields.clientType as ClientType,
    });
  }

  const descInvalid = touched.projectDescription && !!errors.projectDescription;
  const hoursInvalid = touched.estimatedHours && !!errors.estimatedHours;
  const typeInvalid = touched.clientType && !!errors.clientType;

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7">

        <div className="flex flex-col gap-2">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[10px] text-zinc-600 tabular-nums">01</span>
            <label htmlFor="projectDescription" className="text-xs text-zinc-400 uppercase tracking-wider font-medium">
              Project Description
            </label>
          </div>
          <textarea
            id="projectDescription"
            rows={4}
            placeholder="Describe the project in detail…"
            value={fields.projectDescription}
            onChange={e => setFields(f => ({ ...f, projectDescription: e.target.value }))}
            onBlur={() => touch('projectDescription')}
            aria-invalid={descInvalid}
            className={fieldClass(descInvalid) + ' resize-none leading-relaxed'}
          />
          {descInvalid && (
            <p className="text-xs text-red-400">{errors.projectDescription}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[10px] text-zinc-600 tabular-nums">02</span>
            <label htmlFor="estimatedHours" className="text-xs text-zinc-400 uppercase tracking-wider font-medium">
              Estimated Hours
            </label>
          </div>
          <input
            id="estimatedHours"
            type="number"
            min={1}
            placeholder="e.g. 40"
            value={fields.estimatedHours}
            onChange={e => setFields(f => ({ ...f, estimatedHours: e.target.value }))}
            onBlur={() => touch('estimatedHours')}
            aria-invalid={hoursInvalid}
            className={fieldClass(hoursInvalid)}
          />
          {hoursInvalid && (
            <p className="text-xs text-red-400">{errors.estimatedHours}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[10px] text-zinc-600 tabular-nums">03</span>
            <label htmlFor="clientType" className="text-xs text-zinc-400 uppercase tracking-wider font-medium">
              Client Type
            </label>
          </div>
          <Select
            value={fields.clientType}
            onValueChange={val => {
              setFields(f => ({ ...f, clientType: val }));
              touch('clientType');
            }}
          >
            <SelectTrigger
              id="clientType"
              aria-invalid={typeInvalid}
              className={[
                'w-full h-auto rounded-lg bg-zinc-800 px-3.5 py-2.5 text-sm text-white border transition-all duration-150',
                'data-placeholder:text-zinc-600',
                typeInvalid
                  ? 'border-red-500 ring-2 ring-red-500/20'
                  : 'border-zinc-700 focus-visible:border-amber-500 focus-visible:ring-2 focus-visible:ring-amber-500/20',
              ].join(' ')}
            >
              <SelectValue placeholder="Select client type…" />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="Individual">Individual</SelectItem>
              <SelectItem value="Business">Business</SelectItem>
              <SelectItem value="Agency">Agency</SelectItem>
            </SelectContent>
          </Select>
          {typeInvalid && (
            <p className="text-xs text-red-400">{errors.clientType}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-amber-400 px-4 py-3 text-sm font-bold text-zinc-950 uppercase tracking-wider transition-all duration-150 hover:bg-amber-300 disabled:opacity-40 disabled:cursor-not-allowed mt-1"
        >
          {loading ? 'Generating…' : 'Generate Quote →'}
        </button>
      </form>
    </div>
  );
}
