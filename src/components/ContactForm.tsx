'use client';

import { FormEvent, useState } from 'react';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error('Failed to submit request');
      setStatus('success');
      event.currentTarget.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="space-y-4 rounded-2xl border border-[var(--border)] bg-white p-6" onSubmit={onSubmit}>
      <h3 className="text-xl font-semibold">Appointment & Consultation Request</h3>
      <p className="text-sm text-[var(--muted)]">
        This form currently uses a local mock handler. It can be connected to Supabase or email delivery later.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <input className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm" name="name" placeholder="Full name" required />
        <input className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm" name="phone" placeholder="Phone number" required />
        <input className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm" name="email" placeholder="Email" required type="email" />
        <input className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm" name="service" placeholder="Service of interest" required />
        <input className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm" name="preferredDate" placeholder="Preferred date" type="date" />
        <input className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm" name="preferredTime" placeholder="Preferred time" type="time" />
      </div>
      <textarea className="min-h-28 w-full rounded-xl border border-[var(--border)] px-3 py-2 text-sm" name="message" placeholder="Tell us a little about your hair goals..." />
      <button className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-strong)]" disabled={status === 'submitting'} type="submit">
        {status === 'submitting' ? 'Submitting...' : 'Send Request'}
      </button>
      {status === 'success' ? <p className="text-sm text-green-700">Thanks! Your request was received.</p> : null}
      {status === 'error' ? <p className="text-sm text-red-700">Something went wrong. Please call the salon instead.</p> : null}
    </form>
  );
}
