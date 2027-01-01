import type { PermissionCategory } from '../data/rolePermissionLabels';
import { describePermission, formatPermissionTitle } from '../data/rolePermissionLabels';

interface RolePermissionEditorProps {
  categories: PermissionCategory[];
  selected: Set<string>;
  openCats: Record<string, boolean>;
  onToggleCat: (key: string) => void;
  onTogglePerm: (id: string) => void;
  onSelectAll: (items: { id: string }[]) => void;
  onDeselectAll: (items: { id: string }[]) => void;
}

export function RolePermissionEditor({
  categories,
  selected,
  openCats,
  onToggleCat,
  onTogglePerm,
  onSelectAll,
  onDeselectAll,
}: RolePermissionEditorProps) {
  return (
    <div className="space-y-3">
      {categories.map((category) => {
        const selectedCount = category.items.filter((item) => selected.has(item.id)).length;
        const open = openCats[category.key] ?? false;
        return (
          <div
            key={category.key}
            className="overflow-hidden rounded-md border border-default bg-background-primary"
          >
            <div className="flex flex-wrap items-center gap-2 px-3 py-2">
              <button
                type="button"
                onClick={() => onToggleCat(category.key)}
                className="flex min-w-0 flex-1 items-center gap-2 text-left"
              >
                <span
                  className={`material-symbols-outlined text-lg text-secondary transition-transform ${
                    open ? 'rotate-90' : ''
                  }`}
                  aria-hidden="true"
                >
                  chevron_right
                </span>
                <span className="truncate font-label text-label-lg text-primary">
                  {category.title}
                </span>
                <span
                  className={`ml-auto shrink-0 rounded-full px-2 py-0.5 font-label text-label-sm ${
                    selectedCount > 0
                      ? 'bg-accent-label/15 text-accent-label'
                      : 'bg-background-secondary text-secondary'
                  }`}
                >
                  {selectedCount} / {category.items.length} selected
                </span>
              </button>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => onSelectAll(category.items)}
                  className="rounded px-2 py-1 font-label text-label-sm text-accent-label hover:bg-background-secondary"
                >
                  Select all
                </button>
                <button
                  type="button"
                  onClick={() => onDeselectAll(category.items)}
                  className="rounded px-2 py-1 font-label text-label-sm text-secondary hover:bg-background-secondary"
                >
                  Deselect all
                </button>
              </div>
            </div>
            {open ? (
              <div className="grid gap-2 border-t border-default px-3 py-3 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item) => {
                  const checked = selected.has(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`flex cursor-pointer items-start gap-2 rounded-md border p-2 transition-colors ${
                        checked
                          ? 'border-accent-label bg-accent-label/10'
                          : 'border-default bg-surface hover:border-secondary'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onTogglePerm(item.id)}
                        className="mt-1"
                      />
                      <span>
                        <span className="block font-label text-label-sm text-primary">
                          {formatPermissionTitle(item)}
                        </span>
                        <span className="mt-0.5 block font-body text-body-sm text-secondary">
                          {describePermission(item)}
                        </span>
                        <span className="mt-1 block font-mono text-xs text-secondary">
                          {item.id}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
