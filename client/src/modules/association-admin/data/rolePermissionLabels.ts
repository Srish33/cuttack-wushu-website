import type { PermissionInventoryItem } from '../types/administration';

export interface PermissionCategory {
  key: string;
  sectionLabel: string;
  title: string;
  items: PermissionInventoryItem[];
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
  quicknav: 'Quick Navigation Cards',
  updates: 'Live Updates',
  partners: 'Partners & Sponsors',
  association: 'About the Association',
  wushu: 'About Wushu',
  members: 'Association Members',
  testimonials: 'Testimonials',
  directory: 'Dojo Directory',
  photos: 'Dojo Photos',
  map: 'Dojo Maps',
  records: 'Achievement Records',
  medal_stats: 'Medal Statistics',
  recognitions: 'Association Recognitions',
  articles: 'News Articles',
  announcements: 'News Announcements',
  media: 'News Media',
  sub_events: 'Sub-Events',
  calendar: 'Events Calendar',
  albums: 'Photo Albums',
  album_media: 'Album Media',
  videos: 'Videos',
  information: 'Contact Information',
  address_map: 'Contact Address & Map',
  social_links: 'Social Links',
  form_config: 'Contact Form Configuration',
  enquiries: 'Visitor Enquiries',
  questions: 'FAQs',
  visitor_questions: 'Visitor-Submitted Questions',
  navbar: 'Navbar',
  association_identity: 'Association Identity',
  footer: 'Footer',
  dropdowns: 'Global Dropdowns',
};

const SECTION_ORDER: Record<string, number> = {
  home: 0,
  about: 1,
  dojos: 2,
  achievements: 3,
  news: 4,
  events: 5,
  gallery: 6,
  contact: 7,
  faqs: 8,
  global: 9,
};

function humanize(value: string): string {
  return value.replace(/[_]+/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
}

function sectionOf(id: string): string {
  return id.split('.')[0] ?? '';
}

function resourceOf(id: string): string {
  const parts = id.split('.');
  return parts.length > 1 ? (parts[1] ?? '') : '';
}

function actionOf(id: string): string {
  return id.split('.').pop() ?? '';
}

export function resourceLabelFor(id: string): string {
  const resource = resourceOf(id);
  return RESOURCE_LABELS[resource] ?? humanize(resource);
}

export function formatPermissionTitle(item: PermissionInventoryItem): string {
  const action = actionOf(item.id);
  const cleaned = item.title
    .replace(new RegExp(`\\b${action}\\b$`, 'i'), '')
    .replace(/\s+/g, ' ')
    .trim();
  return humanize(cleaned.replace(/^./, (char: string) => char.toLowerCase())) || item.title;
}

export function describePermission(item: PermissionInventoryItem): string {
  const action = actionOf(item.id);
  return `Permission to ${action} ${resourceLabelFor(item.id).toLowerCase()}.`;
}

export function buildCategories(items: PermissionInventoryItem[]): PermissionCategory[] {
  const grouped = new Map<string, PermissionCategory>();
  for (const item of items) {
    const section = sectionOf(item.id);
    const resource = resourceOf(item.id);
    const key = `${section}::${resource}`;
    const existing = grouped.get(key);
    if (existing) {
      existing.items.push(item);
      continue;
    }
    grouped.set(key, {
      key,
      sectionLabel: SECTION_LABELS[section] ?? humanize(section),
      title: RESOURCE_LABELS[resource] ?? humanize(resource),
      items: [item],
    });
  }

  return [...grouped.values()].sort((a, b) => {
    const sectionDiff =
      (SECTION_ORDER[sectionOf(a.items[0]?.id ?? '')] ?? 99) -
      (SECTION_ORDER[sectionOf(b.items[0]?.id ?? '')] ?? 99);
    if (sectionDiff !== 0) return sectionDiff;
    return a.title.localeCompare(b.title);
  });
}
