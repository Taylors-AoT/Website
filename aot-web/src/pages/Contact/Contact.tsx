import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { styles } from './ContactStyles';
import contactDetails from '../../data/contact.json';
import { validateEmail } from '../../utils/validators';
import { getIcon } from '../../utils/icons';

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialForm: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const updateField = (
    field: keyof FormState,
    value: string,
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setStatus('idle');
    setErrorMessage('');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name || !form.email || !form.subject || !form.message) {
      setStatus('error');
      setErrorMessage('Please complete every field.');
      return;
    }

    if (!validateEmail(form.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    // Prototype only: Formspree will be connected later.
    setStatus('success');
    setForm(initialForm);
  };

  return (
    <div className={styles.container}>
      <div className={styles.infoSection}>
        <div>
          <h1 className={styles.title}>Get in Touch</h1>
          <p className={styles.infoText}>
            Have a question, an idea for a collaboration, or just want to say
            hi? Feel free to drop us a message.
          </p>
        </div>

        <div className="space-y-6">
          {contactDetails.map((item, index) => {
            const Icon = getIcon(item.iconId);

            return (
              <div key={`${item.label}-${index}`} className={styles.contactItem}>
                <div className={styles.contactIconBox}>
                  <Icon className="h-6 w-6" />
                </div>

                <div>
                  <span className={styles.label}>{item.label}</span>
                  <p className={styles.value}>{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.formSection}>
        <h2 className={styles.formTitle}>Send a Message</h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className={styles.inputGroup}>
            <label htmlFor="name" className={styles.inputLabel}>
              Name
            </label>
            <input
              id="name"
              type="text"
              className={styles.input}
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder="Your name"
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="email" className={styles.inputLabel}>
              Email
            </label>
            <input
              id="email"
              type="email"
              className={styles.input}
              value={form.email}
              onChange={(event) => updateField('email', event.target.value)}
              placeholder="your@email.com"
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="subject" className={styles.inputLabel}>
              Subject
            </label>
            <input
              id="subject"
              type="text"
              className={styles.input}
              value={form.subject}
              onChange={(event) => updateField('subject', event.target.value)}
              placeholder="What would you like to ask?"
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="message" className={styles.inputLabel}>
              Message
            </label>
            <textarea
              id="message"
              className={styles.textarea}
              value={form.message}
              onChange={(event) => updateField('message', event.target.value)}
              placeholder="How can we help?"
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            <Send className="mr-2 inline h-4 w-4" />
            Send Message
          </button>

          {status === 'error' && (
            <div className={styles.errorMsg} role="alert">
              {errorMessage}
            </div>
          )}

          {status === 'success' && (
            <div className={styles.successMsg} role="status">
              Your message is ready to be connected to Formspree.
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Contact;