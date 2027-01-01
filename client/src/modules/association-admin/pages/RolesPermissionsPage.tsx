import { useEffect, useMemo, useState } from 'react';
import {
  fetchRoles,
  fetchPermissionInventory,
  createRole,
  updateRole,
  deleteRole,
} from '../services/administrationService';
import type { AdminRoleSummary, PermissionInventoryItem } from '../types/administration';
import { useToast } from '../../../shared/components/useToast';
import { buildSections } from '../data/rolePermissionLabels';
import { RolePermissionEditor } from '../components/RolePermissionEditor';
import { RolesDirectory } from '../components/RolesDirectory';
import { ConfirmDialog } from '../components/ConfirmDialog';

type View = 'directory' | 'drawer';

export default function RolesPermissionsPage() {
  const { showToast } = useToast();
  const [roles, setRoles] = useState<AdminRoleSummary[]>([]);
  const [perms, setPerms] = useState<PermissionInventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [view, setView] = useState<View>('directory');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'active' | 'hidden'>('active');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  const [deleteTarget, setDeleteTarget] = useState<AdminRoleSummary | null>(null);

  const sections = useMemo(() => buildSections(perms), [perms]);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const [r, p] = await Promise.all([fetchRoles(), fetchPermissionInventory()]);
      setRoles(r);
      setPerms(p);
    } catch {
      setError('Unable to load roles and permissions.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchRoles(), fetchPermissionInventory()])
      .then(([r, p]) => {
        if (cancelled) return;
        setRoles(r);
        setPerms(p);
      })
      .catch(() => {
        if (!cancelled) setError('Unable to load roles and permissions.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredRoles = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return roles;
    return roles.filter(
      (role) =>
        role.name.toLowerCase().includes(query) || role.description.toLowerCase().includes(query),
    );
  }, [roles, search]);

  function openCreate() {
    setEditingId(null);
    setName('');
    setDescription('');
    setStatus('active');
    setSelected(new Set());
    setOpenSections({ home: true });
    setView('drawer');
  }

  function openEdit(role: AdminRoleSummary) {
    setEditingId(role.id);
    setName(role.name);
    setDescription(role.description);
    setStatus(role.status);
    setSelected(new Set(role.permissions));
    const selectedSections = role.permissions.map((permission) => {
      const scope = permission.slice(0, permission.lastIndexOf('.'));
      return scope.split('_', 1)[0] ?? scope;
    });
    setOpenSections(Object.fromEntries(selectedSections.map((section) => [section, true])));
    setView('drawer');
  }

  function closeDrawer() {
    setView('directory');
    setEditingId(null);
    setSelected(new Set());
  }

  function resetForm() {
    setName('');
    setDescription('');
    setStatus('active');
    setSelected(new Set());
  }

  function toggleSection(key: string) {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function togglePerm(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function selectAll(items: { id: string }[]) {
    setSelected((prev) => new Set([...prev, ...items.map((item) => item.id)]));
  }

  function deselectAll(items: { id: string }[]) {
    setSelected((prev) => {
      const next = new Set(prev);
      for (const item of items) next.delete(item.id);
      return next;
    });
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      showToast('Role name is required.', 'error');
      return;
    }
    try {
      const input = { name: name.trim(), description, status, permissions: [...selected] };
      if (editingId) {
        await updateRole(editingId, input);
        showToast('Role updated.');
      } else {
        await createRole(input);
        showToast('Role created.');
      }
      closeDrawer();
      await load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Save failed.', 'error');
    }
  }

  async function handleDelete(role: AdminRoleSummary) {
    if (role.isSystem) return;
    setDeleteTarget(role);
  }

  async function submitDelete() {
    if (!deleteTarget) return;
    try {
      await deleteRole(deleteTarget.id);
      setDeleteTarget(null);
      showToast('Role deleted.');
      await load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Delete failed.', 'error');
    }
  }

  async function toggleStatus(role: AdminRoleSummary) {
    try {
      await updateRole(role.id, { status: role.status === 'active' ? 'hidden' : 'active' });
      showToast(role.status === 'active' ? 'Role hidden.' : 'Role shown.');
      await load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Update failed.', 'error');
    }
  }

  const editing = roles.find((role) => role.id === editingId) ?? null;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-title-md text-primary">Roles &amp; Permissions</h1>
          <p className="mt-1 max-w-2xl font-body text-body-md text-secondary">
            Manage administrator roles and the granular permissions assigned to each. Changes take
            effect immediately.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-button-primary px-4 font-label text-label-lg text-white transition-colors hover:bg-button-hover"
        >
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            add
          </span>
          Create Role
        </button>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          placeholder="Search roles by name or description"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="h-10 w-full max-w-sm rounded-md border border-default bg-input px-3 font-body text-body-md text-primary placeholder:text-secondary"
          aria-label="Search roles"
        />
        <p className="font-body text-body-sm text-secondary">
          {filteredRoles.length} role{filteredRoles.length === 1 ? '' : 's'}
        </p>
      </div>

      <section className="overflow-hidden rounded-lg border border-default bg-surface">
        <div className="border-b border-default px-4 py-3">
          <h2 className="font-title text-title-sm text-primary">Roles Directory</h2>
        </div>
        <RolesDirectory
          roles={filteredRoles}
          loading={loading}
          error={error}
          emptyMessage={
            search ? 'Try a different search term.' : 'Create your first role to get started.'
          }
          onEdit={openEdit}
          onToggleStatus={(role) => void toggleStatus(role)}
          onDelete={(role) => void handleDelete(role)}
        />
      </section>

      {view === 'drawer' ? (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-ink/60" onClick={closeDrawer} />
          <form
            onSubmit={handleSubmit}
            className="relative flex h-full w-full max-w-2xl flex-col bg-surface shadow-xl"
          >
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-default px-6 py-4">
              <div>
                <p className="font-label text-label-sm uppercase tracking-wider text-accent-label">
                  {editing ? 'Edit Role' : 'Create Role'}
                </p>
                <h2 className="font-display text-title-md text-primary">
                  {editing ? editing.name : 'New Role'}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close role form"
                className="rounded border border-default px-3 py-1 font-label text-label-sm text-secondary hover:bg-background-secondary"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="font-label text-label-sm text-secondary">Role Name</span>
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="e.g. Media Manager"
                    className="mt-1 h-10 w-full rounded-md border border-default bg-input px-3 font-body text-body-md text-primary"
                    required
                  />
                </label>
                <label className="block">
                  <span className="font-label text-label-sm text-secondary">Status</span>
                  <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value as 'active' | 'hidden')}
                    className="mt-1 h-10 w-full rounded-md border border-default bg-input px-3 font-body text-body-md text-primary"
                  >
                    <option value="active">Active</option>
                    <option value="hidden">Hidden</option>
                  </select>
                </label>
              </div>
              <label className="mt-3 block">
                <span className="font-label text-label-sm text-secondary">Description</span>
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={2}
                  placeholder="What is this role responsible for?"
                  className="mt-1 w-full rounded-md border border-default bg-input px-3 py-2 font-body text-body-md text-primary"
                />
              </label>

              <div className="mt-5">
                <RolePermissionEditor
                  sections={sections}
                  selected={selected}
                  openSections={openSections}
                  onToggleSection={toggleSection}
                  onTogglePerm={togglePerm}
                  onSelectAll={selectAll}
                  onDeselectAll={deselectAll}
                />
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3 border-t border-default bg-background-secondary px-6 py-3">
              <p className="font-body text-body-sm text-secondary">
                {selected.size} permissions selected
              </p>
              <div className="ml-auto flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded border border-default px-3 py-2 font-label text-label-sm text-secondary hover:bg-background-primary"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="rounded border border-default px-3 py-2 font-label text-label-sm text-secondary hover:bg-background-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-button-primary px-4 py-2 font-label text-label-lg text-white hover:bg-button-hover"
                >
                  {editing ? 'Save Changes' : 'Create Role'}
                </button>
              </div>
            </div>
          </form>
        </div>
      ) : null}
      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete role"
        message={deleteTarget ? `Delete role "${deleteTarget.name}"? This cannot be undone.` : ''}
        confirmLabel="Delete role"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void submitDelete()}
      />
    </div>
  );
}
