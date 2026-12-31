import { useEffect, useState } from 'react';
import { useAuth } from '../../association-admin/hooks/useAuth';

interface Enquiry {
  _id: string;
  name: string;
  email: string;
  message: string;
}

export default function ContactEnquiriesPage() {
  const { hasPermission } = useAuth();
  const [items, setItems] = useState<Enquiry[]>([]);

  useEffect(() => {
    fetch('/api/v1/enquiries', { credentials: 'include' })
      .then((r) => r.json())
      .then((data) => setItems(data ?? []))
      .catch(() => setItems([]));
  }, []);

  async function remove(id: string) {
    await fetch(`/api/v1/enquiries/${id}`, { method: 'DELETE', credentials: 'include' });
    setItems((prev) => prev.filter((e) => e._id !== id));
  }

  if (!hasPermission('contact_enquiries.view')) return <p>Access denied</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">Contact Enquiries</h1>
      <ul className="space-y-3">
        {items.map((e) => (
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
    </div>
  );
}
