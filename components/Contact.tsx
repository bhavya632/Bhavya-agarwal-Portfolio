import React, { useState } from 'react';
import { RESUME_DATA } from '../constants';

declare global {
  interface ImportMetaEnv {
    VITE_GOOGLE_SCRIPT_URL?: string;
  }
  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}

const SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || '';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<FormState>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, timestamp: new Date().toISOString() }),
      });
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <ul className="links">
        <li><a href={`mailto:${RESUME_DATA.contact.email}`}>{RESUME_DATA.contact.email}</a></li>
        <li>{RESUME_DATA.contact.phone}</li>
        <li>{RESUME_DATA.contact.location}</li>
      </ul>

      <form onSubmit={handleSubmit}>
        <label>Name<input type="text" name="name" autoComplete="name" value={form.name} onChange={handleChange} required /></label>
        <label>Email<input type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} required /></label>
        <label>Subject<input type="text" name="subject" value={form.subject} onChange={handleChange} required /></label>
        <label>Message<textarea name="message" value={form.message} onChange={handleChange} required rows={3} /></label>

        <button type="submit" disabled={status === 'submitting' || !SCRIPT_URL}>
          {status === 'submitting' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status">
          {status === 'success' && "Message sent! I'll get back to you soon."}
          {status === 'error' && 'Something went wrong. Please try emailing me directly.'}
        </p>
      </form>
    </>
  );
};

export default Contact;
