import type { ReactNode } from 'react';

interface PanelProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}

export function Panel({ title, action, children }: PanelProps) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white/70 backdrop-blur p-4 shadow-lg dark:border-white/10 dark:bg-zinc-900/60">
    <div className="mb-3 flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold text-zinc-700 tracking-wide uppercase dark:text-zinc-200">{title}</h3>
      </div>
      {action && action}
    </div>
    {children}
  </div>
  );
}
