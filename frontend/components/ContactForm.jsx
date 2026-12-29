'use client';

import { useEffect, useRef, useState } from 'react';
import { PLAN_STORAGE_KEY } from '../lib/planner';

const SERVICE_OPTIONS = [
  { value: 'Static & Dynamic Websites', label: 'Static & Dynamic Websites' },
  { value: 'E-commerce Development', label: 'E-commerce Development' },
  { value: 'CRM / LMS / SaaS Platforms', label: 'CRM / LMS / SaaS Platforms' },
  {
    value: 'Learning Management Systems, CRM & Business Platforms',
    label: 'LMS, CRM & business platforms',
  },
  { value: 'AI & Chatbot Solutions', label: 'AI & Chatbot Solutions' },
  { value: 'Blockchain Solutions', label: 'Blockchain Solutions' },
  { value: 'Digital Marketing & SEO', label: 'Digital Marketing & SEO' },
  {
    value: 'Portfolio Websites for PhD Scholars & Scientists',
    label: 'PhD & scientist portfolio websites',
  },
  { value: 'Classbo', label: 'Classbo (coaching class software)' },
  { value: 'AiVert', label: 'AiVert (WhatsApp Business workspace)' },
];

function apiBase() {
  const base = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:4000';
  return base.replace(/\/$/, '');
}

export default function ContactForm() {
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const formRef = useRef(null);

  // Start from the choices made in the home page planner, if there are any.
  useEffect(() => {
    try {
      const plan = JSON.parse(sessionStorage.getItem(PLAN_STORAGE_KEY));
      if (!plan) return;
      const { service, message: text } = formRef.current;
      if (!text.value) text.value = plan.message;
      if (!service.value) service.value = plan.service;
    } catch {
      // Storage is blocked or unreadable: leave the form empty.
    }
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('sending');
    setMessage('');
    const form = event.currentTarget;
    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      service: form.service.value,
      message: form.message.value.trim(),
      source: 'Website contact form',
    };

    try {
      const res = await fetch(`${apiBase()}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const errText =
          data.errors?.map((e) => e.msg).join(' ') || data.message || 'Your message was not sent. Please check the form and try again.';
        throw new Error(errText);
      }
      setStatus('success');
      setMessage('Thank you. We have your message and will get back to you.');
      form.reset();
      try {
        sessionStorage.removeItem(PLAN_STORAGE_KEY);
      } catch {
        // Nothing was stored.
      }
    } catch (err) {
      setStatus('error');
      const isNetwork =
        err instanceof TypeError ||
        (typeof err?.message === 'string' && err.message.toLowerCase().includes('fetch'));
      setMessage(
        isNetwork
          ? 'Your message was not sent because we could not connect. Check your internet connection and try again, or message us on WhatsApp.'
          : err.message || 'Your message was not sent. Please try again, or message us on WhatsApp.'
      );
    }
  }

  return (
    <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input type="text" name="name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input type="email" name="email" required autoComplete="email" />
      </label>
      <label>
        Phone or WhatsApp number
        <input type="tel" name="phone" required autoComplete="tel" />
      </label>
      <label>
        What do you need?
        <select name="service" required defaultValue="">
          <option value="" disabled>
            Choose a service or product
          </option>
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        About your project (optional)
        <textarea name="message" rows={6} />
      </label>
      <div role="status">
        {message && (
          <p className={status === 'error' ? 'form-message form-message-error' : 'form-message form-message-success'}>
            {message}
          </p>
        )}
      </div>
      <button type="submit" className="button button-primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send enquiry'}
      </button>
    </form>
  );
}
