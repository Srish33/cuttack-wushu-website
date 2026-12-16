import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ModalDialog } from '../../../shared/components/ModalDialog';
import { PageHero } from '../../../shared/components/PageHero';
import { SectionNav, type SectionNavItem } from '../../../shared/components/SectionNav';
import { VisitorContentState } from '../components/VisitorContentState';
import { DojoEnquiryModal } from '../components/DojoEnquiryModal';
import { useAsyncData } from '../hooks/useAsyncData';
import { getDojoEnquiryContent, listDojos, submitDojoEnquiry } from '../services/dojosService';
import { getDojosContent } from '../services/siteContentService';
import { filterDojos } from '../utils/filterDojos';
import type { Dojo } from '../types/content';

export default function DojosPage() {
  const state = useAsyncData(listDojos);
  const contentState = useAsyncData(getDojosContent);
  const enquiryState = useAsyncData(getDojoEnquiryContent);
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState<Dojo | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [featuredOpen, setFeaturedOpen] = useState(false);

  const locations = useMemo(
    () => (state.data ? [...new Set(state.data.map((item) => item.location))] : []),
    [state.data],
  );

  const sections: SectionNavItem[] = [{ id: 'dojo-directory', label: 'Dojos' }];
  if (!contentState.data)
    return (
      <main>
        <VisitorContentState state={contentState}>{() => null}</VisitorContentState>
      </main>
    );
  const content = contentState.data;
  if (!enquiryState.data)
    return (
      <main>
        <VisitorContentState state={enquiryState}>{() => null}</VisitorContentState>
      </main>
    );
  const enquiryContent = enquiryState.data;

  return (
    <main>
      <SectionNav sections={sections} />
      <PageHero {...content.hero} />
      <section
        id="dojo-directory"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8 py-section-y"
      >
        <div className="grid items-end gap-4 rounded border border-default bg-surface p-5 md:grid-cols-[1fr_16rem]">
          <label className="block font-semibold font-label text-label-md">
            Search by name, location or address
            <input
              aria-label="Search dojos"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="mt-2 block h-[46px] w-full rounded-md border border-default bg-input px-[14px] text-base text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold"
              placeholder="Search training centres"
            />
          </label>
          <label className="block font-semibold font-label text-label-md">
            Location
            <select
              aria-label="Filter by location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="mt-2 block h-[46px] w-full rounded-md border border-default bg-input px-[14px] text-base text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold"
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
              const visibleResults = showAll ? results : results.slice(0, 3);
              return results.length ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {visibleResults.map((dojo) => (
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
                          {content.viewDetailsLabel} →
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <EmptyState title={content.emptyTitle} message={content.emptyMessage} />
              );
            }}
          </VisitorContentState>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setFeaturedOpen(true)}
            className="inline-flex h-12 items-center justify-center rounded-md border border-navy-button bg-navy-button px-6 font-label text-label-lg font-semibold text-white transition-colors hover:bg-navy-button-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {enquiryContent.featuredCtaLabel}
          </button>
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((value) => !value)}
            className="inline-flex h-12 items-center justify-center rounded-md border border-default bg-surface px-6 font-label text-label-lg font-semibold text-primary transition-colors hover:bg-background-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {showAll ? enquiryContent.showLessLabel : enquiryContent.viewAllLabel}
          </button>
        </div>
        {featuredOpen && (
          <DojoEnquiryModal
            content={enquiryContent}
            onClose={() => setFeaturedOpen(false)}
            onSubmit={(values) => submitDojoEnquiry(values, enquiryContent.fallbackErrorMessage)}
          />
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
            <p className="mt-4 text-body-md text-secondary">{selectedPhoto.address}</p>
            <p className="mt-2 text-body-md text-secondary">{selectedPhoto.scheduleStatus}</p>
          </ModalDialog>
        )}
      </section>
    </main>
  );
}
