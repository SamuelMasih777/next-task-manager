'use client';

import { useState } from 'react';
import type { Priority, Task } from '@/lib/types';
import { cn, formatDate } from '@/lib/utils';

function priorityBadge(priority: Priority) {
  switch (priority) {
    case 'high':
      return 'border-rose-500/40 bg-rose-500/15 text-rose-200';
    case 'medium':
      return 'border-amber-500/40 bg-amber-500/15 text-amber-200';
    case 'low':
      return 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200';
  }
}

export default function TaskList({
  tasks,
  onToggleDone,
  onDelete,
  onUpdate
}: {
  tasks: Task[];
  onToggleDone: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, patch: Partial<Pick<Task, 'title' | 'description' | 'priority' | 'category'>>) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftDescription, setDraftDescription] = useState('');
  const [draftPriority, setDraftPriority] = useState<Priority>('medium');

  function startEdit(t: Task) {
    setEditingId(t.id);
    setDraftTitle(t.title);
    setDraftDescription(t.description);
    setDraftPriority(t.priority);
  }

  function cancelEdit() {
    setEditingId(null);
  }

  function saveEdit(id: string) {
    onUpdate(id, {
      title: draftTitle.trim() || 'Untitled',
      description: draftDescription,
      priority: draftPriority
    });
    setEditingId(null);
  }

  return (
    <section className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-zinc-200">Tasks</h2>
        <span className="chip">{tasks.length} shown</span>
      </div>

      {tasks.length === 0 ? (
        <div className="mt-4 rounded-lg border border-dashed border-border bg-surface2 p-6 text-center text-sm text-zinc-400">
          No tasks found. Create one above or adjust your filters.
        </div>
      ) : (
        <ul className="mt-4 grid gap-3">
          {tasks.map((t) => {
            const isEditing = editingId === t.id;
            return (
              <li key={t.id} className="rounded-xl border border-border bg-surface2 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => onToggleDone(t.id)}
                        className={cn(
                          'mt-1 h-5 w-5 shrink-0 rounded border transition',
                          t.completed
                            ? 'border-indigo-400/50 bg-indigo-500/30'
                            : 'border-border bg-black/10 hover:bg-zinc-800/40'
                        )}
                        aria-label={t.completed ? 'Mark as not done' : 'Mark as done'}
                        title={t.completed ? 'Completed' : 'Not completed'}
                      />

                      <div className="min-w-0 flex-1">
                        {isEditing ? (
                          <div className="grid gap-2">
                            <input className="input" value={draftTitle} onChange={(e) => setDraftTitle(e.target.value)} />
                            <textarea
                              className="input min-h-20 resize-y"
                              value={draftDescription}
                              onChange={(e) => setDraftDescription(e.target.value)}
                            />
                            <div className="grid gap-2 sm:grid-cols-2">
                              <select
                                className="input"
                                value={draftPriority}
                                onChange={(e) => setDraftPriority(e.target.value as Priority)}
                              >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                              </select>
                              <div className="flex gap-2">
                                <button type="button" className="btn btn-primary flex-1" onClick={() => saveEdit(t.id)}>
                                  Save
                                </button>
                                <button type="button" className="btn flex-1" onClick={cancelEdit}>
                                  Cancel
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3
                                className={cn(
                                  'truncate text-base font-semibold',
                                  t.completed ? 'text-zinc-400 line-through' : 'text-zinc-100'
                                )}
                                title={t.title}
                              >
                                {t.title}
                              </h3>
                              <span className={cn('rounded-full border px-2 py-0.5 text-xs', priorityBadge(t.priority))}>
                                {t.priority}
                              </span>
                              {t.completed && (
                                <span className="rounded-full border border-indigo-500/40 bg-indigo-500/15 px-2 py-0.5 text-xs text-indigo-200">
                                  done
                                </span>
                              )}
                            </div>
                            {t.description ? (
                              <p className={cn('mt-1 text-sm', t.completed ? 'text-zinc-500' : 'text-zinc-300')}>
                                {t.description}
                              </p>
                            ) : (
                              <p className="mt-1 text-sm text-zinc-500">No description</p>
                            )}
                            <div className="mt-2 text-xs text-zinc-500">
                              Created {formatDate(t.createdAt)}
                              {t.updatedAt !== t.createdAt ? ` • Updated ${formatDate(t.updatedAt)}` : ''}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {!isEditing && (
                    <div className="flex shrink-0 gap-2 sm:flex-col sm:items-stretch">
                      <button type="button" className="btn" onClick={() => startEdit(t)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20"
                        onClick={() => onDelete(t.id)}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
