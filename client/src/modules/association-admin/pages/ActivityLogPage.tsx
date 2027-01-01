import { useEffect, useState } from 'react';
import { fetchAuditLogs } from '../services/administrationService';
import type { AuditLogItem } from '../types/administration';

export default function ActivityLogPage() {
  const [items, setItems] = useState<AuditLogItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [action, setAction] = useState('');
  const [targetType, setTargetType] = useState('');
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState<AuditLogItem | null>(null);

  async function load() {
    const res = await fetchAuditLogs({
      page,
      limit: 20,
      action: action || undefined,
      targetType: targetType || undefined,
      q: q || undefined,
    });
    setItems(res.items);
    setTotal(res.total);
  }

  useEffect(() => {
    let cancelled = false;
    fetchAuditLogs({
      page,
      limit: 20,
      action: action || undefined,
      targetType: targetType || undefined,
      q: q || undefined,
    })
      .then((res) => {
        if (cancelled) return;
        setItems(res.items);
        setTotal(res.total);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [page, action, targetType, q]);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-title-md text-primary">Activity Log</h1>
      <div className="flex flex-wrap gap-2">
        <input
          placeholder="Action"
          value={action}
          onChange={(e) => setAction(e.target.value)}
          className="rounded border border-default bg-input p-2"
        />
        <input
          placeholder="Target type"
          value={targetType}
          onChange={(e) => setTargetType(e.target.value)}
          className="rounded border border-default bg-input p-2"
        />
        <input
          placeholder="Search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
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
          Apply
        </button>
      </div>
      <ul className="space-y-2">
        {items.map((a) => (
          <li
            key={a.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded border border-default bg-surface px-4 py-2"
          >
            <div>
              <p className="font-medium text-primary">{a.action}</p>
              <p className="text-body-sm text-secondary">
                {a.actorName} · {a.targetType} {a.targetId ? `· ${a.targetId}` : ''} ·{' '}
                {a.createdAt ? new Date(a.createdAt).toLocaleString() : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelected(a)}
              className="text-sm text-accent-label"
            >
              Details
            </button>
          </li>
        ))}
      </ul>
      <p className="text-body-sm text-secondary">Total: {total}</p>
      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-w-lg rounded border border-default bg-surface p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-title text-title-sm text-primary">Audit Detail</h2>
            <pre className="mt-2 max-h-80 overflow-auto text-xs">
              {JSON.stringify(selected, null, 2)}
            </pre>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="mt-3 rounded border border-default px-3 py-1"
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
