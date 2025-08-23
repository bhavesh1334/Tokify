import type { Token } from './tokenizer';

// Simple hash function to convert string to number
function hashToId(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

export interface TokenMappings {
  tokenToId: Record<string, number>;
  idToToken: Record<number, string>;
}

export function buildEncoding(tokens: Token[], priorMap: Record<string, number> = {}): TokenMappings {
  const tokenToId = { ...priorMap };
  const idToToken: Record<number, string> = {};
  
  // Initialize with existing mappings
  for (const [token, id] of Object.entries(tokenToId)) {
    idToToken[id] = token;
  }

  // Add new tokens
  for (const token of tokens) {
    if (tokenToId[token.value] === undefined) {
      const id = hashToId(token.value + "|" + token.type);
      tokenToId[token.value] = id;
      idToToken[id] = token.value;
    }
  }

  return { tokenToId, idToToken };
}

export function encodeTokens(tokens: Token[], tokenToId: Record<string, number>): number[] {
  return tokens.map((t) => tokenToId[t.value]);
}

export function decodeIds(idString: string, idToToken: Record<number, string>): string {
  if (!idString.trim()) return "";
  
  return idString
    .split(/[\s,]+/)
    .filter(Boolean)
    .map((s) => {
      const id = Number(s);
      return !isNaN(id) && idToToken[id] !== undefined ? idToToken[id] : "";
    })
    .join("");
}
