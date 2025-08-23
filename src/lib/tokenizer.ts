export type TokenType = 'word' | 'number' | 'punctuation' | 'whitespace' | 'special';

export interface Token {
  value: string;
  type: TokenType;
  start: number;
  end: number;
}

export const TOKEN_TYPES: Record<string, TokenType> = {
  WORD: 'word',
  NUMBER: 'number',
  PUNCTUATION: 'punctuation',
  WHITESPACE: 'whitespace',
  SPECIAL: 'special',
};


const SPECIAL_CHARS = /[\p{S}@_`~\\]/u;

const PUNCTUATION_CHARS = /\p{P}/u;

function getCharType(char: string): TokenType {
  if (/\s/.test(char)) return TOKEN_TYPES.WHITESPACE;   // space, tab, newline
  if (/\p{Nd}/u.test(char)) return TOKEN_TYPES.NUMBER;   // decimal digits
  if (SPECIAL_CHARS.test(char)) return TOKEN_TYPES.SPECIAL; // $, €, ✓, emojis, @, _, `, ~, \
  if (PUNCTUATION_CHARS.test(char)) return TOKEN_TYPES.PUNCTUATION; // . , ? ! ; : ' " ( ) [ ] { } - — / etc.
  if (/\p{L}/u.test(char)) return TOKEN_TYPES.WORD;      // any letter
  return TOKEN_TYPES.SPECIAL;
}
export function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  if (!text) return tokens;
  
  let i = 0;
  while (i < text.length) {
    const start = i;
    const t = getCharType(text[i]);

    if (t === TOKEN_TYPES.PUNCTUATION || t === TOKEN_TYPES.SPECIAL) {
      tokens.push({ value: text[i], type: t, start, end: i + 1 });
      i++;
      continue;
    }

    let j = i + 1;
    while (j < text.length && getCharType(text[j]) === t) j++;
    tokens.push({ value: text.slice(i, j), type: t, start, end: j });
    i = j;
  }
  
  return tokens;
}

export function hashToId(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = (h >>> 0) * 0x01000193;
  }
  const id = Math.abs(h >>> 0) % 50000;
  return id < 13 ? id + 13 : id;
}
