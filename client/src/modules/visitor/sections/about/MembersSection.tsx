import { useState } from 'react';
import { ModalDialog } from '../../../../shared/components/ModalDialog';
import type { AboutContent, AboutMemberContent } from '../../types/content';

type MembersContent = AboutContent['members'];

function initialsFor(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function scrollToId(id: string) {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
}

function MemberAvatar({ member, sizeClass }: { member: AboutMemberContent; sizeClass: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-gold font-headline text-navy ${sizeClass}`}
    >
      {initialsFor(member.name)}
    </span>
  );
}

function groupIntoLevels(members: AboutMemberContent[]): AboutMemberContent[][] {
  const byId = new Map(members.map((member) => [member.id, member]));
  const levelOf = (member: AboutMemberContent, seen: Set<string> = new Set()): number => {
    if (!member.reportsTo || !byId.has(member.reportsTo) || seen.has(member.id)) return 0;
    seen.add(member.id);
    const parent = byId.get(member.reportsTo);
    return parent ? 1 + levelOf(parent, seen) : 0;
  };
  const levels = new Map<number, AboutMemberContent[]>();
  for (const member of [...members].sort((a, b) => a.displayOrder - b.displayOrder)) {
    const level = levelOf(member);
    levels.set(level, [...(levels.get(level) ?? []), member]);
  }
  return [...levels.entries()].sort((a, b) => a[0] - b[0]).map(([, levelMembers]) => levelMembers);
}

const TILT_CLASSES = ['-rotate-1', 'rotate-1', '-rotate-[0.5deg]', 'rotate-[0.5deg]'];

export function MembersSection({ content }: { content: MembersContent }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const levels = groupIntoLevels(content.members);
  const selected = content.members.find((member) => member.id === selectedId) ?? null;

  const openMember = (member: AboutMemberContent) => setSelectedId(member.id);

  return (
    <>
      <section
        id="members"
        className="scroll-mt-24 bg-background-secondary px-4 sm:px-6 lg:px-8 py-section-y"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="font-headline text-display-lg-mobile uppercase text-primary md:text-display-lg">
            {content.heading}
          </h2>
          <p className="mt-3 max-w-3xl text-body-md text-secondary">{content.demoNote}</p>

          <div className="mt-10" aria-label="Association hierarchy chart">
            {levels.map((levelMembers, levelIndex) => (
              <div key={levelIndex}>
                {levelIndex > 0 && (
                  <div aria-hidden="true" className="relative mx-auto h-10 w-full max-w-lg">
                    <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gold/70" />
                    <span className="absolute inset-x-1/4 top-1/2 h-px bg-gold/70" />
                  </div>
                )}
                <div className="flex flex-wrap justify-center gap-4">
                  {levelMembers.map((member) => (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => openMember(member)}
                      aria-label={`View details for ${member.name}, ${member.designation}`}
                      className="flex w-52 flex-col items-center rounded border border-default bg-surface p-4 text-center shadow-sm transition-all duration-surface-enter hover:-translate-y-1 hover:shadow-md"
                    >
                      <MemberAvatar member={member} sizeClass="h-16 w-16 text-title-lg" />
                      <span className="mt-3 font-title font-semibold text-primary">
                        {member.name}
                      </span>
                      <span className="mt-1 font-label text-label-sm uppercase tracking-widest text-accent-label">
                        {member.designation}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => {
                setExpanded((value) => {
                  const next = !value;
                  if (next) {
                    requestAnimationFrame(() => scrollToId('all-members'));
                  } else {
                    requestAnimationFrame(() => scrollToId('members'));
                  }
                  return next;
                });
              }}
              className="rounded bg-gold px-6 py-2.5 font-label text-label-lg text-navy transition-colors hover:bg-amber"
            >
              {expanded ? content.showLessLabel : content.viewAllLabel}
            </button>
          </div>

          {expanded && (
            <div id="all-members" className="mt-14 scroll-mt-24">
              <h3 className="font-headline text-headline-lg uppercase text-primary">All members</h3>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[...content.members]
                  .sort((a, b) => a.displayOrder - b.displayOrder)
                  .map((member, index) => (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => openMember(member)}
                      aria-label={`View details for ${member.name}, ${member.designation}`}
                      className={`rounded border border-default bg-surface p-5 text-left shadow-sm transition-all duration-surface-enter hover:-translate-y-1 hover:rotate-0 hover:shadow-md ${TILT_CLASSES[index % TILT_CLASSES.length]}`}
                    >
                      <span className="flex items-center gap-3">
                        <MemberAvatar member={member} sizeClass="h-14 w-14 text-title-md" />
                        <span>
                          <span className="block font-title font-semibold text-primary">
                            {member.name}
                          </span>
                          <span className="block font-label text-label-sm uppercase tracking-widest text-accent-label">
                            {member.designation}
                          </span>
                        </span>
                      </span>
                      <span className="mt-3 line-clamp-2 block text-body-md text-secondary">
                        {member.bio}
                      </span>
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {selected && (
        <ModalDialog wide title={selected.name} onClose={() => setSelectedId(null)}>
          <div className="flex flex-col items-center text-center">
            <MemberAvatar member={selected} sizeClass="h-24 w-24 text-display-lg-mobile" />
            <p className="mt-3 font-label text-label-md uppercase tracking-widest text-accent-label">
              {selected.designation}
            </p>
            <p className="mt-3 max-w-lg text-body-md text-secondary">{selected.bio}</p>
          </div>
          <div className="mt-6 space-y-2 border-t border-default pt-4 text-body-md text-secondary">
            <p>
              <span
                className="material-symbols-outlined mr-2 align-middle text-lg text-gold"
                aria-hidden="true"
              >
                call
              </span>
              <a href={`tel:${selected.phone.replace(/\s/g, '')}`} className="underline">
                {selected.phone}
              </a>
            </p>
            <p>
              <span
                className="material-symbols-outlined mr-2 align-middle text-lg text-gold"
                aria-hidden="true"
              >
                mail
              </span>
              <a href={`mailto:${selected.email}`} className="break-all underline">
                {selected.email}
              </a>
            </p>
          </div>
          <p className="mt-4 border-t border-default pt-3 font-label text-label-sm text-secondary">
            {content.demoNote}
          </p>
        </ModalDialog>
      )}
    </>
  );
}
