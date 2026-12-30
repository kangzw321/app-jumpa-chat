"use client";
import { useState, type FormEvent } from 'react';
import type { UIStrings } from '@/lib/ui-strings';

export default function ContactForm({ strings }: { strings: UIStrings }) {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const message = String(data.get('message') || '').trim();
    const email = String(data.get('email') || '').trim();
    if (!message) { setStatus(strings.empty); form.querySelector('textarea')?.focus(); return; }
    setPending(true);
    setStatus(strings.sending);
    try {
      const response = await fetch('/api/_site/contact', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({message,email}) });
      const result = await response.json();
      if (response.ok && result.ok === true) { form.reset(); setStatus(strings.sent); }
      else setStatus(response.status === 429 ? strings.limited : response.status === 413 ? strings.large : result.error === 'invalid_email' ? strings.invalidEmail : strings.failed);
    } catch { setStatus(strings.failed); }
    finally { setPending(false); }
  }
  return <form className="contact-form" data-shipsite-contact onSubmit={submit} method="post" action="/api/_site/contact" noValidate>
    <label>{strings.message}<textarea name="message" rows={5} maxLength={5000} required readOnly={pending} /></label>
    <label>{strings.email}<input type="email" name="email" maxLength={320} autoComplete="email" readOnly={pending} /></label>
    <button className="ss-primary" type="submit" aria-busy={pending} disabled={pending}>{pending ? strings.sending : strings.send}</button>
    <p data-shipsite-status role="status" aria-live="polite">{status}</p>
  </form>;
}
