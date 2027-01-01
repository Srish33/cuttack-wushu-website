import type { PermissionSection } from '../data/rolePermissionLabels';
import { formatPermissionAction } from '../data/rolePermissionLabels';

interface RolePermissionEditorProps {
  sections: PermissionSection[];
  selected: Set<string>;
  openSections: Record<string, boolean>;
  onToggleSection: (key: string) => void;
  onTogglePerm: (id: string) => void;
  onSelectAll: (items: { id: string }[]) => void;
  onDeselectAll: (items: { id: string }[]) => void;
}

export function RolePermissionEditor({
  sections,
  selected,
  openSections,
  onToggleSection,
  onTogglePerm,
  onSelectAll,
  onDeselectAll,
}: RolePermissionEditorProps) {
  return (
    <div className="space-y-3">
      {sections.map((section) => {
        const sectionItems = section.groups.flatMap((group) => group.items);
        const selectedCount = sectionItems.filter((item) => selected.has(item.id)).length;
        const open = openSections[section.key] ?? false;

        return (
          <section
            key={section.key}
            className="overflow-hidden rounded-md border border-default bg-background-primary"
            aria-label={`${section.title} permissions`}
          >
            <div className="flex flex-wrap items-center gap-2 px-3 py-2">
              <button
                type="button"
                onClick={() => onToggleSection(section.key)}
                aria-expanded={open}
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
                <span className="font-label text-label-lg text-primary">{section.title}</span>
                <span className="font-mono text-xs text-secondary">{section.key}</span>
                <span
                  className={`ml-auto shrink-0 rounded-full px-2 py-0.5 font-label text-label-sm ${
                    selectedCount > 0
                      ? 'bg-accent-label/15 text-accent-label'
                      : 'bg-background-secondary text-secondary'
                  }`}
                >
                  {selectedCount} / {sectionItems.length}
                </span>
              </button>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => onSelectAll(sectionItems)}
                  className="rounded px-2 py-1 font-label text-label-sm text-accent-label hover:bg-background-secondary"
                >
                  Select section
                </button>
                <button
                  type="button"
                  onClick={() => onDeselectAll(sectionItems)}
                  className="rounded px-2 py-1 font-label text-label-sm text-secondary hover:bg-background-secondary"
                >
                  Clear section
                </button>
              </div>
            </div>

            {open ? (
              <div className="space-y-3 border-t border-default p-3">
                {section.groups.map((group) => {
                  const groupSelectedCount = group.items.filter((item) =>
                    selected.has(item.id),
                  ).length;

                  return (
                    <section
                      key={group.key}
                      className="rounded-md border border-default bg-surface"
                      aria-label={`${group.key} permissions`}
                    >
                      <div className="flex flex-wrap items-center gap-2 border-b border-default px-3 py-2">
                        <h3 className="font-label text-label-md text-primary">{group.title}</h3>
                        <span className="font-mono text-xs text-secondary">{group.key}</span>
                        <span className="ml-auto font-body text-body-sm text-secondary">
                          {groupSelectedCount} / {group.items.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectAll(group.items)}
                          aria-label={`Select all ${group.key} permissions`}
                          className="rounded px-2 py-1 font-label text-label-sm text-accent-label hover:bg-background-secondary"
                        >
                          Select
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeselectAll(group.items)}
                          aria-label={`Clear all ${group.key} permissions`}
                          className="rounded px-2 py-1 font-label text-label-sm text-secondary hover:bg-background-secondary"
                        >
                          Clear
                        </button>
                      </div>
                      <div className="grid gap-2 p-3 sm:grid-cols-2 lg:grid-cols-3">
                        {group.items.map((item) => {
                          const action = formatPermissionAction(item);
                          return (
                            <label
                              key={item.id}
                              className={`flex cursor-pointer items-center gap-2 rounded-md border p-2 transition-colors ${
                                selected.has(item.id)
                                  ? 'border-accent-label bg-accent-label/10'
                                  : 'border-default bg-background-primary hover:border-secondary'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={selected.has(item.id)}
                                onChange={() => onTogglePerm(item.id)}
                                aria-label={`${group.key} ${action}`}
                                className="mt-0.5"
                              />
                              <span className="font-label text-label-sm text-primary">
                                {action}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </section>
                  );
                })}
              </div>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
