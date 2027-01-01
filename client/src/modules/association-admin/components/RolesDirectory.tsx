import type { AdminRoleSummary } from '../types/administration';

interface RolesDirectoryProps {
  roles: AdminRoleSummary[];
  loading: boolean;
  error: string;
  emptyMessage: string;
  onEdit: (role: AdminRoleSummary) => void;
  onToggleStatus: (role: AdminRoleSummary) => void;
  onDelete: (role: AdminRoleSummary) => void;
}

export function RolesDirectory({
  roles,
  loading,
  error,
  emptyMessage,
  onEdit,
  onToggleStatus,
  onDelete,
}: RolesDirectoryProps) {
  if (loading) {
    return (
      <div className="space-y-3 p-4">
        {[0, 1, 2].map((index) => (
          <div key={index} className="h-14 animate-pulse rounded-md bg-background-secondary" />
        ))}
      </div>
    );
  }

  if (error) {
    return <p className="p-4 font-body text-body-md text-form-error">{error}</p>;
  }

  if (roles.length === 0) {
    return (
      <div className="p-8 text-center">
        <p className="font-title text-title-sm text-primary">No roles found</p>
        <p className="mt-1 font-body text-body-md text-secondary">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left font-body text-body-sm">
        <thead>
          <tr className="border-b border-default bg-background-secondary font-label text-label-sm uppercase tracking-wider text-secondary">
            <th className="px-4 py-3">Role</th>
            <th className="px-4 py-3">Description</th>
            <th className="px-4 py-3">Assigned Users</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {roles.map((role) => (
            <tr
              key={role.id}
              className="border-b border-default last:border-b-0 hover:bg-background-secondary/60"
            >
              <td className="px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium text-primary">{role.name}</span>
                  {role.isSystem ? (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 font-label text-label-sm text-amber-800 dark:bg-amber-500/20 dark:text-amber-200">
                      System
                    </span>
                  ) : null}
                </div>
              </td>
              <td className="max-w-xs px-4 py-3 text-secondary">{role.description || '—'}</td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center rounded-full bg-background-secondary px-2.5 py-1 font-medium text-primary">
                  {role.userCount}
                </span>
              </td>
              <td className="px-4 py-3">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-1 font-label text-label-sm ${
                    role.status === 'active'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200'
                      : 'bg-slate-200 text-slate-700 dark:bg-slate-700/40 dark:text-slate-200'
                  }`}
                >
                  {role.status === 'active' ? 'Active' : 'Hidden'}
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(role)}
                    className="inline-flex items-center gap-1 rounded border border-default px-2.5 py-1 font-label text-label-sm text-secondary hover:bg-background-primary hover:text-primary"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      edit
                    </span>
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleStatus(role)}
                    disabled={role.isSystem}
                    title={role.isSystem ? 'System roles cannot be hidden or shown.' : undefined}
                    className="inline-flex items-center gap-1 rounded border border-default px-2.5 py-1 font-label text-label-sm text-secondary hover:bg-background-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      {role.status === 'active' ? 'visibility_off' : 'visibility'}
                    </span>
                    {role.status === 'active' ? 'Hide' : 'Show'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(role)}
                    disabled={role.isSystem}
                    title={role.isSystem ? 'System roles cannot be deleted.' : undefined}
                    className="inline-flex items-center gap-1 rounded border border-default px-2.5 py-1 font-label text-label-sm text-form-error hover:bg-background-primary disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      delete
                    </span>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
