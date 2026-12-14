import { useMemo, useState, type FormEvent } from 'react';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useVisitorContent } from '../hooks/useVisitorContent';
import { submitVisitorQuestion } from '../services/visitorService';
import { validateQuestion, type FormErrors } from '../utils/validateForms';

export default function FaqsPage() {
  const state = useVisitorContent();
  const [topic, setTopic] = useState('All topics');
  const [values, setValues] = useState({ name: '', email: '', question: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState('');
  const topics = useMemo(
    () =>
      state.data
        ? ['All topics', ...new Set(state.data.faqs.map((item) => item.topic))]
        : ['All topics'],
    [state.data],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateQuestion(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    try {
      await submitVisitorQuestion(values);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to submit your question.');
    }
  }

  return (
    <main>
      <PageIntro
        eyebrow="Visitor information"
        title="Frequently asked questions"
        description="Browse common topics or prepare a question for the Association."
        dark
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-section-y lg:grid-cols-[0.75fr_1.25fr]">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="self-start rounded border border-light-border-default bg-light-surface p-6 dark:border-dark-border-default dark:bg-dark-surface"
        >
          <p className="font-label text-label-sm uppercase text-light-accent-label dark:text-dark-accent-label">
            Ask a question
          </p>
          <h2 className="mt-2 font-title text-title-lg">Send a question</h2>
          <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
            Questions are intended for moderation before publication. Submission is not connected
            yet.
          </p>
          <div className="mt-5 space-y-4">
            <label className="block font-label text-label-md">
              Name
              <input
                required
                minLength={2}
                value={values.name}
                onChange={(event) => setValues({ ...values, name: event.target.value })}
                className="mt-2 block w-full rounded border-light-border-default bg-light-background-primary dark:border-dark-border-default dark:bg-dark-background-secondary"
              />
              {errors.name && (
                <span className="text-body-md text-light-button-primary">{errors.name}</span>
              )}
            </label>
            <label className="block font-label text-label-md">
              Email
              <input
                required
                type="email"
                value={values.email}
                onChange={(event) => setValues({ ...values, email: event.target.value })}
                className="mt-2 block w-full rounded border-light-border-default bg-light-background-primary dark:border-dark-border-default dark:bg-dark-background-secondary"
              />
              {errors.email && (
                <span className="text-body-md text-light-button-primary">{errors.email}</span>
              )}
            </label>
            <label className="block font-label text-label-md">
              Your question
              <textarea
                required
                minLength={10}
                rows={4}
                value={values.question}
                onChange={(event) => setValues({ ...values, question: event.target.value })}
                className="mt-2 block w-full rounded border-light-border-default bg-light-background-primary dark:border-dark-border-default dark:bg-dark-background-secondary"
              />
              {errors.question && (
                <span className="text-body-md text-light-button-primary">{errors.question}</span>
              )}
            </label>
            <button
              type="submit"
              className="rounded bg-gradient-to-r from-red to-rust px-4 py-3 font-label text-label-md text-white hover:from-rust hover:to-red dark:from-dark-button-primary dark:to-rust dark:hover:from-rust dark:hover:to-dark-button-primary"
            >
              Send for review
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
        <div>
          <div role="group" aria-label="Filter FAQs by topic" className="mb-6 flex flex-wrap gap-2">
            {topics.map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={topic === item}
                onClick={() => setTopic(item)}
                className={`rounded-full border px-4 py-2 font-label text-label-md ${topic === item ? 'border-navy bg-navy text-white dark:border-amber dark:bg-amber dark:text-navy' : 'border-light-border-default bg-light-surface dark:border-dark-border-default dark:bg-dark-surface'}`}
              >
                {item}
              </button>
            ))}
          </div>
          <VisitorContentState state={state}>
            {(content) => {
              const entries = content.faqs.filter(
                (item) => topic === 'All topics' || item.topic === topic,
              );
              return (
                <div className="space-y-3">
                  {entries.map((item) => (
                    <details
                      key={item.question}
                      className="rounded border border-light-border-default bg-light-surface p-5 dark:border-dark-border-default dark:bg-dark-surface"
                    >
                      <summary className="cursor-pointer font-title text-title-md">
                        {item.question}
                      </summary>
                      <p className="mt-4 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                        {item.answer}
                      </p>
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
