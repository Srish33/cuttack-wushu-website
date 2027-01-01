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
import { AdminUserDialogs } from '../components/AdminUserDialogs';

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
    roleId: '',
    isActive: true,
  });
  const [roles, setRoles] = useState<{ id: string; name: string; isSystem: boolean }[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [resetTarget, setResetTarget] = useState<AdminUserSummary | null>(null);
  const [resetPassword, setResetPassword] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<AdminUserSummary | null>(null);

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
  }, [page, status, search, showToast]);

  useEffect(() => {
    import('../services/administrationService')
      .then((m) => m.fetchRoles())
      .then((r) => setRoles(r.map((x) => ({ id: x.id, name: x.name, isSystem: x.isSystem }))))
      .catch(() => undefined);
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!form.roleId) {
      showToast('Select a role for the administrator.', 'error');
      return;
    }
    if (!form.fullName.trim() || !form.email.trim()) {
      showToast('Full name and email are required.', 'error');
      return;
    }
    try {
      await createAdmin({
        fullName: form.fullName,
        email: form.email,
        password: form.password,
        roleId: form.roleId,
        isActive: form.isActive,
      });
      setForm({ fullName: '', email: '', password: '', roleId: '', isActive: true });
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
    setResetTarget(item);
    setResetPassword('');
  }

  async function submitPasswordReset() {
    if (!resetTarget) return;
    try {
      await resetAdminPassword(resetTarget.id, resetPassword);
      setResetTarget(null);
      setResetPassword('');
      showToast('Password reset.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Reset failed.', 'error');
    }
  }

  async function handleDelete(item: AdminUserSummary) {
    setDeleteTarget(item);
  }

  async function submitDelete() {
    if (!deleteTarget) return;
    try {
      await deleteAdmin(deleteTarget.id);
      setDeleteTarget(null);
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

  function startEdit(item: AdminUserSummary) {
    setEditingId(item.id);
    setEditName(item.fullName);
    setEditEmail(item.email);
  }

  async function saveEdit(item: AdminUserSummary) {
    try {
      await updateAdmin(item.id, {
        fullName: editName.trim(),
        email: editEmail.trim().toLowerCase(),
      });
      setEditingId(null);
      showToast('Administrator details updated.');
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Update failed.', 'error');
    }
  }

  const pageCount = Math.max(1, Math.ceil(total / 20));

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
          maxLength={100}
          className="rounded border border-default bg-input p-2"
          required
        />
        <input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          maxLength={254}
          className="rounded border border-default bg-input p-2"
          required
        />
        <input
          placeholder="Initial password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          minLength={12}
          maxLength={128}
          className="rounded border border-default bg-input p-2"
          required
        />
        <select
          value={form.roleId ?? ''}
          onChange={(e) => setForm({ ...form, roleId: e.target.value })}
          required
          className="rounded border border-default bg-input p-2"
        >
          <option value="">Select a role *</option>
          {roles
            .filter((r) => !r.isSystem)
            .map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
        </select>
        <button
          type="submit"
          disabled={!form.roleId}
          className="rounded bg-button-primary px-4 py-2 text-white sm:col-span-2 disabled:cursor-not-allowed disabled:opacity-60"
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
            {editingId === u.id ? (
              <div className="flex min-w-64 flex-1 flex-wrap gap-2">
                <input
                  aria-label="Full name"
                  value={editName}
                  onChange={(event) => setEditName(event.target.value)}
                  maxLength={100}
                  className="min-w-48 rounded border border-default bg-input p-2"
                />
                <input
                  aria-label="Email"
                  type="email"
                  value={editEmail}
                  onChange={(event) => setEditEmail(event.target.value)}
                  maxLength={254}
                  className="min-w-48 rounded border border-default bg-input p-2"
                />
              </div>
            ) : (
              <div>
                <p className="font-medium text-primary">{u.fullName}</p>
                <p className="text-body-sm text-secondary">
                  {u.email} · {u.roleName} · {u.isActive ? 'Active' : 'Inactive'}
                </p>
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              <select
                value={u.roleId ?? ''}
                onChange={(e) => void handleRoleChange(u, e.target.value || null)}
                disabled={!u.roleId ? true : false}
                className="rounded border border-default bg-input p-1 text-sm"
              >
                {u.roleId ? null : <option value="">Platform Administrator (protected)</option>}
                {roles
                  .filter((r) => !r.isSystem)
                  .map((r) => (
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
              {editingId === u.id ? (
                <>
                  <button
                    type="button"
                    onClick={() => void saveEdit(u)}
                    className="text-sm text-accent-label"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="text-sm text-secondary"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => startEdit(u)}
                  className="text-sm text-accent-label"
                >
                  Edit
                </button>
              )}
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
      <div className="flex items-center justify-between gap-3">
        <p className="text-body-sm text-secondary">Total: {total}</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            className="rounded border border-default px-3 py-1 text-sm disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-body-sm text-secondary">
            Page {page} of {pageCount}
          </span>
          <button
            type="button"
            disabled={page >= pageCount}
            onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
            className="rounded border border-default px-3 py-1 text-sm disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
      <AdminUserDialogs
        resetTarget={resetTarget}
        resetPassword={resetPassword}
        deleteTarget={deleteTarget}
        onResetPasswordChange={setResetPassword}
        onResetClose={() => setResetTarget(null)}
        onResetSubmit={() => void submitPasswordReset()}
        onDeleteCancel={() => setDeleteTarget(null)}
        onDeleteSubmit={() => void submitDelete()}
      />
    </div>
  );
}
