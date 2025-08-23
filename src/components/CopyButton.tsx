import { useState } from 'react';
import { Copy } from 'lucide-react';

interface CopyButtonProps {
  label: string;
  getText: () => string;
}

export function CopyButton({ label, getText }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(getText());
        setCopied(true);
        setTimeout(() => setCopied(false), 900);
      }}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-700 hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-sky-500 dark:border-white/10
       dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
>
      <Copy size={14} /> {copied ? 'Copied!' : label}
    </button>
  );
}
