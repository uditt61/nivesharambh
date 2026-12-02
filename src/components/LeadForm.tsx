'use client';

import { useState, type FormEvent } from 'react';
import type { LeadFormType } from '@/lib/leads-store';

export interface LeadFormProps {
  formType: LeadFormType;
  className?: string;
  submitLabel: string;
  submitClassName?: string;
  submitStyle?: React.CSSProperties;
  children: React.ReactNode;
}

export function LeadForm({
  formType,
  className = '',
  submitLabel,
  submitClassName = 'btn btn-primary btn-lg',
  submitStyle = { width: '100%', justifyContent: 'center' },
  children,
}: LeadFormProps) {
  const [status, setStatus] = useState<{ text: string; isError: boolean } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload: Record<string, string> = { formType };

    formData.forEach((value, key) => {
      if (typeof value === 'string') {
        payload[key] = value;
      }
    });

    setSubmitting(true);
    setStatus({ text: 'Submitting your request...', isError: false });

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { success?: boolean; message?: string };

      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Please check the required fields and try again.');
      }

      setStatus({
        text: json.message || 'Thank you! Our team will connect with you shortly.',
        isError: false,
      });
      form.reset();
    } catch (err) {
      setStatus({
        text: err instanceof Error ? err.message : 'Unable to submit right now. Please try again.',
        isError: true,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={className} onSubmit={handleSubmit} noValidate>
      {children}
      <button
        type="submit"
        className={submitClassName}
        style={submitStyle}
        disabled={submitting}
      >
        {submitting ? 'Submitting...' : submitLabel}
      </button>
      <div
        className={`form-status${status?.isError ? ' is-error' : ''}`}
        role="status"
        aria-live="polite"
      >
        {status?.text || ''}
      </div>
    </form>
  );
}
