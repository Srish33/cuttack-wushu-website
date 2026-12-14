import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ModalDialog } from '../../../shared/components/ModalDialog';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { listDojos } from '../services/dojosService';
import { filterDojos } from '../utils/filterDojos';
import type { Dojo } from '../types/content';

export default function DojosPage() {
  const state = useAsyncData(listDojos);
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('all');
  const [selected, setSelected] = useState<Dojo | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<Dojo | null>(null);

  return (
    <main>
      <PageIntro
        eyebrow="Find a place to train"
        title="Dojos directory"
        description="Search public listings for Wushu training centres in Cuttack. Training details are shown only when confirmed."
        dark
      />
      <section className="mx-auto max-w-6xl px-6 py-section-y">
        <div className="grid gap-4 rounded border border-light-border-default bg-light-surface p-5 dark:border-dark-border-default dark:bg-dark-surface sm:grid-cols-[1fr_auto]">
          <label className="font-label text-label-md">
            Search by name or area
            <input
              aria-label="Search dojos"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="mt-2 block w-full rounded border-light-border-default bg-light-background-primary text-light-text-primary dark:border-dark-border-default dark:bg-dark-background-secondary dark:text-dark-text-primary"
              placeholder="Search training centres"
            />
          </label>
          <label className="font-label text-label-md">
            Location
            <select
              aria-label="Filter by location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="mt-2 block w-full rounded border-light-border-default bg-light-background-primary text-light-text-primary dark:border-dark-border-default dark:bg-dark-background-secondary dark:text-dark-text-primary"
            >
              <option value="all">All locations</option>
              <option value="Cuttack">Cuttack</option>
            </select>
          </label>
        </div>
        <div className="mt-8">
          <VisitorContentState state={state}>
            {(dojos) => {
              const results = filterDojos(dojos, query, location);
              return results.length ? (
                <div className="grid gap-6 md:grid-cols-2">
                  {results.map((dojo) => (
                    <article
                      key={dojo.slug}
                      className="overflow-hidden rounded border border-light-border-default bg-light-surface dark:border-dark-border-default dark:bg-dark-surface"
                    >
                      <button
                        type="button"
                        aria-label={`View photo of ${dojo.name}`}
                        onClick={() => setSelectedPhoto(dojo)}
                        className="block w-full"
                      >
                        <img
                          src={dojo.image}
                          width={dojo.imageWidth}
                          height={dojo.imageHeight}
                          alt={`${dojo.name} training floor`}
                          loading="lazy"
                          className="h-56 w-full object-cover"
                        />
                      </button>
                      <iframe
                        title={`Map for ${dojo.name}`}
                        src={`https://maps.google.com/maps?q=${encodeURIComponent(dojo.mapQuery)}&output=embed`}
                        loading="lazy"
                        className="h-48 w-full border-y border-light-border-default dark:border-dark-border-default"
                      />
                      <div className="p-6">
                        <p className="font-label text-label-sm uppercase text-light-accent-label dark:text-dark-accent-label">
                          {dojo.location}
                        </p>
                        <h2 className="mt-2 font-title text-title-lg">{dojo.name}</h2>
                        <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                          {dojo.address}
                        </p>
                        <p className="mt-3 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                          {dojo.scheduleStatus}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-4">
                          <Link
                            to={`/dojos/${dojo.slug}`}
                            className="font-label text-label-md underline"
                          >
                            Full details
                          </Link>
                          <button
                            type="button"
                            onClick={() => setSelected(dojo)}
                            className="font-label text-label-md underline"
                          >
                            Quick view
                          </button>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dojo.mapQuery)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="font-label text-label-md underline"
                          >
                            Open map
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No matching dojos"
                  message="Try a different search or location."
                />
              );
            }}
          </VisitorContentState>
        </div>
        {selected && (
          <ModalDialog title={selected.name} onClose={() => setSelected(null)}>
            <img
              src={selected.image}
              width={selected.imageWidth}
              height={selected.imageHeight}
              alt={`${selected.name} training floor`}
              className="h-56 w-full rounded object-cover"
            />
            <p className="mt-4 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
              {selected.address}
            </p>
            <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
              {selected.scheduleStatus}
            </p>
            <p className="mt-4">
              <Link to={`/dojos/${selected.slug}`} className="font-label text-label-md underline">
                Open dojo details →
              </Link>
            </p>
          </ModalDialog>
        )}
        {selectedPhoto && (
          <ModalDialog title={`${selectedPhoto.name} photo`} onClose={() => setSelectedPhoto(null)}>
            <img
              src={selectedPhoto.image}
              width={selectedPhoto.imageWidth}
              height={selectedPhoto.imageHeight}
              alt={`${selectedPhoto.name} training floor`}
              className="max-h-[70vh] w-full rounded object-contain"
            />
          </ModalDialog>
        )}
      </section>
    </main>
  );
}
