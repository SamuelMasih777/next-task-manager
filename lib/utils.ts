import type { Category, Filters, Priority, SortKey, Task } from '@/lib/types';

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function makeId() {
  // good enough for local-only IDs
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export function createTask(input: {
  title: string;
  description: string;
  category: Category;
  priority: Priority;
}): Task {
  const now = Date.now();
  return {
    id: makeId(),
    title: input.title.trim(),
    description: input.description.trim(),
    category: input.category,
    priority: input.priority,
    completed: false,
    createdAt: now,
    updatedAt: now
  };
}

const priorityWeight: Record<Priority, number> = {
  low: 1,
  medium: 2,
  high: 3
};

export function applyFiltersAndSort(
  tasks: Task[],
  opts: { category: Category; filters: Filters; sortKey: SortKey }
) {
  const q = opts.filters.query.trim().toLowerCase();
  let out = tasks.filter((t) => t.category === opts.category);

  if (opts.filters.priority !== 'all') {
    out = out.filter((t) => t.priority === opts.filters.priority);
  }

  if (q) {
    out = out.filter((t) => {
      return (
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      );
    });
  }

  out = [...out].sort((a, b) => {
    switch (opts.sortKey) {
      case 'createdAt_desc':
        return b.createdAt - a.createdAt;
      case 'createdAt_asc':
        return a.createdAt - b.createdAt;
      case 'priority_desc':
        return priorityWeight[b.priority] - priorityWeight[a.priority];
      case 'priority_asc':
        return priorityWeight[a.priority] - priorityWeight[b.priority];
      case 'title_asc':
        return a.title.localeCompare(b.title);
      case 'title_desc':
        return b.title.localeCompare(a.title);
      default:
        return 0;
    }
  });

  // Show incomplete first for usability
  out.sort((a, b) => Number(a.completed) - Number(b.completed));

  return out;
}

export function formatDate(ts: number) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(ts));
  } catch {
    return new Date(ts).toLocaleString();
  }
}
