import { useRef, useEffect, useState } from 'react';
import { cx } from '../utils.js';
import SectionHead from './SectionHead.jsx';
import layout from '../Layout.module.css';
import contact from '../Contact.module.css';

export default function Contact({ t }) {
  const [feedback, setFeedback] = useState('');
  const address = useRef(null);
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(''), 4500);
    return () => clearTimeout(timer);
  }, [feedback]);
  const copyEmail = async () => {
    let copied = false;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText('indiscovers@gmail.com');
        copied = true;
      }
    } catch {}
    if (!copied) {
      const field = document.createElement('textarea');
      field.value = 'indiscovers@gmail.com';
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      try { copied = document.execCommand('copy'); } catch {}
      field.remove();
    }
    if (!copied && address.current) {
      const range = document.createRange();
      range.selectNodeContents(address.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
    setFeedback(copied ? 'copied' : 'manual');
  };
  return <section id="contact" className={cx(contact.contact, layout.wrap)} data-reveal>
    <SectionHead>{t.contactIndex}</SectionHead>
    <div className={contact.panel}>
      <div><h2>{t.contactHeading}</h2><p>{t.contactText}</p></div>
      <div className={contact.actions}>
        <a className={contact.email} href="mailto:indiscovers@gmail.com"><span ref={address}>indiscovers@gmail.com</span><span aria-hidden="true">↗</span></a>
        <button className={contact.copy} type="button" onClick={copyEmail}>{t.copyEmail}</button>
        <span className={contact.feedback} role="status" aria-live="polite">{feedback ? t[feedback] : ''}</span>
      </div>
    </div>
  </section>;
}
