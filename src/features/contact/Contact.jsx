import ContactForm from './ContactForm.jsx';
import { IconButton } from '../../components/ui/Button.jsx';
import { useRef, useEffect, useState } from 'react';
import { copyFeedbackMs, email } from '../../config/contact.js';
import { contactSection } from '../../config/navigation.js';
import Section from '../../components/layout/Section.jsx';
import contact from './Contact.module.css';

export default function Contact({ t, text }) {
  const [feedback, setFeedback] = useState('');
  const address = useRef(null);
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(''), copyFeedbackMs);
    return () => clearTimeout(timer);
  }, [feedback]);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback('copied');
      return;
    } catch {
      if (address.current) {
        const range = document.createRange();
        range.selectNodeContents(address.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setFeedback('manual');
    }
  };
  return (
    <Section id={contactSection.id} className={contact.contact} index={t.contactIndex}>
      <div className={contact.panel}>
        <div className={contact.info}>
          <h2>{t.contactHeading}</h2>
          <p>{text}</p>
          <div className={contact.label}>{t.email}</div>
          <div className={contact.email}>
            <a href={'mailto:' + email} ref={address}>
              {email}
            </a>
            <IconButton
              label={t.copyEmail}
              title={t.copyEmail}
              icon={feedback === 'copied' ? 'check' : 'copy'}
              onClick={copyEmail}
            />
            <span role="status">{feedback ? t[feedback] : ''}</span>
          </div>
        </div>
        <ContactForm t={t} />
      </div>
    </Section>
  );
}
