import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getAchievementBySlug } from '../services/achievementsService';

export default function AchievementDetailsPage() {
  const { slug = '' } = useParams();
  const state = useAsyncData(useCallback(() => getAchievementBySlug(slug), [slug]));
  return (
    <main>
      <PageIntro
        eyebrow="Achievement record"
        title="Record details"
        description="Only verified event information is shown."
        dark
      />
      <section className="mx-auto max-w-5xl px-6 py-section-y">
        <VisitorContentState state={state}>
          {(record) => {
            if (!record)
              return (
                <EmptyState
                  title="Record not found"
                  message="This achievement may have been removed or is not available."
                />
              );
            return (
              <article>
                <img
                  src={record.image}
                  width={record.imageWidth}
                  height={record.imageHeight}
                  alt=""
                  className="max-h-[520px] w-full rounded object-cover"
                />
                <p className="mt-6 font-label text-label-sm uppercase text-light-accent-label dark:text-dark-accent-label">
                  {record.year}
                </p>
                <h2 className="mt-2 font-headline text-headline-lg uppercase">{record.title}</h2>
                <p className="mt-4 text-body-lg text-light-text-secondary dark:text-dark-text-secondary">
                  {record.description}
                </p>
                <dl className="mt-6 grid gap-4 rounded border border-light-border-default bg-light-surface p-5 dark:border-dark-border-default dark:bg-dark-surface sm:grid-cols-2">
                  <Info label="Competition level" value="Pending verification" />
                  <Info label="Age division" value="Pending verification" />
                  <Info label="Discipline" value={record.discipline} />
                  <Info label="Medal result" value={record.medal ?? 'Not confirmed'} />
                </dl>
                <p className="mt-5 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                  Athlete names and individual results are not published because verified records
                  are unavailable.
                </p>
                <Link
                  to="/achievements"
                  className="mt-6 inline-block font-label text-label-md underline"
                >
                  ← All achievements
                </Link>
              </article>
            );
          }}
        </VisitorContentState>
      </section>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-label text-label-md">{label}</dt>
      <dd className="mt-1 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
        {value}
      </dd>
    </div>
  );
}
