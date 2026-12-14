import { useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PageIntro } from '../../../shared/components/PageIntro';
import { Input } from '../../../shared/components/Input';
import { Textarea } from '../../../shared/components/Textarea';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getContactContent, submitEnquiry } from '../services/siteContentService';
import { FORM_FIELD_LIMITS, validateEnquiry, type FormErrors } from '../utils/validateForms';

export default function ContactPage() {
  const state = useAsyncData(getContactContent);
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
      setMessage(
        error instanceof Error
          ? error.message
          : (state.data?.form.fallbackErrorMessage ?? 'Unable to submit your enquiry.'),
      );
    }
  }

  if (!state.data)
    return (
      <main>
        <VisitorContentState state={state}>{() => null}</VisitorContentState>
      </main>
    );
  const contact = state.data;
  return (
    <main>
      <PageIntro
        eyebrow={contact.intro.eyebrow}
        title={contact.intro.title}
        description={contact.intro.description}
        dark
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-section-y lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-5">
          <article className="rounded border border-default bg-surface p-6 ">
            <h2 className="font-title text-title-lg">{contact.secretary.heading}</h2>
            <p className="mt-3 text-body-md text-secondary ">
              <a href={contact.secretary.phoneHref}>{contact.secretary.phoneLabel}</a>
            </p>
            <p className="mt-2 text-body-md text-secondary ">
              <a href={contact.secretary.emailHref}>{contact.secretary.emailLabel}</a>
            </p>
          </article>
          <iframe
            title={contact.map.title}
            src={contact.map.embedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-64 w-full rounded border border-default "
          />
          <article className="rounded border border-default bg-surface p-6 ">
            <h2 className="font-title text-title-lg">{contact.location.heading}</h2>
            <p className="mt-2 text-body-md text-secondary ">{contact.location.addressLabel}</p>
            <a
              className="mt-3 inline-block font-label text-label-md underline"
              href={contact.location.mapsHref}
              target="_blank"
              rel="noreferrer"
            >
              {contact.location.mapsLabel}
            </a>
          </article>
          <p className="text-body-md text-secondary ">
            {contact.location.noteText}{' '}
            <Link to={contact.location.noteLinkHref} className="underline">
              {contact.location.noteLinkLabel}
            </Link>{' '}
            {contact.location.noteSuffix}
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded border border-default bg-surface p-6 "
        >
          <h2 className="font-headline text-headline-md uppercase">{contact.form.heading}</h2>
          <p className="mt-2 text-body-md text-secondary ">{contact.form.description}</p>
          <div className="mt-6 grid gap-4">
            <Field label={contact.form.nameLabel} error={errors.name}>
              <Input
                required
                minLength={2}
                maxLength={FORM_FIELD_LIMITS.name}
                autoComplete="name"
                value={values.name}
                onChange={(event) => setValues({ ...values, name: event.target.value })}
              />
            </Field>
            <Field label={contact.form.emailLabel} error={errors.email}>
              <Input
                required
                type="email"
                maxLength={FORM_FIELD_LIMITS.email}
                autoComplete="email"
                value={values.email}
                onChange={(event) => setValues({ ...values, email: event.target.value })}
              />
            </Field>
            <label className="font-label text-label-md">
              {contact.form.topicLabel}
              <select
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                className="mt-2 block w-full rounded border-default bg-input "
              >
                {contact.form.topics.map((topicOption) => (
                  <option key={topicOption.value} value={topicOption.value}>
                    {topicOption.label}
                  </option>
                ))}
              </select>
            </label>
            {topic === 'dojo' && (
              <label className="font-label text-label-md">
                {contact.form.trainingCentreLabel}
                <Input className="mt-2" placeholder={contact.form.trainingCentrePlaceholder} />
              </label>
            )}
            <Field label={contact.form.messageLabel} error={errors.message}>
              <Textarea
                required
                minLength={10}
                maxLength={FORM_FIELD_LIMITS.message}
                rows={5}
                value={values.message}
                onChange={(event) => setValues({ ...values, message: event.target.value })}
              />
            </Field>
            <button
              type="submit"
              className="justify-self-start rounded bg-gradient-to-r from-button-primary to-rust px-5 py-3 font-label text-label-md text-white hover:from-rust hover:to-button-primary"
            >
              {contact.form.submitLabel}
            </button>
            {message && (
              <p role="alert" className="text-body-md text-form-error">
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
      {children && <div className="mt-2">{children}</div>}
      {error && <span className="mt-1 block text-body-md text-error ">{error}</span>}
    </label>
  );
}
