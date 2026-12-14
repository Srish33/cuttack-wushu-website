import { Link } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { listDojos } from '../services/dojosService';
import { getHomeContent } from '../services/siteContentService';
import { HomeHighlights } from '../sections/home/HomeHighlights';

export default function HomePage() {
  const state = useAsyncData(getHomeContent);
  const dojosState = useAsyncData(listDojos);
  if (!state.data)
    return (
      <main>
        <VisitorContentState state={state}>{() => null}</VisitorContentState>
      </main>
    );
  const home = state.data;
  return (
    <main>
      <section
        aria-label="Latest updates"
        className="overflow-hidden bg-gradient-to-r from-red to-rust px-6 py-3 text-white"
      >
        <div className="animate-ticker font-label text-label-md">
          {home.liveUpdateNotices.map((notice) => (
            <span key={notice} className="pr-12">
              {notice}
            </span>
          ))}
          {home.liveUpdateNotices.map((notice) => (
            <span key={`copy-${notice}`} aria-hidden="true" className="pr-12">
              {notice}
            </span>
          ))}
        </div>
      </section>
      <section className="relative min-h-[540px] overflow-hidden bg-navy">
        <img
          src={home.hero.image}
          width={home.hero.imageWidth}
          height={home.hero.imageHeight}
          fetchPriority="high"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy/75 via-ink/60 to-navy/85" />
        <div className="relative mx-auto flex min-h-[540px] max-w-6xl flex-col items-center justify-center gap-4 px-6 py-24 text-center md:py-32">
          <p className="rounded border border-darkline bg-navy/60 px-3 py-1 font-label text-label-md uppercase text-amber">
            {home.hero.eyebrow}
          </p>
          <h1 className="max-w-3xl font-headline text-display-xl-mobile uppercase leading-tight text-white md:text-display-xl">
            {home.hero.title}
          </h1>
          <p className="max-w-lg text-body-lg text-pale">{home.hero.description}</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            {home.hero.buttons.map((button) => (
              <Link
                key={button.href}
                to={button.href}
                className={
                  button.variant === 'primary'
                    ? 'rounded bg-gradient-to-r from-red to-rust px-5 py-2.5 font-label text-label-lg text-white hover:from-rust hover:to-red dark:from-dark-button-primary dark:to-rust dark:hover:from-rust dark:hover:to-dark-button-primary'
                    : button.variant === 'light'
                      ? 'rounded bg-white px-5 py-2.5 font-label text-label-lg text-navy hover:bg-pale'
                      : 'rounded border border-darkline bg-navy/90 px-5 py-2.5 font-label text-label-lg text-white hover:bg-raised'
                }
              >
                {button.label} ›
              </Link>
            ))}
          </div>
          <p className="max-w-lg text-label-sm text-pale">{home.hero.illustrativeNote}</p>
        </div>
      </section>

      <section
        id="about-association"
        className="border-b border-light-border-default bg-gradient-to-b from-light-background-primary via-light-background-primary to-light-background-secondary/45 py-section-y dark:border-dark-border-default dark:from-night dark:via-dark-background-primary dark:to-dark-background-secondary"
      >
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 md:grid-cols-2">
          <figure className="flex flex-col gap-2 rounded border border-light-border-default bg-gradient-to-br from-light-surface to-light-background-primary p-3 shadow-sm dark:border-dark-border-default dark:from-dark-surface dark:to-dark-background-secondary">
            <img
              src={home.about.image}
              width={home.about.imageWidth}
              height={home.about.imageHeight}
              alt={home.about.imageAlt}
              loading="lazy"
              className="h-72 w-full rounded-sm object-cover"
            />
            <figcaption className="px-1 font-label text-label-sm uppercase text-light-text-secondary dark:text-dark-text-secondary">
              {home.about.caption}
            </figcaption>
          </figure>
          <div>
            <h2 className="font-headline text-display-lg-mobile uppercase leading-none text-light-text-primary dark:text-dark-text-primary md:text-display-lg">
              {home.about.heading}
            </h2>
            <p className="mt-4 text-body-lg text-light-text-secondary dark:text-dark-text-secondary">
              {home.about.paragraphs[0]}
            </p>
            <p className="mt-3 text-body-lg text-light-text-secondary dark:text-dark-text-secondary">
              {home.about.paragraphs[1]}
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[home.about.mission, home.about.vision].map((card) => (
                <article
                  key={card.title}
                  className="rounded border border-light-border-default bg-light-surface p-4 dark:border-dark-border-default dark:bg-dark-surface"
                >
                  <h3 className="font-title text-title-md">{card.title}</h3>
                  <p className="mt-1 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                    {card.text}
                  </p>
                </article>
              ))}
            </div>
            <Link
              to={home.about.readMoreHref}
              className="mt-5 inline-block font-label text-label-lg text-light-accent-label underline dark:text-dark-accent-label"
            >
              {home.about.readMoreLabel}
            </Link>
          </div>
        </div>
      </section>

      <section
        id="about-wushu"
        className="bg-gradient-to-br from-navy via-raised to-night px-6 py-section-y text-white dark:from-dark-background-secondary dark:via-navy dark:to-night"
      >
        <div className="mx-auto max-w-6xl">
          <p className="font-label text-label-sm uppercase tracking-widest text-amber">
            {home.wushu.eyebrow}
          </p>
          <h2 className="mt-3 font-headline text-display-lg-mobile uppercase md:text-display-lg">
            {home.wushu.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-body-lg text-pale">{home.wushu.description}</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {home.wushu.disciplines.map((discipline) => (
              <DisciplineCard key={discipline.title} {...discipline} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to={home.wushu.exploreHref}
              className="inline-block rounded bg-white px-5 py-2.5 font-label text-label-lg text-navy hover:bg-pale"
            >
              {home.wushu.exploreLabel}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-section-y">
        <PageIntro
          eyebrow={home.dojosIntro.eyebrow}
          title={home.dojosIntro.title}
          description={home.dojosIntro.description}
          level={2}
        />
        <VisitorContentState state={dojosState}>
          {(dojos) =>
            dojos.length ? (
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {dojos.map((dojo) => (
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
                        {home.dojosIntro.cardLinkLabel}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <EmptyState
                title={home.dojosIntro.emptyTitle}
                message={home.dojosIntro.emptyMessage}
              />
            )
          }
        </VisitorContentState>
      </section>

      <section className="bg-navy px-6 py-section-y text-white dark:bg-dark-background-secondary">
        <div className="mx-auto max-w-6xl">
          <p className="font-label text-label-sm uppercase tracking-widest text-amber">
            {home.explore.eyebrow}
          </p>
          <h2 className="mt-3 font-headline text-display-lg-mobile uppercase md:text-display-lg">
            {home.explore.heading}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {home.explore.cards.map((card) => (
              <ExploreCard key={card.title} {...card} />
            ))}
          </div>
        </div>
      </section>

      <HomeHighlights highlights={home.highlights} />

      <section className="bg-gradient-to-br from-navy via-raised to-night px-6 py-section-y text-white dark:from-dark-background-secondary dark:via-navy dark:to-night">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <div>
            <p className="font-label text-label-sm uppercase tracking-widest text-amber">
              {home.faqBand.eyebrow}
            </p>
            <h2 className="mt-2 font-headline text-display-lg-mobile uppercase md:text-display-lg">
              {home.faqBand.heading}
            </h2>
            <p className="mt-3 text-body-md text-pale">{home.faqBand.text}</p>
            <Link
              to={home.faqBand.linkHref}
              className="mt-4 inline-block font-label text-label-md text-amber underline"
            >
              {home.faqBand.linkLabel}
            </Link>
          </div>
          <div className="rounded border border-darkline bg-raised/70 p-6 dark:border-dark-border-default dark:bg-dark-surface">
            <h3 className="font-title text-title-lg">{home.faqBand.cardTitle}</h3>
            <p className="mt-2 text-body-md text-pale dark:text-dark-text-secondary">
              {home.faqBand.cardText}
            </p>
            <Link
              to={home.faqBand.cardLinkHref}
              className="mt-4 inline-block font-label text-label-md text-amber underline"
            >
              {home.faqBand.cardLinkLabel}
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
