'use client';

import type { Filters, SortKey } from '@/lib/types';

export default function FiltersBar({
  filters,
  onChangeFilters,
  sortKey,
  onChangeSort
}: {
  filters: Filters;
  onChangeFilters: (f: Filters) => void;
  sortKey: SortKey;
  onChangeSort: (s: SortKey) => void;
}) {
  return (
    <section className="rounded-xl border border-border bg-surface p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex-1">
          <label className="label" htmlFor="search">Search</label>
          <input
            id="search"
            className="input"
            placeholder="Search title or description..."
            value={filters.query}
            onChange={(e) => onChangeFilters({ ...filters, query: e.target.value })}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:items-end">
          <div>
            <label className="label" htmlFor="priorityFilter">Priority</label>
            <select
              id="priorityFilter"
              className="input"
              value={filters.priority}
              onChange={(e) => onChangeFilters({ ...filters, priority: e.target.value as Filters['priority'] })}
            >
              <option value="all">All</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div>
            <label className="label" htmlFor="sort">Sort</label>
            <select
              id="sort"
              className="input"
              value={sortKey}
              onChange={(e) => onChangeSort(e.target.value as SortKey)}
            >
              <option value="createdAt_desc">Newest</option>
              <option value="createdAt_asc">Oldest</option>
              <option value="priority_desc">Priority (high → low)</option>
              <option value="priority_asc">Priority (low → high)</option>
              <option value="title_asc">Title (A → Z)</option>
              <option value="title_desc">Title (Z → A)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-xs text-zinc-400">
        <span className="chip">Filter + sort apply within the active category</span>
        {(filters.query.trim() || filters.priority !== 'all') && (
          <button
            type="button"
            className="btn px-2 py-1 text-xs"
            onClick={() => onChangeFilters({ query: '', priority: 'all' })}
          >
            Clear filters
          </button>
        )}
      </div>
    </section>
  );
}
