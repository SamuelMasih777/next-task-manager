'use client';

import { useMemo, useState } from 'react';
import type { Priority, Task } from '@/lib/types';

const priorities: Array<{ value: Priority; label: string }> = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' }
];

export default function TaskForm({
  onCreate
}: {
  onCreate: (input: { title: string; description: string; priority: Task['priority'] }) => void;
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const canSubmit = useMemo(() => title.trim().length > 0, [title]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    onCreate({ title, description, priority });
    setTitle('');
    setDescription('');
    setPriority('medium');
  }

  return (
    <section className="rounded-xl border border-border bg-surface p-4">
      <h2 className="text-sm font-semibold text-zinc-200">Create task</h2>

      <form onSubmit={submit} className="mt-4 grid gap-3">
        <div className="grid gap-2">
          <label className="label" htmlFor="title">Title</label>
          <input
            id="title"
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Prepare weekly report"
          />
        </div>

        <div className="grid gap-2">
          <label className="label" htmlFor="desc">Description</label>
          <textarea
            id="desc"
            className="input min-h-24 resize-y"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Details, links, context..."
          />
        </div>

        <div className="grid gap-2 sm:grid-cols-3 sm:items-end">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="priority">Priority</label>
            <select
              id="priority"
              className="input"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
            >
              {priorities.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!canSubmit}
          >
            Add Task
          </button>
        </div>
      </form>
    </section>
  );
}
