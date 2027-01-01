import type { PermissionInventoryItem } from '../types/administration';

export interface PermissionResourceGroup {
  key: string;
  title: string;
  items: PermissionInventoryItem[];
}

export interface PermissionSection {
  key: string;
  title: string;
  groups: PermissionResourceGroup[];
}

const SECTION_LABELS: Record<string, string> = {
  home: 'Home Page',
  about: 'About',
  dojos: 'Dojos',
  achievements: 'Achievements',
  news: 'News',
  events: 'Events',
  gallery: 'Gallery',
  contact: 'Contact',
  faqs: 'FAQs',
  global: 'Global Website Elements',
};

const RESOURCE_LABELS: Record<string, string> = {
  hero: 'Hero Section',
  updates: 'Live Updates',
  testimonials: 'Testimonials',
  partners: 'Partners & Sponsors',
  association: 'Association',
  objectives: 'Objectives',
  history: 'History Timeline',
  wushu: 'Wushu',
  members: 'Members',
  recognitions: 'Recognitions',
  directory: 'Directory',
  photos: 'Photos',
  map: 'Map',
  records: 'Records',
  medal_stats: 'Medal Statistics',
  articles: 'Articles',
  announcements: 'Announcements',
  media: 'Media',
  sub_events: 'Sub-Events',
  calendar: 'Calendar',
  albums: 'Albums',
  album_media: 'Album Media',
  videos: 'Videos',
  information: 'Information',
  address_map: 'Address & Map',
  social_links: 'Social Links',
  form_config: 'Form Configuration',
  enquiries: 'Enquiries',
  questions: 'Questions',
  visitor_questions: 'Visitor Questions',
  navbar: 'Navbar',
  association_identity: 'Association Identity',
  footer: 'Footer',
  page_intros: 'Page Intros',
  dropdowns: 'Dropdowns',
};

const SECTION_ORDER = Object.keys(SECTION_LABELS);
const ACTION_ORDER = ['view', 'create', 'edit', 'hide', 'delete'];

function humanize(value: string): string {
  return value.replace(/[_]+/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
}

function scopeOf(id: string): string {
  return id.slice(0, id.lastIndexOf('.'));
}

function sectionOf(scope: string): string {
  return scope.split('_', 1)[0] ?? scope;
}

function resourceTitle(scope: string): string {
  const resource = scope.split('_').slice(1).join('_') || scope;
  return RESOURCE_LABELS[resource] ?? humanize(resource);
}

function actionOf(item: PermissionInventoryItem): string {
  return item.id.slice(item.id.lastIndexOf('.') + 1);
}

export function buildSections(items: PermissionInventoryItem[]): PermissionSection[] {
  const sections = new Map<string, PermissionSection>();

  for (const item of items) {
    const scope = scopeOf(item.id);
    const sectionKey = sectionOf(scope);
    const groupKey = scope;
    let section = sections.get(sectionKey);

    if (!section) {
      section = {
        key: sectionKey,
        title: SECTION_LABELS[sectionKey] ?? humanize(sectionKey),
        groups: [],
      };
      sections.set(sectionKey, section);
    }

    let group = section.groups.find((candidate) => candidate.key === groupKey);
    if (!group) {
      group = { key: groupKey, title: resourceTitle(scope), items: [] };
      section.groups.push(group);
    }
    group.items.push(item);
  }

  return [...sections.values()]
    .sort(
      (a, b) =>
        (SECTION_ORDER.indexOf(a.key) === -1
          ? SECTION_ORDER.length
          : SECTION_ORDER.indexOf(a.key)) -
        (SECTION_ORDER.indexOf(b.key) === -1 ? SECTION_ORDER.length : SECTION_ORDER.indexOf(b.key)),
    )
    .map((section) => ({
      ...section,
      groups: section.groups
        .sort((a, b) => a.key.localeCompare(b.key))
        .map((group) => ({
          ...group,
          items: group.items.sort((a, b) => {
            const actionA = actionOf(a);
            const actionB = actionOf(b);
            const orderA = ACTION_ORDER.indexOf(actionA);
            const orderB = ACTION_ORDER.indexOf(actionB);
            return (
              (orderA === -1 ? ACTION_ORDER.length : orderA) -
              (orderB === -1 ? ACTION_ORDER.length : orderB)
            );
          }),
        })),
    }));
}

export function formatPermissionAction(item: PermissionInventoryItem): string {
  return humanize(actionOf(item));
}
