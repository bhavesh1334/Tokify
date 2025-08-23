import { motion } from 'framer-motion';
import type { Token } from '@/lib/tokenizer';

const typeStyles: Record<string, string> = {
  'word': "bg-sky-500/15 text-sky-600 dark:text-sky-200 ring-1 ring-sky-500/30",
  'number': "bg-emerald-500/15 text-emerald-600 dark:text-emerald-200 ring-1 ring-emerald-500/30",
  'punctuation': "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-200 ring-1 ring-fuchsia-500/30",
  'whitespace': "bg-zinc-500/10 text-zinc-600 dark:text-zinc-300 ring-1 ring-zinc-500/30",
  'special': "bg-amber-500/15 text-amber-600 dark:text-amber-200 ring-1 ring-amber-500/30",
};

const badgeClass = "px-2 py-1 rounded-xl text-xs font-medium whitespace-pre transition-colors";

interface TokenBadgeProps {
  token: Token;
  index: number;
}

export function TokenBadge({ token, index }: TokenBadgeProps) {
  return (
    <motion.span
      key={`${token.start}-${token.end}-${token.value}-${index}`}
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className={`${badgeClass} ${typeStyles[token.type]} select-text`}
      title={`${token.type} [${token.start}, ${token.end})`}
    >
      {token.type === "whitespace" ? "\u2022" : token.value}
    </motion.span>
  );
}
