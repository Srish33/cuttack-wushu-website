import { useState, type FormEvent, type ReactNode } from 'react';
import { Input } from '../../../shared/components/Input';
import { ModalDialog } from '../../../shared/components/ModalDialog';
import { Textarea } from '../../../shared/components/Textarea';
import { FORM_FIELD_LIMITS, validateDojoEnquiry } from '../utils/validateForms';
import type { DojoEnquiryContent, DojoEnquiryValues } from '../types/dojoEnquiry';

export function DojoEnquiryModal({
  content,
  onClose,
  onSubmit,
}: {
  content: DojoEnquiryContent;
  onClose: () => void;
  onSubmit: (values: DojoEnquiryValues) => Promise<void>;
}) {
  const [values, setValues] = useState<DojoEnquiryValues>({
    fullName: '',
    email: '',
    phone: '',
    subject: content.subjectValue,
    dojoName: '',
    location: '',
    website: '',
    contactInfo: '',
    description: '',
    message: '',
  });
  const [validationActive, setValidationActive] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const displayedErrors = validationActive ? validateDojoEnquiry(values) : {};

  function update(field: keyof DojoEnquiryValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationActive(true);
    if (Object.keys(validateDojoEnquiry(values)).length) return;
    setIsSubmitting(true);
    setSubmitError('');
    try {
      await onSubmit(values);
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : content.fallbackErrorMessage);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ModalDialog
      title={content.title}
      eyebrow={content.eyebrow}
      subtitle={content.subtitle}
      panelClassName="bg-background-primary"
      onClose={onClose}
      wide
    >
      {submitted ? (
        <div role="status" className="py-6 text-center">
          <span className="material-symbols-outlined text-5xl text-gold" aria-hidden="true">
            check_circle
          </span>
          <h3 className="mt-3 font-headline text-headline-md uppercase text-primary">
            {content.successTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-body-md text-secondary">
            {content.successMessage}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 inline-flex h-12 items-center justify-center rounded-md border border-navy-button bg-navy-button px-6 font-label text-label-lg font-semibold text-white transition-colors hover:bg-navy-button-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {content.closeLabel}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <hr className="border-default" />
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label={content.fullNameLabel} error={displayedErrors.fullName}>
              <Input
                required
                maxLength={FORM_FIELD_LIMITS.name}
                placeholder={content.fullNamePlaceholder}
                value={values.fullName}
                onChange={(event) => update('fullName', event.target.value)}
              />
            </Field>
            <Field label={content.emailLabel} error={displayedErrors.email}>
              <Input
                required
                type="email"
                maxLength={FORM_FIELD_LIMITS.email}
                placeholder={content.emailPlaceholder}
                value={values.email}
                onChange={(event) => update('email', event.target.value)}
              />
            </Field>
            <Field label={content.phoneLabel} error={displayedErrors.phone}>
              <Input
                required
                type="tel"
                maxLength={FORM_FIELD_LIMITS.phone}
                placeholder={content.phonePlaceholder}
                value={values.phone}
                onChange={(event) => update('phone', event.target.value)}
              />
            </Field>
            <Field label={content.subjectLabel} error={displayedErrors.subject}>
              <Input
                required
                maxLength={FORM_FIELD_LIMITS.subject}
                value={values.subject}
                onChange={(event) => update('subject', event.target.value)}
              />
            </Field>
          </div>
          <h3 className="mt-8 font-label text-label-md font-semibold uppercase tracking-widest text-accent-label">
            {content.dojoInfoHeading}
          </h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <Field label={content.dojoNameLabel} error={displayedErrors.dojoName}>
              <Input
                required
                maxLength={FORM_FIELD_LIMITS.name}
                placeholder={content.dojoNamePlaceholder}
                value={values.dojoName}
                onChange={(event) => update('dojoName', event.target.value)}
              />
            </Field>
            <Field label={content.locationLabel} error={displayedErrors.location}>
              <Input
                required
                maxLength={FORM_FIELD_LIMITS.location}
                placeholder={content.locationPlaceholder}
                value={values.location}
                onChange={(event) => update('location', event.target.value)}
              />
            </Field>
            <Field label={content.websiteLabel} error={displayedErrors.website}>
              <Input
                type="url"
                maxLength={FORM_FIELD_LIMITS.website}
                placeholder={content.websitePlaceholder}
                value={values.website}
                onChange={(event) => update('website', event.target.value)}
              />
            </Field>
            <Field label={content.contactInfoLabel} error={displayedErrors.contactInfo}>
              <Input
                required
                maxLength={FORM_FIELD_LIMITS.contactInfo}
                placeholder={content.contactInfoPlaceholder}
                value={values.contactInfo}
                onChange={(event) => update('contactInfo', event.target.value)}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label={content.descriptionLabel} error={displayedErrors.description}>
                <Textarea
                  maxLength={FORM_FIELD_LIMITS.description}
                  placeholder={content.descriptionPlaceholder}
                  value={values.description}
                  onChange={(event) => update('description', event.target.value)}
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label={content.messageLabel} error={displayedErrors.message}>
                <Textarea
                  required
                  maxLength={FORM_FIELD_LIMITS.message}
                  placeholder={content.messagePlaceholder}
                  value={values.message}
                  onChange={(event) => update('message', event.target.value)}
                />
              </Field>
            </div>
          </div>
          {submitError && (
            <p
              role="alert"
              className="mt-8 rounded border border-default bg-background-secondary px-4 py-3 text-body-md text-form-error"
            >
              {submitError}
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-12 items-center justify-center rounded-md border border-default bg-surface px-6 font-label text-label-lg font-semibold text-primary transition-colors hover:bg-background-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {content.cancelLabel}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-12 items-center justify-center rounded-md border border-navy-button bg-navy-button px-6 font-label text-label-lg font-semibold text-white transition-colors hover:bg-navy-button-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:opacity-60"
            >
              {content.submitLabel}
            </button>
          </div>
        </form>
      )}
    </ModalDialog>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block font-label text-label-md font-semibold text-primary">
      {label}
      <span className="mt-2 block">{children}</span>
      {error && (
        <span role="alert" className="mt-1 block text-body-md font-normal text-form-error">
          {error}
        </span>
      )}
    </label>
  );
}
