import { useEffect, useState } from 'react';
import { useAuth } from '../../association-admin/hooks/useAuth';
import { ConfirmDialog } from '../components/ConfirmDialog';

interface VisitorQuestion {
  _id: string;
  question: string;
  name?: string;
}

export default function FaqModerationPage() {
  const { hasPermission } = useAuth();
  const [items, setItems] = useState<VisitorQuestion[]>([]);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/v1/faqs/admin/questions', { credentials: 'include' })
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
    await fetch(`/api/v1/faqs/admin/questions/${deleteTarget}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    setItems((prev) => prev.filter((q) => q._id !== deleteTarget));
    setDeleteTarget(null);
  }

  const filtered = items.filter((item) =>
    `${item.question} ${item.name ?? ''}`.toLowerCase().includes(search.toLowerCase()),
  );

  if (!hasPermission('faqs_visitor_questions.view')) return <p>Access denied</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">Visitor FAQ Questions</h1>
      <input
        type="search"
        aria-label="Search visitor questions"
        placeholder="Search visitor questions"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="rounded border border-default bg-input p-2"
      />
      {loading ? <p className="text-secondary">Loading questions…</p> : null}
      {!loading && filtered.length === 0 ? (
        <p className="text-secondary">No visitor questions match your search.</p>
      ) : null}
      <ul className="space-y-3">
        {filtered.map((q) => (
          <li key={q._id} className="rounded border border-default bg-surface p-4">
            <p>{q.question}</p>
            {q.name ? <p className="text-sm text-secondary">{q.name}</p> : null}
            {hasPermission('faqs_visitor_questions.delete') ? (
              <button
                type="button"
                onClick={() => void remove(q._id)}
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
        title="Delete visitor question"
        message="Delete this visitor question permanently?"
        confirmLabel="Delete"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void submitDelete()}
      />
    </div>
  );
}
