import { useState, useEffect, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import { Layers, RefreshCw } from "lucide-react";
import { tokenize, TOKEN_TYPES } from "@/lib/tokenizer";
import {
  buildEncoding,
  encodeTokens,
  decodeIds,
  type TokenMappings as TokenMappingsType,
} from "@/lib/encoding";
import { Panel } from "@/components/Panel";
import { CopyButton } from "@/components/CopyButton";
import { TokenBadge } from "@/components/TokenBadge";
// import { ThemeToggle } from "@/components/ThemeToggle";
import useTheme from "@/hooks/useTheme";

const typeStyles = {
  [TOKEN_TYPES.WORD]:
    "bg-sky-500/15 text-sky-600 dark:text-sky-200 ring-1 ring-sky-500/30",
  [TOKEN_TYPES.NUMBER]:
    "bg-emerald-500/15 text-emerald-600 dark:text-emerald-200 ring-1 ring-emerald-500/30",
  [TOKEN_TYPES.PUNCTUATION]:
    "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-200 ring-1 ring-fuchsia-500/30",
  [TOKEN_TYPES.WHITESPACE]:
    "bg-zinc-500/10 text-zinc-600 dark:text-zinc-300 ring-1 ring-zinc-500/60",
  [TOKEN_TYPES.SPECIAL]:
    "bg-amber-500/15 text-amber-600 dark:text-amber-200 ring-1 ring-amber-500/30",
};

const badge =
  "px-2 py-1 rounded-xl text-xs font-medium whitespace-pre transition-colors";

// Helper function to load from localStorage with type safety
function loadFromLocalStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error loading ${key} from localStorage:`, error);
    return defaultValue;
  }
}

export default function TokifyApp() {
  const [input, setInput] = useState<string>(
    () => localStorage.getItem("tokify_input") || ""
  );

  const [mapping, setMapping] = useState<TokenMappingsType>(() =>
    loadFromLocalStorage("tokify_mapping", { tokenToId: {}, idToToken: {} })
  );

  const [decodeIn, setDecodeIn] = useState("");
  const [decodeOut, setDecodeOut] = useState("");
  const { theme, setTheme } = useTheme();

  const tokens = useMemo(() => tokenize(input), [input]);
  
  const withMap = useMemo(
    () => buildEncoding(tokens, mapping.tokenToId),
    [tokens, mapping.tokenToId]
  );

  const ids = useMemo(
    () => encodeTokens(tokens, withMap.tokenToId),
    [tokens, withMap.tokenToId]
  );

  // Save input and mappings to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("tokify_input", input);
      localStorage.setItem("tokify_mapping", JSON.stringify(withMap));
      
      // Only update mapping if it's different to prevent unnecessary re-renders
      if (JSON.stringify(mapping) !== JSON.stringify(withMap)) {
        setMapping(withMap);
      }
    } catch (error) {
      console.error("Error saving to localStorage:", error);
    }
  }, [input, withMap, mapping]);

  // Update decoded output when input changes
  useEffect(() => {
    setDecodeOut(decodeIds(decodeIn, mapping.idToToken));
  }, [decodeIn, mapping.idToToken]);

  // Handle theme changes
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("tokify_theme", theme);
  }, [theme]);

  const resetAll = (): void => {
    setInput("");
    setDecodeIn("");
    setDecodeOut("");
    setMapping({ tokenToId: {}, idToToken: {} });
    try {
      localStorage.removeItem("tokify_input");
      localStorage.removeItem("tokify_mapping");
    } catch (error) {
      console.error("Error clearing localStorage:", error);
    }
  };
console.log(tokens, "tokens")


  return (
    <div className="min-h-screen w-full   text-zinc-900 dark:bg-[#2b2b2b] dark:text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
             <img src="./tokify.png" alt="logo" className="w-8 object-contain !border-[0.6px] border-gray-500 rounded-[6px]" /> Tokify
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-4">
              Create tokens for any text. Encode ↔ Decode with a custom
              algorithm.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-700 hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-sky-500 dark:border-white/10
       dark:bg-zinc-800 dark:text-zinc-200 cursor-pointer dark:hover:bg-zinc-700"
            >
              <RefreshCw className="h-3.5 w-3.5 " /> Reset
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Input Panel */}
          <Panel
            title={`Input`}
            action={
              <span className="text-xs text-zinc-500">{`${tokens.length} tokens`}</span>
            }
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="h-48 w-full resize-y rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-zinc-950/60 p-3 font-mono text-sm outline-none ring-sky-500/40 focus:ring"
              placeholder="Type or paste your text here…"
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                Legend:
              </span>
              {Object.values(TOKEN_TYPES).map((t) => (
                <span key={t} className={`${badge} ${typeStyles[t]}`}>
                  {t}
                </span>
              ))}
            </div>
          </Panel>

          {/* Tokens Panel */}
          <Panel title="Tokenized">
            <div className="min-h-[12rem] rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-zinc-950/60 p-3 font-mono text-sm">
              <AnimatePresence initial={false}>
                <div className="flex flex-wrap gap-2">
                  {tokens.map((token, i) => (
                    <TokenBadge
                      key={`${token.start}-${token.end}-${i}`}
                      token={token}
                      index={i}
                    />
                  ))}
                </div>
              </AnimatePresence>
            </div>
          </Panel>

          {/* Encoded IDs Panel */}
          <Panel
            title="Encoding (IDs)"
            action={<CopyButton label="Copy" getText={() => ids.join(", ")} />}
          >
            <div className="rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-zinc-950/60 p-3 font-mono text-sm">
              {ids.length ? (
                <p className="break-words leading-7">{ids.join(", ")}</p>
              ) : (
                <p className="text-zinc-500">No ids yet.</p>
              )}
            </div>
          </Panel>

          {/* Decoder Panel */}
          <Panel
            title="Decode IDs → Text"
            action={
              <CopyButton label="Copy" getText={() => decodeOut} />
            }
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <textarea
                value={decodeIn}
                onChange={(e) => setDecodeIn(e.target.value)}
                className="h-36 w-full resize-y rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-zinc-950/60 p-3 font-mono text-sm outline-none placeholder:text-zinc-600 ring-emerald-500/40 focus:ring"
                placeholder="Paste ids here (comma or space separated)…"
              />
              <textarea
                readOnly
                value={decodeOut}
                 className="h-36 w-full resize-y rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-zinc-950/60 p-3 font-mono text-sm outline-none text-emerald-600 dark:text-emerald-200 placeholder:text-zinc-600"
                // className="h-36 w-full resize-y rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-zinc-950/60 p-3 font-mono text-sm text-emerald-600 dark:text-emerald-200"
                placeholder="Decoded text will appear here"
              />
            </div>
          </Panel>
        </div>

        <div className="mt-10 text-center text-xs text-zinc-500 dark:text-zinc-400">
          <p>Built by <a className="hover:underline hover:text-zinc-300" href="https://github.com/bhavesh1334/Tokify" target="_blank" rel="noopener noreferrer">Bhavesh Chandrakar.</a> </p>
        </div>
      </div>
    </div>
  );
}
