import { useMemo, useState, type FormEvent } from 'react';
import { Input } from '../../../shared/components/Input';
import { PageIntro } from '../../../shared/components/PageIntro';
import { SectionNav, type SectionNavItem } from '../../../shared/components/SectionNav';
import { Textarea } from '../../../shared/components/Textarea';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { listFaqs, submitVisitorQuestion } from '../services/faqsService';
import { getFaqsIntro } from '../services/siteContentService';
import { FORM_FIELD_LIMITS, validateQuestion } from '../utils/validateForms';

export default function FaqsPage() {
  const state = useAsyncData(listFaqs);
  const introState = useAsyncData(getFaqsIntro);
  const [topic, setTopic] = useState('All topics');
  const [values, setValues] = useState({ name: '', email: '', question: '' });
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState('');
  const displayedErrors = submitted ? validateQuestion(values) : {};
  const topics = useMemo(
    () =>
      state.data
        ? ['All topics', ...new Set(state.data.map((item) => item.topic))]
        : ['All topics'],
    [state.data],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(validateQuestion(values)).length) return;
    try {
      await submitVisitorQuestion(values);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to submit your question.');
    }
  }

  if (!introState.data)
    return (
      <main>
        <VisitorContentState state={introState}>{() => null}</VisitorContentState>
      </main>
    );
  const intro = introState.data;
  return (
    <main>
      <SectionNav
        sections={
          [
            { id: 'ask-question', label: 'Ask a Question' },
            { id: 'published-questions', label: 'FAQs' },
          ] as SectionNavItem[]
        }
      />
      <PageIntro title={intro.title} description={intro.description} dark />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:px-8 py-section-y lg:grid-cols-2">
        <form
          id="ask-question"
          onSubmit={handleSubmit}
          noValidate
          className="scroll-mt-24 self-start rounded border border-default bg-surface p-6 "
        >
          <p className="font-label text-label-sm uppercase text-accent-label ">Ask a question</p>
          <h2 className="mt-2 font-title text-title-lg">Send a question</h2>
          <p className="mt-2 text-body-md text-secondary ">
            Questions are intended for moderation before publication.
          </p>
          <div className="mt-5 space-y-4">
            <label className="block font-semibold font-label text-label-md">
              Name
              <Input
                required
                minLength={2}
                maxLength={FORM_FIELD_LIMITS.name}
                value={values.name}
                onChange={(event) => setValues({ ...values, name: event.target.value })}
                className="mt-2"
              />
              {displayedErrors.name && (
                <span className="text-body-md text-error">{displayedErrors.name}</span>
              )}
            </label>
            <label className="block font-semibold font-label text-label-md">
              Email
              <Input
                required
                type="email"
                maxLength={FORM_FIELD_LIMITS.email}
                value={values.email}
                onChange={(event) => setValues({ ...values, email: event.target.value })}
                className="mt-2"
              />
              {displayedErrors.email && (
                <span className="text-body-md text-error">{displayedErrors.email}</span>
              )}
            </label>
            <label className="block font-semibold font-label text-label-md">
              Your question
              <Textarea
                required
                minLength={10}
                maxLength={FORM_FIELD_LIMITS.question}
                rows={4}
                value={values.question}
                onChange={(event) => setValues({ ...values, question: event.target.value })}
                className="mt-2"
              />
              {displayedErrors.question && (
                <span className="text-body-md text-error">{displayedErrors.question}</span>
              )}
              <span className="mt-1 block text-right font-label text-label-sm text-secondary">
                {values.question.length} / {FORM_FIELD_LIMITS.question}
              </span>
            </label>
            <button
              type="submit"
              className="w-full rounded bg-gradient-to-r from-button-primary to-rust px-4 py-3 font-label text-label-md text-white hover:from-rust hover:to-button-primary"
            >
              Submit for Review
            </button>
            {message && (
              <p role="alert" className="text-body-md text-form-error">
                {message}
              </p>
            )}
          </div>
        </form>
        <div id="published-questions" className="scroll-mt-24">
          <div role="group" aria-label="Filter FAQs by topic" className="mb-6 flex flex-wrap gap-2">
            {topics.map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={topic === item}
                onClick={() => setTopic(item)}
                className={`rounded-full border px-4 py-2 font-label text-label-md ${topic === item ? 'border-selected-border bg-selected-background text-selected-text' : 'border-default bg-surface'}`}
              >
                {item}
              </button>
            ))}
          </div>
          <VisitorContentState state={state}>
            {(faqs) => {
              const entries = faqs.filter((item) => topic === 'All topics' || item.topic === topic);
              return (
                <div className="space-y-3">
                  {entries.map((item) => (
                    <details
                      key={item.question}
                      className="rounded border border-default bg-surface p-5 "
                    >
                      <summary className="cursor-pointer font-title text-title-md">
                        {item.question}
                      </summary>
                      <p className="mt-4 text-body-md text-secondary ">{item.answer}</p>
                    </details>
                  ))}
                </div>
              );
            }}
          </VisitorContentState>
        </div>
      </section>
    </main>
  );
}
