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
  const [adminId, setAdminId] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [selected, setSelected] = useState<AuditLogItem | null>(null);

  async function load() {
    const res = await fetchAuditLogs({
      page,
      limit: 20,
      action: action || undefined,
      targetType: targetType || undefined,
      adminId: adminId || undefined,
      from: from || undefined,
      to: to || undefined,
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
      adminId: adminId || undefined,
      from: from || undefined,
      to: to || undefined,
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
  }, [page, action, targetType, adminId, from, to, q]);

  const pageCount = Math.max(1, Math.ceil(total / 20));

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
        <input
          type="text"
          placeholder="Administrator ID"
          value={adminId}
          onChange={(e) => setAdminId(e.target.value)}
          className="rounded border border-default bg-input p-2"
        />
        <label className="flex items-center gap-2 text-body-sm text-secondary">
          From
          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="rounded border border-default bg-input p-2"
          />
        </label>
        <label className="flex items-center gap-2 text-body-sm text-secondary">
          To
          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="rounded border border-default bg-input p-2"
          />
        </label>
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
            <dl className="mt-3 grid gap-2 text-sm">
              <div className="grid grid-cols-[120px_1fr] gap-2">
                <dt className="text-secondary">Action</dt>
                <dd className="font-medium text-primary">{selected.action}</dd>
              </div>
              <div className="grid grid-cols-[120px_1fr] gap-2">
                <dt className="text-secondary">Administrator</dt>
                <dd className="break-all text-primary">{selected.actorName}</dd>
              </div>
              <div className="grid grid-cols-[120px_1fr] gap-2">
                <dt className="text-secondary">Affected item</dt>
                <dd className="break-all text-primary">
                  {selected.targetType}
                  {selected.targetId ? ` · ${selected.targetId}` : ''}
                </dd>
              </div>
              <div className="grid grid-cols-[120px_1fr] gap-2">
                <dt className="text-secondary">Timestamp</dt>
                <dd className="text-primary">
                  {selected.createdAt ? new Date(selected.createdAt).toLocaleString() : 'Unknown'}
                </dd>
              </div>
            </dl>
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
