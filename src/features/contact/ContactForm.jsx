import { useState } from 'react';
import { useSubmit } from '@formspree/react';
import { formId } from '../../config/contact.js';
import { Button } from '../../components/ui/Button.jsx';
import Icon from '../../components/ui/Icon.jsx';
import contact from './Contact.module.css';

export default function ContactForm({ t }) {
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const submit = useSubmit(formId);
  const pending = status === 'sending';
  async function send(event) {
    event.preventDefault();
    if (pending || !message.trim()) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    for (const field of ['name', 'email', 'message']) {
      const input = form.elements.namedItem(field);
      const value = input.value.trim();
      if (!value || value.length > input.maxLength || !input.checkValidity()) {
        setStatus('invalidForm');
        input.focus();
        return;
      }
      data.set(field, value);
    }
    setStatus('sending');
    try {
      const result = await submit(data);
      if (result.kind !== 'success') {
        setStatus('sendError');
        return;
      }
      form.reset();
      setMessage('');
      setStatus('sent');
    } catch {
      setStatus('sendError');
    }
  }
  return (
    <form
      className={contact.form}
      onChange={() => setStatus('')}
      onSubmit={send}
      aria-busy={pending}
    >
      <input type="text" name="_gotcha" hidden tabIndex={-1} autoComplete="off" />
      <label>
        {t.sender}
        <input
          name="name"
          readOnly={pending}
          maxLength={100}
          autoComplete="name"
          required
          pattern=".*\S.*"
          placeholder={t.senderHint}
        />
      </label>
      <label>
        {t.emailLabel}
        <input
          name="email"
          readOnly={pending}
          type="email"
          maxLength={254}
          autoComplete="email"
          required
          placeholder={t.emailHint}
        />
      </label>
      <label>
        <span>
          {t.message}
          <small>{message.length} / 1000</small>
        </span>
        <textarea
          name="message"
          readOnly={pending}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          maxLength={1000}
          required
          placeholder={t.messageHint}
        />
      </label>
      <div className={contact.actions}>
        <small role="status">{status ? t[status] : ''}</small>
        <Button type="submit" loading={pending} disabled={!message.trim()}>
          {pending ? t.sending : t.send}
          <Icon name="arrow-right" size={20} />
        </Button>
      </div>
    </form>
  );
}
