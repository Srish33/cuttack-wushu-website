import { useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PageIntro } from '../../../shared/components/PageIntro';
import { submitEnquiry } from '../services/visitorService';
import { validateEnquiry, type FormErrors } from '../utils/validateForms';

export default function ContactPage() {
  const [topic, setTopic] = useState('general');
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState('');
  const [values, setValues] = useState({ name: '', email: '', message: '' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    try {
      await submitEnquiry(values);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to submit your enquiry.');
    }
  }

  return (
    <main>
      <PageIntro
        eyebrow="Get in touch"
        title="Contact the association"
        description="Use the verified public contact details below or prepare an enquiry. Form delivery will be enabled with the visitor API."
        dark
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-section-y lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-5">
          <article className="rounded border border-light-border-default bg-light-surface p-6 dark:border-dark-border-default dark:bg-dark-surface">
            <h2 className="font-title text-title-lg">General Secretary</h2>
            <p className="mt-3 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
              <a href="tel:+918908517326">+91 89085 17326</a>
            </p>
            <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
              <a href="mailto:prasadnayak2941@gmail.com">prasadnayak2941@gmail.com</a>
            </p>
          </article>
          <iframe
            title="Map showing Cuttack, Odisha"
            src="https://maps.google.com/maps?q=Cuttack%2C%20Odisha%2C%20India&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-64 w-full rounded border border-light-border-default dark:border-dark-border-default"
          />
          <article className="rounded border border-light-border-default bg-light-surface p-6 dark:border-dark-border-default dark:bg-dark-surface">
            <h2 className="font-title text-title-lg">Location</h2>
            <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
              Cuttack, Odisha, India
            </p>
            <a
              className="mt-3 inline-block font-label text-label-md underline"
              href="https://www.google.com/maps/search/?api=1&query=Cuttack%2C+Odisha%2C+India"
              target="_blank"
              rel="noreferrer"
            >
              Open Cuttack in Maps →
            </a>
          </article>
          <p className="text-body-md text-light-text-secondary dark:text-dark-text-secondary">
            A specific association office address and verified social media links are not available
            yet. View the{' '}
            <Link to="/dojos" className="underline">
              public dojo listing
            </Link>{' '}
            for training-centre details.
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded border border-light-border-default bg-light-surface p-6 dark:border-dark-border-default dark:bg-dark-surface"
        >
          <h2 className="font-headline text-headline-md uppercase">Send an enquiry</h2>
          <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
            Fields marked required are validated in your browser. The submission service is not
            connected yet.
          </p>
          <div className="mt-6 grid gap-4">
            <Field label="Your name" error={errors.name}>
              <input
                required
                minLength={2}
                autoComplete="name"
                value={values.name}
                onChange={(event) => setValues({ ...values, name: event.target.value })}
              />
            </Field>
            <Field label="Email address" error={errors.email}>
              <input
                required
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(event) => setValues({ ...values, email: event.target.value })}
              />
            </Field>
            <label className="font-label text-label-md">
              Enquiry topic
              <select
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                className="mt-2 block w-full rounded border-light-border-default bg-light-background-primary dark:border-dark-border-default dark:bg-dark-background-secondary"
              >
                <option value="general">General</option>
                <option value="dojo">Training centre</option>
                <option value="media">Media and website</option>
              </select>
            </label>
            {topic === 'dojo' && (
              <label className="font-label text-label-md">
                Training centre
                <input
                  className="mt-2 block w-full rounded border-light-border-default bg-light-background-primary dark:border-dark-border-default dark:bg-dark-background-secondary"
                  placeholder="For example, Pumas Cuttack"
                />
              </label>
            )}
            <Field label="Message" error={errors.message}>
              <textarea
                required
                minLength={10}
                rows={5}
                value={values.message}
                onChange={(event) => setValues({ ...values, message: event.target.value })}
              />
            </Field>
            <button
              type="submit"
              className="justify-self-start rounded bg-gradient-to-r from-red to-rust px-5 py-3 font-label text-label-md text-white hover:from-rust hover:to-red dark:from-dark-button-primary dark:to-rust dark:hover:from-rust dark:hover:to-dark-button-primary"
            >
              Submit enquiry
            </button>
            {message && (
              <p
                role="alert"
                className="text-body-md text-light-button-primary dark:text-dark-accent-label"
              >
                {message}
              </p>
            )}
          </div>
        </form>
      </section>
    </main>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="font-label text-label-md">
      {label}
      {children && (
        <div className="mt-2 [&_input]:block [&_input]:w-full [&_input]:rounded [&_input]:border-light-border-default [&_input]:bg-light-background-primary [&_input]:dark:border-dark-border-default [&_input]:dark:bg-dark-background-secondary [&_textarea]:block [&_textarea]:w-full [&_textarea]:rounded [&_textarea]:border-light-border-default [&_textarea]:bg-light-background-primary [&_textarea]:dark:border-dark-border-default [&_textarea]:dark:bg-dark-background-secondary">
          {children}
        </div>
      )}
      {error && (
        <span className="mt-1 block text-body-md text-light-button-primary dark:text-dark-accent-label">
          {error}
        </span>
      )}
    </label>
  );
}
