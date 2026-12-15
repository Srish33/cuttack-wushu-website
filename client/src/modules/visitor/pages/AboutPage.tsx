import { SectionNav, type SectionNavItem } from '../../../shared/components/SectionNav';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getAboutContent } from '../services/siteContentService';
import { AboutHero } from '../sections/about/AboutHero';
import { AboutWushu } from '../sections/about/AboutWushu';
import { HistoryTimeline } from '../sections/about/HistoryTimeline';
import { MembersSection } from '../sections/about/MembersSection';
import { MissionVision } from '../sections/about/MissionVision';
import { Objectives } from '../sections/about/Objectives';
import { Recognitions } from '../sections/about/Recognitions';

const ABOUT_SECTIONS: SectionNavItem[] = [
  { id: 'about-association', label: 'Association' },
  { id: 'mission', label: 'Mission' },
  { id: 'vision', label: 'Vision' },
  { id: 'objectives', label: 'Objectives' },
  { id: 'history', label: 'History' },
  { id: 'members', label: 'Members' },
  { id: 'about-wushu', label: 'About Wushu' },
  { id: 'recognitions', label: 'Recognitions' },
];

export default function AboutPage() {
  const state = useAsyncData(getAboutContent);
  if (!state.data)
    return (
      <main>
        <VisitorContentState state={state}>{() => null}</VisitorContentState>
      </main>
    );
  const about = state.data;
  return (
    <main>
      <SectionNav sections={ABOUT_SECTIONS} />
      <AboutHero
        title={about.intro.title}
        description={about.intro.description}
        image={about.association.image}
        imageWidth={about.association.imageWidth}
        imageHeight={about.association.imageHeight}
        imageAlt={about.association.imageAlt}
      />

      <section id="about-association" className="scroll-mt-24 px-4 sm:px-6 lg:px-8 py-section-y">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-headline text-display-lg-mobile uppercase text-primary md:text-display-lg">
              {about.association.heading}
            </h2>
            {about.association.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-body-lg text-secondary">
                {paragraph}
              </p>
            ))}
          </div>
          <figure className="rounded border border-default bg-surface p-3 shadow-sm">
            <img
              src={about.association.image}
              width={about.association.imageWidth}
              height={about.association.imageHeight}
              alt={about.association.imageAlt}
              loading="lazy"
              className="h-80 w-full rounded-sm object-cover"
            />
            <figcaption className="mt-2 px-1 font-label text-label-sm uppercase text-secondary">
              {about.association.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      <MissionVision mission={about.mission} vision={about.vision} />
      <Objectives content={about.objectives} />
      <HistoryTimeline content={about.history} />
      <MembersSection content={about.members} />
      <AboutWushu content={about.wushu} />
      <Recognitions content={about.recognitions} />
    </main>
  );
}
