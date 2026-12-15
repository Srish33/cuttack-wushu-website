import { useState, type FormEvent, type ReactNode } from 'react';
import { PageHero } from '../../../shared/components/PageHero';
import { SectionNav, type SectionNavItem } from '../../../shared/components/SectionNav';
import { Input } from '../../../shared/components/Input';
import { Textarea } from '../../../shared/components/Textarea';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getContactContent, submitEnquiry } from '../services/siteContentService';
import { FORM_FIELD_LIMITS, validateEnquiry } from '../utils/validateForms';

export default function ContactPage() {
  const state = useAsyncData(getContactContent);
  const [topic, setTopic] = useState('general');
  const [trainingCentre, setTrainingCentre] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState('');
  const [values, setValues] = useState({ name: '', email: '', phone: '', message: '' });
  const enquiryValues = {
    ...values,
    topic,
    ...(topic === 'dojo-information' ? { trainingCentre } : {}),
  };
  const displayedErrors = submitted ? validateEnquiry(enquiryValues) : {};

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const enquiryValues = {
      ...values,
      topic,
      ...(topic === 'dojo-information' ? { trainingCentre } : {}),
    };
    if (Object.keys(validateEnquiry(enquiryValues)).length) return;
    try {
      await submitEnquiry(enquiryValues);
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
      <SectionNav
        sections={
          [
            { id: 'contact-info', label: 'Contact Information' },
            { id: 'enquiry-form', label: 'Enquiry Form' },
          ] as SectionNavItem[]
        }
      />
      <PageHero
        title={contact.intro.title}
        description={contact.intro.description}
        image={contact.intro.image}
        imageWidth={contact.intro.imageWidth}
        imageHeight={contact.intro.imageHeight}
        imageAlt={contact.intro.imageAlt}
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:px-8 py-section-y lg:grid-cols-[0.8fr_1.2fr]">
        <div id="contact-info" className="scroll-mt-24 space-y-5">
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
              className="mt-3 inline-block font-semibold font-label text-label-md underline"
              href={contact.location.mapsHref}
              target="_blank"
              rel="noreferrer"
            >
              {contact.location.mapsLabel}
            </a>
          </article>
        </div>
        <form
          id="enquiry-form"
          onSubmit={handleSubmit}
          noValidate
          className="w-full max-w-[600px] scroll-mt-24 justify-self-center rounded border border-default bg-surface p-8 lg:justify-self-end"
        >
          <h2 className="font-headline text-headline-md uppercase">{contact.form.heading}</h2>
          <p className="mt-2 text-body-md text-secondary ">{contact.form.description}</p>
          <div className="mt-6 grid gap-5">
            <Field label={contact.form.nameLabel} error={displayedErrors.name}>
              <Input
                required
                minLength={2}
                maxLength={FORM_FIELD_LIMITS.name}
                autoComplete="name"
                value={values.name}
                onChange={(event) => setValues({ ...values, name: event.target.value })}
              />
            </Field>
            <Field label={contact.form.emailLabel} error={displayedErrors.email}>
              <Input
                required
                type="email"
                maxLength={FORM_FIELD_LIMITS.email}
                autoComplete="email"
                value={values.email}
                onChange={(event) => setValues({ ...values, email: event.target.value })}
              />
            </Field>
            <Field label={contact.form.phoneLabel} error={displayedErrors.phone}>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[14px] top-1/2 -translate-y-1/2 font-label text-label-md text-secondary"
                >
                  +91
                </span>
                <Input
                  required
                  type="tel"
                  inputMode="tel"
                  maxLength={FORM_FIELD_LIMITS.phone}
                  autoComplete="tel"
                  placeholder="98765 43210"
                  className="pl-12"
                  value={values.phone}
                  onChange={(event) => setValues({ ...values, phone: event.target.value })}
                />
              </div>
            </Field>
            <label className="text-[14px] font-bold text-primary">
              {contact.form.topicLabel}
              <select
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                className="mt-2 block h-[46px] w-full rounded-md border border-default bg-input px-[14px] text-base text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold"
              >
                {contact.form.topics.map((topicOption) => (
                  <option key={topicOption.value} value={topicOption.value}>
                    {topicOption.label}
                  </option>
                ))}
              </select>
            </label>
            {topic === 'dojo-information' && (
              <Field
                label={contact.form.trainingCentreLabel}
                error={displayedErrors.trainingCentre}
              >
                <Input
                  maxLength={FORM_FIELD_LIMITS.trainingCentre}
                  placeholder={contact.form.trainingCentrePlaceholder}
                  value={trainingCentre}
                  onChange={(event) => setTrainingCentre(event.target.value)}
                />
              </Field>
            )}
            <Field label={contact.form.messageLabel} error={displayedErrors.message}>
              <Textarea
                required
                minLength={10}
                maxLength={FORM_FIELD_LIMITS.message}
                rows={5}
                value={values.message}
                onChange={(event) => setValues({ ...values, message: event.target.value })}
              />
            </Field>
            <p className="-mt-2 text-right font-label text-label-sm text-secondary">
              {values.message.length} / {FORM_FIELD_LIMITS.message}
            </p>
            <button
              type="submit"
              className="h-12 w-full rounded-md bg-navy font-headline text-base font-bold uppercase tracking-wide text-white transition-colors hover:bg-button-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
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
    <label className="text-[14px] font-bold text-primary">
      {label}
      {children && <div className="mt-2">{children}</div>}
      {error && <span className="mt-2 block text-body-md text-error ">{error}</span>}
    </label>
  );
}
