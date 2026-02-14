'use client';

import { useEffect, useMemo, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import TaskForm from '@/components/TaskForm';
import FiltersBar from '@/components/FiltersBar';
import TaskList from '@/components/TaskList';
import type { Category, Filters, SortKey, Task } from '@/lib/types';
import { loadState, saveState } from '@/lib/storage';
import { applyFiltersAndSort, createTask } from '@/lib/utils';

const DEFAULT_CATEGORY: Category = 'Work';

export default function Page() {
  const [activeCategory, setActiveCategory] = useState<Category>(DEFAULT_CATEGORY);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filters, setFilters] = useState<Filters>({
    query: '',
    priority: 'all'
  });
  const [sortKey, setSortKey] = useState<SortKey>('createdAt_desc');

  // Load persisted tasks on first mount
  useEffect(() => {
    const state = loadState();
    if (state?.tasks) setTasks(state.tasks);
    if (state?.activeCategory) setActiveCategory(state.activeCategory);
  }, []);

  // Persist whenever tasks/category changes
  useEffect(() => {
    saveState({ tasks, activeCategory });
  }, [tasks, activeCategory]);

  const visibleTasks = useMemo(() => {
    return applyFiltersAndSort(tasks, {
      category: activeCategory,
      filters,
      sortKey
    });
  }, [tasks, activeCategory, filters, sortKey]);

  function handleCreate(input: { title: string; description: string; priority: Task['priority'] }) {
    const t = createTask({
      ...input,
      category: activeCategory
    });
    setTasks((prev) => [t, ...prev]);
  }

  function handleToggleDone(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed, updatedAt: Date.now() } : t))
    );
  }

  function handleDelete(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function handleUpdate(id: string, patch: Partial<Pick<Task, 'title' | 'description' | 'priority' | 'category'>>) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...patch, updatedAt: Date.now() } : t))
    );
  }

  const counts = useMemo(() => {
    const map: Record<Category, number> = { Work: 0, Personal: 0, Urgent: 0 };
    for (const t of tasks) map[t.category] += 1;
    return map;
  }, [tasks]);

  return (
    <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-4 py-6 md:flex-row md:gap-6">
      <Sidebar
        active={activeCategory}
        onChange={setActiveCategory}
        counts={counts}
      />

      <main className="mt-4 flex-1 md:mt-0">
        <div className="flex flex-col gap-4">
          <header className="rounded-xl border border-border bg-surface p-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-xl font-semibold">Task Manager</h1>
                <p className="text-sm text-zinc-400">
                  Category: <span className="text-zinc-200">{activeCategory}</span>
                </p>
              </div>
              <div className="text-xs text-zinc-500">
                Persisted in <span className="text-zinc-300">localStorage</span>
              </div>
            </div>
          </header>

          <TaskForm onCreate={handleCreate} />

          <FiltersBar
            filters={filters}
            onChangeFilters={setFilters}
            sortKey={sortKey}
            onChangeSort={setSortKey}
          />

          <TaskList
            tasks={visibleTasks}
            onToggleDone={handleToggleDone}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        </div>
      </main>
    </div>
  );
}
