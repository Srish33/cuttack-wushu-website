import { useEffect, useState } from 'react';
import { useAuth } from '../../association-admin/hooks/useAuth';
import { ConfirmDialog } from '../components/ConfirmDialog';

interface Enquiry {
  _id: string;
  name: string;
  email: string;
  message: string;
}

export default function ContactEnquiriesPage() {
  const { hasPermission } = useAuth();
  const [items, setItems] = useState<Enquiry[]>([]);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/v1/enquiries/admin', { credentials: 'include' })
      .then((r) => r.json())
      .then((data) => setItems(data ?? []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  async function remove(id: string) {
    setDeleteTarget(id);
  }

  async function submitDelete() {
    if (!deleteTarget) return;
    await fetch(`/api/v1/enquiries/admin/${deleteTarget}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    setItems((prev) => prev.filter((e) => e._id !== deleteTarget));
    setDeleteTarget(null);
  }

  const filtered = items.filter((item) =>
    `${item.name} ${item.email} ${item.message}`.toLowerCase().includes(search.toLowerCase()),
  );

  if (!hasPermission('contact_enquiries.view')) return <p>Access denied</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">Contact Enquiries</h1>
      <input
        type="search"
        aria-label="Search enquiries"
        placeholder="Search enquiries"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="rounded border border-default bg-input p-2"
      />
      {loading ? <p className="text-secondary">Loading enquiries…</p> : null}
      {!loading && filtered.length === 0 ? (
        <p className="text-secondary">No enquiries match your search.</p>
      ) : null}
      <ul className="space-y-3">
        {filtered.map((e) => (
          <li key={e._id} className="rounded border border-default bg-surface p-4">
            <p className="font-bold">{e.name}</p>
            <p className="text-sm text-secondary">{e.email}</p>
            <p className="mt-2">{e.message}</p>
            {hasPermission('contact_enquiries.delete') ? (
              <button
                type="button"
                onClick={() => void remove(e._id)}
                className="mt-2 text-sm text-form-error"
              >
                Delete
              </button>
            ) : null}
          </li>
        ))}
      </ul>
      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete enquiry"
        message="Delete this visitor enquiry permanently?"
        confirmLabel="Delete"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void submitDelete()}
      />
    </div>
  );
}
