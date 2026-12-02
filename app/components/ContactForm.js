'use client';

import { useState } from 'react';
import Link from 'next/link';

const empty = { name: '', email: '', company: '', message: '', hp_field: '' };

export default function ContactForm({ calendarUrl }) {
  const [values, setValues] = useState(empty);
  const [status, setStatus] = useState('idle');
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  function update(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('sending');
    setFormError('');
    setFieldErrors({});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        setStatus('error');
        setFormError(data.error || 'The message did not send. Email danjerr@logosnova.com directly.');
        setFieldErrors(data.fields || {});
        return;
      }
      setStatus('success');
      setValues(empty);
    } catch {
      setStatus('error');
      setFormError('The message did not send. Email danjerr@logosnova.com directly.');
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="max-w-xl">
        <p className="font-display text-2xl text-gold">Message sent.</p>
        <p className="mt-3 text-ink">I will reply by email.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-xl flex-col gap-4" noValidate>
      <label className="flex flex-col gap-2 text-sm text-muted">
        Name
        <input
          className="field"
          name="name"
          autoComplete="name"
          maxLength={100}
          required
          value={values.name}
          onChange={update}
        />
        {fieldErrors.name ? <span className="field-error">{fieldErrors.name}</span> : null}
      </label>

      <label className="flex flex-col gap-2 text-sm text-muted">
        Email
        <input
          className="field"
          type="email"
          name="email"
          autoComplete="email"
          maxLength={254}
          required
          value={values.email}
          onChange={update}
        />
        {fieldErrors.email ? <span className="field-error">{fieldErrors.email}</span> : null}
      </label>

      <label className="flex flex-col gap-2 text-sm text-muted">
        Company, if any
        <input
          className="field"
          name="company"
          autoComplete="organization"
          maxLength={120}
          value={values.company}
          onChange={update}
        />
        {fieldErrors.company ? <span className="field-error">{fieldErrors.company}</span> : null}
      </label>

      <label className="flex flex-col gap-2 text-sm text-muted">
        Message
        <textarea
          className="field min-h-40 resize-y"
          name="message"
          maxLength={4000}
          required
          value={values.message}
          onChange={update}
        />
        {fieldErrors.message ? <span className="field-error">{fieldErrors.message}</span> : null}
      </label>

      <label className="hp" aria-hidden="true">
        Leave this field blank
        <input
          tabIndex={-1}
          autoComplete="off"
          name="hp_field"
          value={values.hp_field}
          onChange={update}
        />
      </label>

      {formError ? (
        <p role="alert" className="text-sm text-[#f3c1c1]">
          {formError}
        </p>
      ) : null}

      <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending' : 'Send message'}
      </button>

      <p className="text-sm text-muted">
        I use your name and email only to reply.{' '}
        <Link href="/privacy" className="text-link">
          Privacy policy
        </Link>
        .
        {calendarUrl ? (
          <>
            {' '}
            Or{' '}
            <a className="text-link" href={calendarUrl} target="_blank" rel="noopener noreferrer">
              pick a time on my calendar
            </a>
            .
          </>
        ) : null}
      </p>
    </form>
  );
}
