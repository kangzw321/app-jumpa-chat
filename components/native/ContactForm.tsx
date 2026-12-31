'use client';
import { useState } from 'react';
import { uiStringsFor } from '@/lib/ui-strings';

type Status = 'idle'|'sending'|'success'|'error';

export function ContactForm() {
  const s = uiStringsFor('en').contact;
  const [status,setStatus] = useState<Status>('idle');
  const [message,setMessage] = useState('');

  async function submit(event:React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if(!form.reportValidity()) return;
    setStatus('sending');
    setMessage('');
    const data = new FormData(form);
    try {
      const response = await fetch('/api/_site/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:data.get('email'),message:data.get('message'),website:data.get('website')})});
      const result = await response.json().catch(()=>({})) as {ok?:boolean;error?:string};
      if(!response.ok || !result.ok) throw new Error(result.error || 'contact_failed');
      setStatus('success');
      setMessage(s.success);
      form.reset();
    } catch {
      setStatus('error');
      setMessage(s.error);
    }
  }

  return <form className="contact-form" data-shipsite-contact onSubmit={submit}>
    <div className="contact-field"><label htmlFor="contact-email">{s.email}</label><input id="contact-email" type="email" name="email" autoComplete="email" required maxLength={320} disabled={status==='sending'} aria-describedby={status==='error'?'contact-status':undefined}/></div>
    <div className="contact-field"><label htmlFor="contact-message">{s.message}</label><textarea id="contact-message" name="message" rows={6} required minLength={2} maxLength={5000} disabled={status==='sending'} aria-describedby={status==='error'?'contact-status':undefined}/></div>
    <div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Website</label><input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off"/></div>
    <button className="ss-primary contact-submit" type="submit" disabled={status==='sending'} aria-busy={status==='sending'}>{status==='sending'?s.sending:s.submit}</button>
    <p id="contact-status" className="form-status" data-shipsite-status role="status" aria-live="polite" data-state={status}>{message}</p>
  </form>;
}
