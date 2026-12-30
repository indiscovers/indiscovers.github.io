import ContactForm from './ContactForm.jsx';
import Icon from '../../components/ui/Icon.jsx';
import { useRef, useEffect, useState } from 'react';
import { copyFeedbackMs, email } from '../../config/contact.js';
import { contactSection } from '../../config/navigation.js';
import { cx } from '../../utils/cx.js';
import SectionHead from '../../components/layout/SectionHead.jsx';
import layout from '../../components/layout/Layout.module.css';
import contact from './Contact.module.css';

export default function Contact({ t }) {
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
    <section id={contactSection.id} className={cx(contact.contact, layout.wrap)} data-reveal>
      <SectionHead>{t.contactIndex}</SectionHead>
      <div className={contact.panel}>
        <div className={contact.info}>
          <h2>{t.contactHeading}</h2>
          <p>{t.contactText}</p>
          <div className={contact.label}>Email</div>
          <div className={contact.email}>
            <a href={'mailto:' + email} ref={address}>
              {email}
            </a>
            <button type="button" title={t.copyEmail} aria-label={t.copyEmail} onClick={copyEmail}>
              <Icon name={feedback === 'copied' ? 'check' : 'copy'} size={20} />
            </button>
            <span role="status">{feedback ? t[feedback] : ''}</span>
          </div>
        </div>
        <ContactForm t={t} />
      </div>
    </section>
  );
}
