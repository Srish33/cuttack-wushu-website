import { useEffect, useState } from 'react';
import { useAuth } from '../../association-admin/hooks/useAuth';

interface VisitorQuestion {
  _id: string;
  question: string;
  name?: string;
}

export default function FaqModerationPage() {
  const { hasPermission } = useAuth();
  const [items, setItems] = useState<VisitorQuestion[]>([]);

  useEffect(() => {
    fetch('/api/v1/faqs/questions', { credentials: 'include' })
      .then((r) => r.json())
      .then((data) => setItems(data ?? []))
      .catch(() => setItems([]));
  }, []);

  async function remove(id: string) {
    await fetch(`/api/v1/faqs/questions/${id}`, { method: 'DELETE', credentials: 'include' });
    setItems((prev) => prev.filter((q) => q._id !== id));
  }

  if (!hasPermission('faqs_visitor_questions.view')) return <p>Access denied</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">Visitor FAQ Questions</h1>
      <ul className="space-y-3">
        {items.map((q) => (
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
    </div>
  );
}
