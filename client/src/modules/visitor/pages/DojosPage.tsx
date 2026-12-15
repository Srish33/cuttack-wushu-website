import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ModalDialog } from '../../../shared/components/ModalDialog';
import { PageHero } from '../../../shared/components/PageHero';
import { SectionNav, type SectionNavItem } from '../../../shared/components/SectionNav';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { listDojos } from '../services/dojosService';
import { filterDojos } from '../utils/filterDojos';
import type { Dojo } from '../types/content';

export default function DojosPage() {
  const state = useAsyncData(listDojos);
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState<Dojo | null>(null);

  const locations = useMemo(
    () => (state.data ? [...new Set(state.data.map((item) => item.location))] : []),
    [state.data],
  );

  const sections: SectionNavItem[] = [{ id: 'dojo-directory', label: 'Dojos' }];

  return (
    <main>
      <SectionNav sections={sections} />
      <PageHero
        title="Our Dojos"
        description="Search public listings for Wushu training centres in Cuttack. Training details are shown only when confirmed."
        image="/assets/images/dojos/pumas-cuttack-training-floor.webp"
        imageWidth={417}
        imageHeight={238}
      />
      <section id="dojo-directory" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-section-y">
        <div className="grid gap-4 rounded border border-default bg-surface p-5 md:grid-cols-[1fr_auto]">
          <label className="font-label text-label-md">
            Search by name, location or address
            <input
              aria-label="Search dojos"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="mt-2 block w-full rounded border-default bg-input text-primary"
              placeholder="Search training centres"
            />
          </label>
          <label className="font-label text-label-md">
            Location
            <select
              aria-label="Filter by location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="mt-2 block w-full rounded border-default bg-input text-primary"
            >
              <option value="all">All locations</option>
              {locations.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-8">
          <VisitorContentState state={state}>
            {(dojos) => {
              const results = filterDojos(dojos, query, location);
              return results.length ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {results.map((dojo) => (
                    <article
                      key={dojo.slug}
                      className="flex flex-col overflow-hidden rounded border border-default bg-surface"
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
                          className="h-44 w-full object-cover"
                        />
                      </button>
                      <div className="flex flex-1 flex-col p-5">
                        <h2 className="font-title text-title-lg">{dojo.name}</h2>
                        <p className="mt-1 text-body-md text-secondary">
                          {dojo.location} · {dojo.address}
                        </p>
                        {dojo.disciplineFocus && (
                          <p className="mt-1 font-label text-label-sm uppercase text-accent-label">
                            {dojo.disciplineFocus}
                          </p>
                        )}
                        <p className="mt-2 flex-1 text-body-md text-secondary">
                          {dojo.scheduleStatus}
                        </p>
                        <Link
                          to={`/dojos/${dojo.slug}`}
                          className="mt-4 w-fit rounded bg-button-primary px-4 py-2 font-label text-label-lg text-white transition-colors hover:bg-button-hover"
                        >
                          View Details →
                        </Link>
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
        {selectedPhoto && (
          <ModalDialog title={`${selectedPhoto.name} photo`} onClose={() => setSelectedPhoto(null)}>
            <img
              src={selectedPhoto.image}
              width={selectedPhoto.imageWidth}
              height={selectedPhoto.imageHeight}
              alt={`${selectedPhoto.name} training floor`}
              className="max-h-[70vh] w-full rounded object-contain"
            />
            <p className="mt-4 text-body-md text-secondary">{selectedPhoto.address}</p>
            <p className="mt-2 text-body-md text-secondary">{selectedPhoto.scheduleStatus}</p>
          </ModalDialog>
        )}
      </section>
    </main>
  );
}
