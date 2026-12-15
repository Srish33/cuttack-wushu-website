import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BackLink } from '../../../shared/components/BackLink';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getDojoBySlug } from '../services/dojosService';
import { getDetailIntros } from '../services/siteContentService';

export default function DojoDetailsPage() {
  const { slug = '' } = useParams();
  const state = useAsyncData(useCallback(() => getDojoBySlug(slug), [slug]));
  const introsState = useAsyncData(getDetailIntros);
  if (!introsState.data)
    return (
      <main>
        <VisitorContentState state={introsState}>{() => null}</VisitorContentState>
      </main>
    );
  const intro = introsState.data.dojo;
  return (
    <main>
      <div className="mx-auto max-w-6xl px-6 pt-6">
        <BackLink to="/dojos" label="Back to dojos" />
      </div>
      <PageIntro title={intro.title} description={intro.description} dark />
      <section className="mx-auto max-w-6xl px-6 py-section-y">
        <VisitorContentState state={state}>
          {(dojo) => {
            if (!dojo)
              return (
                <EmptyState
                  title="Training centre not found"
                  message="This listing may have been removed or its details are not yet available."
                />
              );
            return (
              <article className="grid gap-8 md:grid-cols-2">
                <img
                  src={dojo.image}
                  width={dojo.imageWidth}
                  height={dojo.imageHeight}
                  alt={`${dojo.name} training floor`}
                  className="h-80 w-full rounded object-cover"
                />
                <div>
                  <p className="font-label text-label-sm uppercase text-accent-label ">
                    {dojo.location}
                  </p>
                  <h2 className="mt-2 font-headline text-headline-lg uppercase">{dojo.name}</h2>
                  <p className="mt-4 text-body-lg text-secondary ">{dojo.description}</p>
                  <dl className="mt-6 space-y-4">
                    <div>
                      <dt className="font-label text-label-md">Address</dt>
                      <dd className="mt-1 text-body-md text-secondary ">{dojo.address}</dd>
                    </div>
                    <div>
                      <dt className="font-label text-label-md">Training schedule</dt>
                      <dd className="mt-1 text-body-md text-secondary ">{dojo.scheduleStatus}</dd>
                    </div>
                    {dojo.disciplineFocus && (
                      <div>
                        <dt className="font-label text-label-md">Discipline focus</dt>
                        <dd className="mt-1 text-body-md text-secondary ">
                          {dojo.disciplineFocus}
                        </dd>
                      </div>
                    )}
                  </dl>
                  <a
                    className="mt-6 inline-block font-label text-label-md underline"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dojo.mapQuery)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open location in Google Maps →
                  </a>
                  <iframe
                    title={`Map for ${dojo.name}`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(dojo.mapQuery)}&output=embed`}
                    loading="lazy"
                    className="mt-6 h-72 w-full rounded border border-default "
                  />
                  <p className="mt-6">
                    <Link to="/contact" className="font-label text-label-md underline">
                      Ask about this listing
                    </Link>
                  </p>
                </div>
              </article>
            );
          }}
        </VisitorContentState>
      </section>
    </main>
  );
}
