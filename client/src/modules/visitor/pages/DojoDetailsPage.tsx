import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getDojoBySlug } from '../services/dojosService';

export default function DojoDetailsPage() {
  const { slug = '' } = useParams();
  const state = useAsyncData(useCallback(() => getDojoBySlug(slug), [slug]));
  return (
    <main>
      <PageIntro
        eyebrow="Training centre"
        title="Dojo details"
        description="Public listing information. Instructor and coach names are not displayed."
        dark
      />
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
                  <p className="font-label text-label-sm uppercase text-light-accent-label dark:text-dark-accent-label">
                    {dojo.location}
                  </p>
                  <h2 className="mt-2 font-headline text-headline-lg uppercase">{dojo.name}</h2>
                  <p className="mt-4 text-body-lg text-light-text-secondary dark:text-dark-text-secondary">
                    {dojo.description}
                  </p>
                  <dl className="mt-6 space-y-4">
                    <div>
                      <dt className="font-label text-label-md">Address</dt>
                      <dd className="mt-1 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                        {dojo.address}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-label text-label-md">Training schedule</dt>
                      <dd className="mt-1 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                        {dojo.scheduleStatus}
                      </dd>
                    </div>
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
                    className="mt-6 h-72 w-full rounded border border-light-border-default dark:border-dark-border-default"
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
