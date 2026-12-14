import { Link } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useVisitorContent } from '../hooks/useVisitorContent';
import { HomeHighlights } from '../sections/home/HomeHighlights';

const imageBase = '/assets/images';

export default function HomePage() {
  const state = useVisitorContent();
  return (
    <main>
      <section
        aria-label="Latest updates"
        className="overflow-hidden bg-gradient-to-r from-red to-rust px-6 py-3 text-white"
      >
        <div className="animate-ticker font-label text-label-md">
          {[
            'Pumas Cuttack is listed in Kalyani Nagar, Kataka, Odisha 753010.',
            'Verified contact details are available on the Contact page.',
            'No current announcement has been confirmed for publication.',
          ].map((notice) => (
            <span key={notice} className="pr-12">
              {notice}
            </span>
          ))}
          {[
            'Pumas Cuttack is listed in Kalyani Nagar, Kataka, Odisha 753010.',
            'Verified contact details are available on the Contact page.',
            'No current announcement has been confirmed for publication.',
          ].map((notice) => (
            <span key={`copy-${notice}`} aria-hidden="true" className="pr-12">
              {notice}
            </span>
          ))}
        </div>
      </section>
      <section className="relative min-h-[540px] overflow-hidden bg-navy">
        <img
          src={`${imageBase}/wushu/cdwa-hero-barabati-backdrop.webp`}
          width={1600}
          height={893}
          fetchPriority="high"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy/75 via-ink/60 to-navy/85" />
        <div className="relative mx-auto flex min-h-[540px] max-w-6xl flex-col items-center justify-center gap-4 px-6 py-24 text-center md:py-32">
          <p className="rounded border border-darkline bg-navy/60 px-3 py-1 font-label text-label-md uppercase text-amber">
            Cuttack District Wushu Association · Odisha
          </p>
          <h1 className="max-w-3xl font-headline text-display-xl-mobile uppercase leading-tight text-white md:text-display-xl">
            Discipline in motion
          </h1>
          <p className="max-w-lg text-body-lg text-pale">
            From a first training session to the competition floor. Discover Wushu in Cuttack.
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/dojos"
              className="rounded border border-darkline bg-navy/90 px-5 py-2.5 font-label text-label-lg text-white hover:bg-raised"
            >
              Explore dojos ›
            </Link>
            <Link
              to="/#about-wushu"
              className="rounded bg-white px-5 py-2.5 font-label text-label-lg text-navy hover:bg-pale"
            >
              Explore wushu ›
            </Link>
            <Link
              to="/events"
              className="rounded bg-gradient-to-r from-red to-rust px-5 py-2.5 font-label text-label-lg text-white hover:from-rust hover:to-red dark:from-dark-button-primary dark:to-rust dark:hover:from-rust dark:hover:to-dark-button-primary"
            >
              Explore events ›
            </Link>
          </div>
          <p className="max-w-lg text-label-sm text-pale">
            Illustrative Stitch design artwork — not a historical CDWA photograph.
          </p>
        </div>
      </section>

      <section
        id="about-association"
        className="border-b border-light-border-default bg-gradient-to-b from-light-background-primary via-light-background-primary to-light-background-secondary/45 py-section-y dark:border-dark-border-default dark:from-night dark:via-dark-background-primary dark:to-dark-background-secondary"
      >
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 md:grid-cols-2">
          <figure className="flex flex-col gap-2 rounded border border-light-border-default bg-gradient-to-br from-light-surface to-light-background-primary p-3 shadow-sm dark:border-dark-border-default dark:from-dark-surface dark:to-dark-background-secondary">
            <img
              src={`${imageBase}/association/wao-archival-team-2024.webp`}
              width={1016}
              height={532}
              alt="Archival Wushu Association of Orissa team photograph"
              loading="lazy"
              className="h-72 w-full rounded-sm object-cover"
            />
            <figcaption className="px-1 font-label text-label-sm uppercase text-light-text-secondary dark:text-dark-text-secondary">
              From the archive · Wushu Association of Orissa, 2024
            </figcaption>
          </figure>
          <div>
            <h2 className="font-headline text-display-lg-mobile uppercase leading-none text-light-text-primary dark:text-dark-text-primary md:text-display-lg">
              Who are we?
            </h2>
            <p className="mt-4 text-body-lg text-light-text-secondary dark:text-dark-text-secondary">
              The Cuttack District Wushu Association is dedicated to promoting and supporting the
              development of Wushu in Cuttack, Odisha.
            </p>
            <p className="mt-3 text-body-lg text-light-text-secondary dark:text-dark-text-secondary">
              In 1994, Cuttack hosted the first-ever Sub-Junior and Junior National Wushu
              Championships, organised by the Wushu Association of Orissa.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <article className="rounded border border-light-border-default bg-light-surface p-4 dark:border-dark-border-default dark:bg-dark-surface">
                <h3 className="font-title text-title-md">Our mission</h3>
                <p className="mt-1 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                  Support the development and visibility of Wushu in Cuttack.
                </p>
              </article>
              <article className="rounded border border-light-border-default bg-light-surface p-4 dark:border-dark-border-default dark:bg-dark-surface">
                <h3 className="font-title text-title-md">Our vision</h3>
                <p className="mt-1 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                  A welcoming and accessible public platform for the local Wushu community.
                </p>
              </article>
            </div>
            <Link
              to="/about"
              className="mt-5 inline-block font-label text-label-lg text-light-accent-label underline dark:text-dark-accent-label"
            >
              Read more →
            </Link>
          </div>
        </div>
      </section>

      <section
        id="about-wushu"
        className="bg-gradient-to-br from-navy via-raised to-night px-6 py-section-y text-white dark:from-dark-background-secondary dark:via-navy dark:to-night"
      >
        <div className="mx-auto max-w-6xl">
          <p className="font-label text-label-sm uppercase tracking-widest text-amber">The sport</p>
          <h2 className="mt-3 font-headline text-display-lg-mobile uppercase md:text-display-lg">
            What is Wushu?
          </h2>
          <p className="mt-3 max-w-2xl text-body-lg text-pale">
            Wushu is expressed through Taolu routines and Sanda combat. Learn about each discipline
            and how they differ.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <DisciplineCard
              title="Taolu"
              image={`${imageBase}/wushu/taolu-aerial-flying-kick.webp`}
              imageWidth={1200}
              imageHeight={656}
              imageAlt="Illustrative Wushu aerial technique design visual"
              text="A performance of choreographed martial arts routines. Illustrative Stitch artwork, not a historical CDWA photograph."
            />
            <DisciplineCard
              title="Sanda"
              image={`${imageBase}/dojos/sanda-heavy-bag-conditioning.webp`}
              imageWidth={206}
              imageHeight={206}
              imageAlt="Sanda athletes training with a heavy bag"
              text="A full-contact combat sport with striking and wrestling techniques."
            />
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/about#about-wushu"
              className="inline-block rounded bg-white px-5 py-2.5 font-label text-label-lg text-navy hover:bg-pale"
            >
              Explore more →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-section-y">
        <PageIntro
          eyebrow="Find a place to train"
          title="Explore dojos"
          description="Browse the currently listed public training centre. Contact details and timings are shown only when verified."
          level={2}
        />
        <VisitorContentState state={state}>
          {(content) =>
            content.dojos.length ? (
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {content.dojos.map((dojo) => (
                  <Link
                    to={`/dojos/${dojo.slug}`}
                    key={dojo.slug}
                    className="group overflow-hidden rounded border border-light-border-default bg-light-surface dark:border-dark-border-default dark:bg-dark-surface"
                  >
                    <img
                      src={dojo.image}
                      width={dojo.imageWidth}
                      height={dojo.imageHeight}
                      alt={`${dojo.name} training floor`}
                      loading="lazy"
                      className="h-56 w-full object-cover transition-transform group-hover:scale-[1.02]"
                    />
                    <div className="p-5">
                      <h3 className="font-title text-title-lg">{dojo.name}</h3>
                      <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                        {dojo.address}
                      </p>
                      <span className="mt-4 inline-block font-label text-label-md text-light-accent-label dark:text-dark-accent-label">
                        View details →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <EmptyState
                title="No listed training centres"
                message="Verified dojo information will appear here."
              />
            )
          }
        </VisitorContentState>
      </section>

      <section className="bg-navy px-6 py-section-y text-white dark:bg-dark-background-secondary">
        <div className="mx-auto max-w-6xl">
          <p className="font-label text-label-sm uppercase tracking-widest text-amber">
            Stories and records
          </p>
          <h2 className="mt-3 font-headline text-display-lg-mobile uppercase md:text-display-lg">
            Explore CDWA
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ExploreCard
              title="Achievements"
              href="/achievements"
              image={`${imageBase}/achievements/25th-sub-junior-national-2025-26.webp`}
              imageWidth={1200}
              imageHeight={1599}
            />
            <ExploreCard
              title="Newsroom"
              href="/news"
              image={`${imageBase}/events/32nd-odisha-state-championship-2026.webp`}
              imageWidth={415}
              imageHeight={250}
            />
            <ExploreCard
              title="Events calendar"
              href="/events"
              image={`${imageBase}/events/judges-seminar-placeholder.svg`}
              imageWidth={800}
              imageHeight={450}
            />
            <ExploreCard
              title="Photo gallery"
              href="/gallery"
              image={`${imageBase}/gallery/30th-odisha-state-championship-2024.webp`}
              imageWidth={1200}
              imageHeight={900}
            />
          </div>
        </div>
      </section>

      <VisitorContentState state={state}>
        {(content) => <HomeHighlights content={content} />}
      </VisitorContentState>

      <section className="bg-gradient-to-br from-navy via-raised to-night px-6 py-section-y text-white dark:from-dark-background-secondary dark:via-navy dark:to-night">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <div>
            <p className="font-label text-label-sm uppercase tracking-widest text-amber">
              Questions?
            </p>
            <h2 className="mt-2 font-headline text-display-lg-mobile uppercase md:text-display-lg">
              Find an answer
            </h2>
            <p className="mt-3 text-body-md text-pale">
              Read information about Wushu, training centres, and published events.
            </p>
            <Link
              to="/faqs"
              className="mt-4 inline-block font-label text-label-md text-amber underline"
            >
              View all FAQs →
            </Link>
          </div>
          <div className="rounded border border-darkline bg-raised/70 p-6 dark:border-dark-border-default dark:bg-dark-surface">
            <h3 className="font-title text-title-lg">Association information</h3>
            <p className="mt-2 text-body-md text-pale dark:text-dark-text-secondary">
              Verified contact channels are available on the Contact page.
            </p>
            <Link
              to="/contact"
              className="mt-4 inline-block font-label text-label-md text-amber underline"
            >
              Contact us →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function DisciplineCard({
  title,
  image,
  imageWidth,
  imageHeight,
  imageAlt,
  text,
}: {
  title: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt: string;
  text: string;
}) {
  return (
    <article className="overflow-hidden rounded border border-darkline bg-light-surface text-light-text-primary dark:border-dark-navy-border dark:bg-dark-surface dark:text-dark-text-primary">
      <img
        src={image}
        width={imageWidth}
        height={imageHeight}
        alt={imageAlt}
        loading="lazy"
        className="h-56 w-full object-cover"
      />
      <div className="p-5">
        <h3 className="font-title text-title-lg">{title}</h3>
        <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
          {text}
        </p>
        <Link
          to="/about#about-wushu"
          className="mt-4 inline-block font-label text-label-lg underline"
        >
          Learn more →
        </Link>
      </div>
    </article>
  );
}

function ExploreCard({
  title,
  href,
  image,
  imageWidth,
  imageHeight,
}: {
  title: string;
  href: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
}) {
  return (
    <Link to={href} className="group relative block h-48 overflow-hidden rounded">
      <img
        src={image}
        width={imageWidth}
        height={imageHeight}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover transition-transform group-hover:scale-105"
      />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-12 font-headline text-headline-md uppercase text-white">
        {title}
      </span>
    </Link>
  );
}
