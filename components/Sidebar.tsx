'use client';

import type { Category } from '@/lib/types';
import { cn } from '@/lib/utils';

const categories: Category[] = ['Work', 'Personal', 'Urgent'];

export default function Sidebar({
  active,
  onChange,
  counts
}: {
  active: Category;
  onChange: (c: Category) => void;
  counts: Record<Category, number>;
}) {
  return (
    <aside className="rounded-xl border border-border bg-surface p-4 md:w-64">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold tracking-wide text-zinc-200">Categories</h2>
        <span className="chip" title="Total tasks in selected category">
          {counts[active]} tasks
        </span>
      </div>

      <nav className="mt-4 flex flex-col gap-2">
        {categories.map((c) => {
          const isActive = c === active;
          return (
            <button
              key={c}
              onClick={() => onChange(c)}
              className={cn(
                'flex items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition',
                isActive
                  ? 'border-indigo-500/40 bg-indigo-600/15 text-zinc-100'
                  : 'border-border bg-surface2 text-zinc-300 hover:bg-zinc-800/40'
              )}
            >
              <span className="font-medium">{c}</span>
              <span className={cn('text-xs', isActive ? 'text-indigo-200' : 'text-zinc-400')}>
                {counts[c]}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-6 rounded-lg border border-border bg-surface2 p-3 text-xs text-zinc-400">
        <div className="font-medium text-zinc-300">Tips</div>
        <ul className="mt-2 list-disc space-y-1 pl-4">
          <li>Use search + priority filter to narrow results.</li>
          <li>Sorting supports priority and title.</li>
          <li>Tasks persist after refresh (localStorage).</li>
        </ul>
      </div>
    </aside>
  );
}
