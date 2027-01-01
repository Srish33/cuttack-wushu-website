import { describe, expect, it } from 'vitest';
import { buildSections } from './rolePermissionLabels';
import type { PermissionInventoryItem } from '../types/administration';

function permission(id: string): PermissionInventoryItem {
  const [section = '', action = ''] = id.split('.');
  return { id, section, action, title: id, roles: [] };
}

describe('buildSections', () => {
  it('groups resource actions under their page section without changing permission IDs', () => {
    const sections = buildSections([
      permission('home_testimonials.delete'),
      permission('home_hero.edit'),
      permission('home_testimonials.view'),
      permission('home_testimonials.create'),
      permission('about_association.view'),
    ]);

    expect(sections.map(({ key }) => key)).toEqual(['home', 'about']);
    expect(sections[0]?.groups.map(({ key }) => key)).toEqual(['home_hero', 'home_testimonials']);
    expect(sections[0]?.groups[1]?.items.map(({ id }) => id)).toEqual([
      'home_testimonials.view',
      'home_testimonials.create',
      'home_testimonials.delete',
    ]);
  });
});
