import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ModalDialog } from '../../../shared/components/ModalDialog';
import { PageIntro } from '../../../shared/components/PageIntro';

export default function AboutPage() {
  const [selectedMember, setSelectedMember] = useState<string | null>(null);
  const [showAffiliationDetails, setShowAffiliationDetails] = useState(false);
  return (
    <main>
      <PageIntro
        eyebrow="Our story"
        title="About the association"
        description="Learn about the Cuttack District Wushu Association and the sport it supports."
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
                About us
              </p>
              <h2 className="mt-3 font-headline text-display-lg-mobile uppercase text-white md:text-display-lg">
                Who are we
              </h2>
              <p className="mt-4 text-body-lg text-pale">
                The Cuttack District Wushu Association is dedicated to promoting and supporting the
                development of Wushu in Cuttack, Odisha.
              </p>
              <p className="mt-4 text-body-lg text-pale">
                In 1994, Cuttack hosted India’s inaugural Sub-Junior and Junior National Wushu
                Championships.
              </p>
            </div>
            <figure className="rounded border border-darkline bg-gradient-to-br from-light-surface to-light-background-primary p-3 dark:border-dark-navy-border dark:from-dark-surface dark:to-dark-background-secondary">
              <img
                src="/assets/images/association/wao-archival-team-2024.webp"
                width={1016}
                height={532}
                alt="Archival Wushu Association of Orissa team photograph"
                loading="lazy"
                className="h-80 w-full rounded-sm object-cover"
              />
              <figcaption className="mt-2 px-1 font-label text-label-sm uppercase text-light-text-secondary dark:text-dark-text-secondary">
                From the association archive · 2024
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="bg-light-background-secondary px-6 py-section-y dark:bg-dark-background-secondary">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
          <InfoCard
            title="Our mission"
            text="Support the development and visibility of Wushu in Cuttack."
          />
          <InfoCard
            title="Our vision"
            text="A welcoming and accessible public platform for the local Wushu community."
          />
          <InfoCard
            title="Our objectives"
            text="Share verified association information, sport education, events, and achievements."
          />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-section-y">
        <p className="font-label text-label-sm uppercase tracking-widest text-light-accent-label dark:text-dark-accent-label">
          Association leadership
        </p>
        <h2 className="mt-2 font-headline text-display-lg-mobile uppercase md:text-display-lg">
          Association members
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            'Leadership tier · placeholder',
            'Committee tier · placeholder',
            'Member tier · placeholder',
          ].map((group) => (
            <article
              key={group}
              className="rounded border border-light-border-default bg-light-surface p-5 dark:border-dark-border-default dark:bg-dark-surface"
            >
              <h3 className="font-title text-title-lg">{group}</h3>
              <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                Illustrative structure only; official roles, names, and portraits are pending
                verification.
              </p>
              <button
                type="button"
                onClick={() => setSelectedMember(group)}
                className="mt-4 font-label text-label-md underline"
              >
                View details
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
          <p className="font-label text-label-sm uppercase tracking-widest text-amber">The sport</p>
          <h2 className="mt-2 font-headline text-display-lg-mobile uppercase text-white md:text-display-lg">
            About Wushu
          </h2>
          <p className="mt-4 max-w-3xl text-body-lg text-pale">
            Wushu includes Taolu, the performance of choreographed routines, and Sanda, a
            full-contact combat sport.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Taolu"
              image="/assets/images/wushu/taolu-aerial-flying-kick.webp"
              imageWidth={1200}
              imageHeight={656}
              imageAlt="Illustrative Wushu aerial technique design visual"
              text="Taolu routines combine martial techniques, movement, and athletic performance. This Stitch design visual is illustrative, not a historical CDWA photograph."
            />
            <InfoCard
              title="Sanda"
              image="/assets/images/dojos/sanda-heavy-bag-conditioning.webp"
              imageWidth={206}
              imageHeight={206}
              imageAlt="Sanda athletes training with a heavy bag"
              text="Sanda is a full-contact discipline. Training and event details should be confirmed with the association."
            />
          </div>
          <div className="mt-10 border-t border-darkline pt-8">
            <h3 className="font-headline text-headline-lg uppercase text-white">
              From tradition to competitive sport
            </h3>
            <p className="mt-3 max-w-3xl text-body-lg text-pale">
              Learn about Taolu and Sanda and explore the published information available from the
              association.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-navy px-6 py-12 text-center text-white dark:bg-night">
        <h2 className="font-headline text-headline-lg uppercase">Find a listed training centre</h2>
        <Link
          to="/dojos"
          className="mt-5 inline-block rounded bg-gradient-to-r from-red to-rust px-5 py-3 font-label text-label-md text-white hover:from-rust hover:to-red dark:from-dark-button-primary dark:to-rust dark:hover:from-rust dark:hover:to-dark-button-primary"
        >
          Explore dojos
        </Link>
      </section>
      <section className="bg-light-background-secondary px-6 py-section-y dark:bg-dark-background-secondary">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="font-label text-label-sm uppercase tracking-widest text-light-accent-label dark:text-dark-accent-label">
              Affiliations & recognition
            </p>
            <h2 className="mt-2 font-headline text-headline-lg uppercase">
              Verified details pending
            </h2>
            <p className="mt-3 max-w-2xl text-body-md text-light-text-secondary dark:text-dark-text-secondary">
              Official affiliation names and certificates will be added when supporting records are
              confirmed.
            </p>
            <button
              type="button"
              onClick={() => setShowAffiliationDetails(true)}
              className="mt-4 font-label text-label-md underline"
            >
              View affiliation details
            </button>
          </div>
          <img
            src="/assets/images/sponsors/partners-strip-placeholder.svg"
            width={1200}
            height={180}
            alt="Affiliation and certificate artwork placeholder"
            loading="lazy"
            className="h-24 w-48 object-contain"
          />
        </div>
      </section>
      {selectedMember && (
        <ModalDialog title={selectedMember} onClose={() => setSelectedMember(null)}>
          <p className="text-body-md text-light-text-secondary dark:text-dark-text-secondary">
            Member names, roles, and portraits are pending verification and are not displayed.
          </p>
        </ModalDialog>
      )}
      {showAffiliationDetails && (
        <ModalDialog
          title="Affiliations & recognition"
          onClose={() => setShowAffiliationDetails(false)}
        >
          <p className="text-body-md text-light-text-secondary dark:text-dark-text-secondary">
            Official affiliation names and certificates will be listed once supporting details are
            verified.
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
