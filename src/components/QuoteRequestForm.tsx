import { useState, type FormEvent } from 'react';
import { Loader2 } from 'lucide-react';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

const SUCCESS_MESSAGE = "Thanks for getting in touch! We'll review your request and get back to you within one business day.";
const ERROR_MESSAGE = 'Something went wrong. Please try again or call us directly.';

export default function QuoteRequestForm() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errMsg, setErrMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    const formData = new FormData(form);
    if (formData.get('_gotcha')) return;

    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const phone = String(formData.get('phone') ?? '').trim();
    const serviceType = String(formData.get('serviceType') ?? '');
    const propertyType = String(formData.get('propertyType') ?? '');
    const message = String(formData.get('message') ?? '').trim();

    setStatus('sending');
    setErrMsg('');

    try {
      const res = await fetch('/api/contact/quote-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [{ body: message || 'New quote request submission' }],
            data: {
              __gd_contact_form_title: 'Quote Request',
              'Service Required': serviceType,
              'Property Type': propertyType,
              'Phone Number': phone,
            },
          },
          user: { email, name },
        }),
      });

      const json = await res.json();
      if (json.success) {
        setStatus('success');
        form.reset();
      } else {
        throw new Error(json.error || 'Something went wrong.');
      }
    } catch (err) {
      setStatus('error');
      setErrMsg(err instanceof Error ? err.message : ERROR_MESSAGE);
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <div className="w-14 h-14 rounded-full bg-accent/15 flex items-center justify-center">
          <svg className="w-7 h-7 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-primary">Quote Request Sent</h3>
        <p className="text-muted-foreground max-w-sm">{SUCCESS_MESSAGE}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      {/* Honeypot */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        style={{ position: 'absolute', left: '-9999px' }}
        aria-hidden="true"
      />

      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-semibold text-foreground">
            Full Name <span className="text-destructive" aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="e.g. Jane Smith"
            className="w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-semibold text-foreground">
            Email Address <span className="text-destructive" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="e.g. jane@example.com"
            className="w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition"
          />
        </div>
      </div>

      {/* Phone */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="phone" className="text-sm font-semibold text-foreground">
          Phone Number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="e.g. 082 000 0000"
          className="w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition"
        />
      </div>

      {/* Service + Property type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="serviceType" className="text-sm font-semibold text-foreground">
            Service Required <span className="text-destructive" aria-hidden="true">*</span>
          </label>
          <select
            id="serviceType"
            name="serviceType"
            required
            className="w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition"
          >
            <option value="">Select a service…</option>
            <option value="Interior Plastering">Interior Plastering</option>
            <option value="Exterior Plastering">Exterior Plastering</option>
            <option value="Skimming & Smoothing">Skimming &amp; Smoothing</option>
            <option value="Waterproofing">Waterproofing</option>
            <option value="Repairs & Patching">Repairs &amp; Patching</option>
            <option value="Not sure">Not sure — need advice</option>
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="propertyType" className="text-sm font-semibold text-foreground">
            Property Type
          </label>
          <select
            id="propertyType"
            name="propertyType"
            className="w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition"
          >
            <option value="">Select…</option>
            <option value="Residential – House">Residential – House</option>
            <option value="Residential – Flat / Apartment">Residential – Flat / Apartment</option>
            <option value="Commercial">Commercial</option>
            <option value="New Build">New Build</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-semibold text-foreground">
          Project Details <span className="text-destructive" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Describe the work needed — which rooms, approximate size, any specific concerns…"
          className="w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition resize-none"
        />
      </div>

      {/* Error */}
      {status === 'error' && (
        <p role="alert" className="text-sm text-destructive bg-destructive/10 rounded-md px-4 py-3 border border-destructive/20">
          {errMsg || ERROR_MESSAGE}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-accent text-white font-bold rounded hover:bg-accent/90 transition-all duration-200 hover:-translate-y-0.5 shadow-md disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 text-base self-start"
      >
        {status === 'sending' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          'Send Quote Request'
        )}
      </button>
    </form>
  );
}
