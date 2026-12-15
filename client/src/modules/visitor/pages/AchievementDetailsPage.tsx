import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { BackLink } from '../../../shared/components/BackLink';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getAchievementBySlug } from '../services/achievementsService';
import { getDetailIntros } from '../services/siteContentService';

export default function AchievementDetailsPage() {
  const { slug = '' } = useParams();
  const state = useAsyncData(useCallback(() => getAchievementBySlug(slug), [slug]));
  const introsState = useAsyncData(getDetailIntros);
  if (!introsState.data)
    return (
      <main>
        <VisitorContentState state={introsState}>{() => null}</VisitorContentState>
      </main>
    );
  const intro = introsState.data.achievement;
  return (
    <main>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-6">
        <BackLink to="/achievements" label="All achievements" />
      </div>
      <PageIntro title={intro.title} description={intro.description} dark />
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-section-y">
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
                <p className="mt-6 font-label text-label-sm uppercase text-accent-label ">
                  {record.year}
                </p>
                <h2 className="mt-2 font-headline text-headline-lg uppercase">{record.title}</h2>
                <p className="mt-4 text-body-lg text-secondary ">{record.description}</p>
                <dl className="mt-6 grid gap-4 rounded border border-default bg-surface p-5 sm:grid-cols-2">
                  <Info label="Competition level" value="Pending verification" />
                  <Info label="Age division" value="Pending verification" />
                  <Info label="Discipline" value={record.discipline} />
                  <Info label="Medal result" value={record.medal ?? 'Not confirmed'} />
                </dl>
                <p className="mt-5 text-body-md text-secondary ">
                  Athlete names and individual results are not published because verified records
                  are unavailable.
                </p>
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
      <dd className="mt-1 text-body-md text-secondary ">{value}</dd>
    </div>
  );
}
