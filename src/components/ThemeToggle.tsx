import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  theme: string;
  toggleTheme: React.Dispatch<React.SetStateAction<string>>;
}

export function ThemeToggle({ theme, toggleTheme }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={() => toggleTheme(theme === 'dark' ? 'light' : 'dark')}
      className="flex items-center gap-1 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700"
    >
      {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
      <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
    </button>
  );
}
