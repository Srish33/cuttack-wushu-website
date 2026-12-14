import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ModalDialog } from '../../../shared/components/ModalDialog';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getAboutContent } from '../services/siteContentService';

export default function AboutPage() {
  const state = useAsyncData(getAboutContent);
  const [selectedMember, setSelectedMember] = useState<string | null>(null);
  const [showAffiliationDetails, setShowAffiliationDetails] = useState(false);
  if (!state.data)
    return (
      <main>
        <VisitorContentState state={state}>{() => null}</VisitorContentState>
      </main>
    );
  const about = state.data;
  return (
    <main>
      <PageIntro
        eyebrow={about.intro.eyebrow}
        title={about.intro.title}
        description={about.intro.description}
        dark
      />
      <section
        id="about-association"
        className="border-b border-darkline bg-gradient-to-br from-navy via-raised to-night py-section-y text-white dark:border-dark-navy-border dark:from-dark-background-secondary dark:via-navy dark:to-night"
      >
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="font-label text-label-sm uppercase tracking-widest text-amber">
                {about.association.eyebrow}
              </p>
              <h2 className="mt-3 font-headline text-display-lg-mobile uppercase text-white md:text-display-lg">
                {about.association.heading}
              </h2>
              <p className="mt-4 text-body-lg text-pale">{about.association.paragraphs[0]}</p>
              <p className="mt-4 text-body-lg text-pale">{about.association.paragraphs[1]}</p>
            </div>
            <figure className="rounded border border-darkline bg-gradient-to-br from-light-surface to-light-background-primary p-3 dark:border-dark-navy-border dark:from-dark-surface dark:to-dark-background-secondary">
              <img
                src={about.association.image}
                width={about.association.imageWidth}
                height={about.association.imageHeight}
                alt={about.association.imageAlt}
                loading="lazy"
                className="h-80 w-full rounded-sm object-cover"
              />
              <figcaption className="mt-2 px-1 font-label text-label-sm uppercase text-light-text-secondary dark:text-dark-text-secondary">
                {about.association.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="bg-light-background-secondary px-6 py-section-y dark:bg-dark-background-secondary">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
          {about.values.map((value) => (
            <InfoCard key={value.title} title={value.title} text={value.text} />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-section-y">
        <p className="font-label text-label-sm uppercase tracking-widest text-light-accent-label dark:text-dark-accent-label">
          {about.members.eyebrow}
        </p>
        <h2 className="mt-2 font-headline text-display-lg-mobile uppercase md:text-display-lg">
          {about.members.heading}
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {about.members.groups.map((group) => (
            <article
              key={group}
              className="rounded border border-light-border-default bg-light-surface p-5 dark:border-dark-border-default dark:bg-dark-surface"
            >
              <h3 className="font-title text-title-lg">{group}</h3>
              <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                {about.members.placeholderText}
              </p>
              <button
                type="button"
                onClick={() => setSelectedMember(group)}
                className="mt-4 font-label text-label-md underline"
              >
                {about.members.detailsLabel}
              </button>
            </article>
          ))}
        </div>
      </section>
      <section
        id="about-wushu"
        className="bg-gradient-to-br from-navy via-raised to-night px-6 py-section-y text-white dark:from-dark-background-secondary dark:via-navy dark:to-night"
      >
        <div className="mx-auto max-w-6xl">
          <p className="font-label text-label-sm uppercase tracking-widest text-amber">
            {about.wushu.eyebrow}
          </p>
          <h2 className="mt-2 font-headline text-display-lg-mobile uppercase text-white md:text-display-lg">
            {about.wushu.heading}
          </h2>
          <p className="mt-4 max-w-3xl text-body-lg text-pale">{about.wushu.description}</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {about.wushu.disciplines.map((discipline) => (
              <InfoCard key={discipline.title} {...discipline} />
            ))}
          </div>
          <div className="mt-10 border-t border-darkline pt-8">
            <h3 className="font-headline text-headline-lg uppercase text-white">
              {about.wushu.traditionTitle}
            </h3>
            <p className="mt-3 max-w-3xl text-body-lg text-pale">{about.wushu.traditionText}</p>
          </div>
        </div>
      </section>
      <section className="bg-navy px-6 py-12 text-center text-white dark:bg-night">
        <h2 className="font-headline text-headline-lg uppercase">
          {about.trainingCentreCta.heading}
        </h2>
        <Link
          to={about.trainingCentreCta.buttonHref}
          className="mt-5 inline-block rounded bg-gradient-to-r from-red to-rust px-5 py-3 font-label text-label-md text-white hover:from-rust hover:to-red dark:from-dark-button-primary dark:to-rust dark:hover:from-rust dark:hover:to-dark-button-primary"
        >
          {about.trainingCentreCta.buttonLabel}
        </Link>
      </section>
      <section className="bg-light-background-secondary px-6 py-section-y dark:bg-dark-background-secondary">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="font-label text-label-sm uppercase tracking-widest text-light-accent-label dark:text-dark-accent-label">
              {about.affiliations.eyebrow}
            </p>
            <h2 className="mt-2 font-headline text-headline-lg uppercase">
              {about.affiliations.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-body-md text-light-text-secondary dark:text-dark-text-secondary">
              {about.affiliations.text}
            </p>
            <button
              type="button"
              onClick={() => setShowAffiliationDetails(true)}
              className="mt-4 font-label text-label-md underline"
            >
              {about.affiliations.detailsLabel}
            </button>
          </div>
          <img
            src={about.affiliations.image}
            width={about.affiliations.imageWidth}
            height={about.affiliations.imageHeight}
            alt={about.affiliations.imageAlt}
            loading="lazy"
            className="h-24 w-48 object-contain"
          />
        </div>
      </section>
      {selectedMember && (
        <ModalDialog title={selectedMember} onClose={() => setSelectedMember(null)}>
          <p className="text-body-md text-light-text-secondary dark:text-dark-text-secondary">
            {about.members.modalText}
          </p>
        </ModalDialog>
      )}
      {showAffiliationDetails && (
        <ModalDialog
          title={about.affiliations.modalTitle}
          onClose={() => setShowAffiliationDetails(false)}
        >
          <p className="text-body-md text-light-text-secondary dark:text-dark-text-secondary">
            {about.affiliations.modalText}
          </p>
        </ModalDialog>
      )}
    </main>
  );
}

function InfoCard({
  title,
  text,
  image,
  imageWidth,
  imageHeight,
  imageAlt = '',
}: {
  title: string;
  text: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
}) {
  return (
    <article className="overflow-hidden rounded border border-light-border-default bg-light-surface p-6 dark:border-dark-border-default dark:bg-dark-surface">
      {image && (
        <img
          src={image}
          width={imageWidth}
          height={imageHeight}
          alt={imageAlt}
          loading="lazy"
          className="mb-5 h-48 w-full object-cover"
        />
      )}
      <h3 className="font-title text-title-lg">{title}</h3>
      <p className="mt-3 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
        {text}
      </p>
    </article>
  );
}
