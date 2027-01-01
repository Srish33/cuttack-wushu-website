import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { buildSections } from '../data/rolePermissionLabels';
import type { PermissionInventoryItem } from '../types/administration';
import { RolePermissionEditor } from './RolePermissionEditor';

const permissions: PermissionInventoryItem[] = [
  {
    id: 'home_hero.view',
    section: 'home_hero',
    action: 'view',
    title: 'Home Hero View',
    roles: [],
  },
  {
    id: 'home_testimonials.create',
    section: 'home_testimonials',
    action: 'create',
    title: 'Home Testimonials Create',
    roles: [],
  },
  {
    id: 'home_testimonials.delete',
    section: 'home_testimonials',
    action: 'delete',
    title: 'Home Testimonials Delete',
    roles: [],
  },
];

describe('RolePermissionEditor', () => {
  it('shows resource-level actions and passes the original permission ID to selection', () => {
    const onTogglePerm = vi.fn();
    const onSelectAll = vi.fn();
    render(
      <RolePermissionEditor
        sections={buildSections(permissions)}
        selected={new Set()}
        openSections={{ home: true }}
        onToggleSection={vi.fn()}
        onTogglePerm={onTogglePerm}
        onSelectAll={onSelectAll}
        onDeselectAll={vi.fn()}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Testimonials' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('checkbox', { name: 'home_testimonials Create' }));
    expect(onTogglePerm).toHaveBeenCalledWith('home_testimonials.create');

    fireEvent.click(
      screen.getByRole('button', { name: 'Select all home_testimonials permissions' }),
    );
    expect(onSelectAll).toHaveBeenCalledWith([permissions[1], permissions[2]]);
  });
});
