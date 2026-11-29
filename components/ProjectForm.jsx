'use client';
import { useState } from 'react';

export default function ProjectForm({ service = '', estimate = null, compact = false }) {
  const [state, setState] = useState({ status: 'idle', msg: '' });
  async function submit(e) {
    e.preventDefault();
    setState({ status: 'sending', msg: '' });
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, estimate }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      setState({ status: 'done', msg: '' });
    } catch (err) {
      setState({ status: 'error', msg: err.message || 'Something went wrong.' });
    }
  }
  if (state.status === 'done')
    return <div className="form-done"><h3>Thanks, we have your enquiry.</h3><p>We will reply within 1 to 2 working days.</p></div>;
  return (
    <form className={`pform ${compact ? 'compact' : ''}`} onSubmit={submit}>
      <input name="website" tabIndex={-1} autoComplete="off" className="hp-field" aria-hidden="true" />
      <label>Your name<input name="name" required maxLength={100} /></label>
      <div className="row2">
        <label>Email<input name="email" type="email" /></label>
        <label>Phone<input name="phone" type="tel" /></label>
      </div>
      <div className="row2">
        <label>Service
          <select name="service" defaultValue={service}>
            <option value="">Not sure yet</option>
            <option>Mobile app</option><option>Website</option><option>Business software</option><option>Custom solution</option>
          </select>
        </label>
        <label>Budget
          <select name="budget" defaultValue="">
            <option value="">Not decided</option>
            <option>Under ₹50,000</option><option>₹50,000 to ₹1,50,000</option><option>Above ₹1,50,000</option>
          </select>
        </label>
      </div>
      <label>Describe your idea<textarea name="idea" rows={compact ? 3 : 5} required maxLength={2000} placeholder="What should it do, and who will use it?" /></label>
      {state.status === 'error' && <p className="form-error" role="alert">{state.msg}</p>}
      <button className="btn primary" disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Sending...' : 'Send enquiry'}</button>
      <p className="form-note">Give at least an email or a phone number so we can reply.</p>
    </form>
  );
}