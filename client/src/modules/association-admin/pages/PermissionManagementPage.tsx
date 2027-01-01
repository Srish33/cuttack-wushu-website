import { useEffect, useState } from 'react';
import { fetchPermissionInventory } from '../services/administrationService';
import type { PermissionInventoryItem } from '../types/administration';

export default function PermissionManagementPage() {
  const [items, setItems] = useState<PermissionInventoryItem[]>([]);
  const [q, setQ] = useState('');

  useEffect(() => {
    fetchPermissionInventory()
      .then(setItems)
      .catch(() => undefined);
  }, []);

  const filtered = items.filter((i) =>
    q ? i.id.includes(q) || i.title.toLowerCase().includes(q.toLowerCase()) : true,
  );

  return (
    <div className="space-y-6">
      <h1 className="font-display text-title-md text-primary">Permission Management</h1>
      <input
        placeholder="Search permissions"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="rounded border border-default bg-input p-2"
      />
      <div className="overflow-x-auto rounded border border-default bg-surface">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-default text-left">
              <th className="px-3 py-2">Identifier</th>
              <th className="px-3 py-2">Section</th>
              <th className="px-3 py-2">Action</th>
              <th className="px-3 py-2">Roles holding</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-b border-default">
                <td className="px-3 py-2 font-mono">{item.id}</td>
                <td className="px-3 py-2">{item.section}</td>
                <td className="px-3 py-2">{item.action}</td>
                <td className="px-3 py-2">{item.roles.join(', ') || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
