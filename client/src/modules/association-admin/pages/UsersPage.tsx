import { useEffect, useState } from 'react';
import {
  fetchAdmins,
  createAdmin,
  updateAdmin,
  setAdminActive,
  resetAdminPassword,
  deleteAdmin,
} from '../services/administrationService';
import type { AdminUserSummary } from '../types/administration';
import { useToast } from '../../../shared/components/useToast';

export default function UsersPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState<AdminUserSummary[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<'all' | 'active' | 'inactive'>('all');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    roleId: null as string | null,
    isActive: true,
  });
  const [roles, setRoles] = useState<{ id: string; name: string }[]>([]);

  async function load() {
    await Promise.resolve();
    setLoading(true);
    try {
      const res = await fetchAdmins({ page, limit: 20, search, status });
      setItems(res.items);
      setTotal(res.total);
    } catch {
      showToast('Failed to load administrators.', 'error');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    fetchAdmins({ page, limit: 20, search, status })
      .then((res) => {
        if (cancelled) return;
        setItems(res.items);
        setTotal(res.total);
      })
      .catch(() => {
        if (!cancelled) showToast('Failed to load administrators.', 'error');
      });
    return () => {
      cancelled = true;
    };
  }, [page, status, search]);

  useEffect(() => {
    import('../services/administrationService')
      .then((m) => m.fetchRoles())
      .then((r) => setRoles(r.map((x) => ({ id: x.id, name: x.name }))))
      .catch(() => undefined);
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createAdmin({
        fullName: form.fullName,
        email: form.email,
        password: form.password,
        roleId: form.roleId,
        isActive: form.isActive,
      });
      setForm({ fullName: '', email: '', password: '', roleId: null, isActive: true });
      showToast('Administrator created.');
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Create failed.', 'error');
    }
  }

  async function handleToggle(item: AdminUserSummary) {
    try {
      await setAdminActive(item.id, !item.isActive);
      showToast('Status updated.');
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Update failed.', 'error');
    }
  }

  async function handleReset(item: AdminUserSummary) {
    const pw = window.prompt('New password (min 12 chars):');
    if (!pw) return;
    try {
      await resetAdminPassword(item.id, pw);
      showToast('Password reset.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Reset failed.', 'error');
    }
  }

  async function handleDelete(item: AdminUserSummary) {
    if (!window.confirm(`Delete ${item.fullName}?`)) return;
    try {
      await deleteAdmin(item.id);
      showToast('Administrator deleted.');
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Delete failed.', 'error');
    }
  }

  async function handleRoleChange(item: AdminUserSummary, roleId: string | null) {
    try {
      await updateAdmin(item.id, { roleId });
      showToast('Role updated.');
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Update failed.', 'error');
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-title-md text-primary">Users</h1>
      <form
        onSubmit={handleCreate}
        className="grid gap-3 rounded border border-default bg-surface p-4 sm:grid-cols-2"
      >
        <input
          placeholder="Full name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          className="rounded border border-default bg-input p-2"
          required
        />
        <input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="rounded border border-default bg-input p-2"
          required
        />
        <input
          placeholder="Initial password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="rounded border border-default bg-input p-2"
          required
        />
        <select
          value={form.roleId ?? ''}
          onChange={(e) => setForm({ ...form, roleId: e.target.value || null })}
          className="rounded border border-default bg-input p-2"
        >
          <option value="">Platform Administrator (all permissions)</option>
          {roles.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="rounded bg-button-primary px-4 py-2 text-white sm:col-span-2"
        >
          Create administrator
        </button>
      </form>

      <div className="flex gap-2">
        <input
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded border border-default bg-input p-2"
        />
        <button
          type="button"
          onClick={() => {
            setPage(1);
            void load();
          }}
          className="rounded border border-default px-3 py-2"
        >
          Search
        </button>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as 'all' | 'active' | 'inactive')}
          className="rounded border border-default bg-input p-2"
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {loading ? <p className="text-secondary">Loading…</p> : null}
      <ul className="space-y-2">
        {items.map((u) => (
          <li
            key={u.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded border border-default bg-surface px-4 py-2"
          >
            <div>
              <p className="font-medium text-primary">{u.fullName}</p>
              <p className="text-body-sm text-secondary">
                {u.email} · {u.roleName} · {u.isActive ? 'Active' : 'Inactive'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <select
                value={u.roleId ?? ''}
                onChange={(e) => void handleRoleChange(u, e.target.value || null)}
                className="rounded border border-default bg-input p-1 text-sm"
              >
                <option value="">Platform Administrator</option>
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => void handleToggle(u)}
                className="text-sm text-accent-label"
              >
                {u.isActive ? 'Deactivate' : 'Activate'}
              </button>
              <button
                type="button"
                onClick={() => void handleReset(u)}
                className="text-sm text-secondary"
              >
                Reset password
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(u)}
                className="text-sm text-form-error"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      <p className="text-body-sm text-secondary">Total: {total}</p>
    </div>
  );
}
