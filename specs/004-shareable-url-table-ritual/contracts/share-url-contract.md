# Contract: Shareable Reading URL Module (`src/domain/share-url.ts`)

**Feature**: `004-shareable-url-table-ritual`  
**Owner**: Pure domain module (zero DOM/React dependencies)

---

## Exported Interface

```ts
export const SHARE_HASH_PREFIX = '#r=';
export const SHARE_FORMAT_VERSION = '1';

export type ShareDecodeResult =
  | { readonly kind: 'none' }
  | { readonly kind: 'ok'; readonly payload: RestoredReadingInput }
  | {
      readonly kind: 'partial';
      readonly payload: RestoredReadingInput;
      readonly reason: string;
    }
  | { readonly kind: 'invalid'; readonly reason: string };

export function encodeShareHash(state: Pick<ReadingState, 'locale' | 'drawn'>): string;
export function buildShareUrl(
  baseHref: string,
  state: Pick<ReadingState, 'locale' | 'drawn'>,
): string;
export function decodeShareHash(rawHash: string): ShareDecodeResult;
```

---

## Behavioral Guarantees

1. **Encoding (`encodeShareHash`)**:
   - Returns `''` if `state.drawn.length === 0`.
   - Returns `#r=1.<locale>.<tokens>` where `<tokens>` joins each slot as:
     - `arcana2Digit` (2 chars `'00'`..`'21'`)
     - `+ 'h'` iff `!slot.revealed`
     - `+ ':' + modCode` iff `slot.modifierId !== null`
   - Deterministic: encoding the same `locale` and `drawn` array always yields byte-identical output.
2. **Full URL Assembly (`buildShareUrl`)**:
   - Strips any existing `#...` fragment from `baseHref` and appends `encodeShareHash(state)`.
   - Returns base URL without fragment if `drawn` is empty.
3. **Decoding (`decodeShareHash`)**:
   - Accepts input with or without leading `#` (e.g. `#r=1.it.00` or `r=1.it.00`).
   - If input is empty or does not begin with `r=` (after stripping `#`), returns `{ kind: 'none' }`.
   - Validates version `'1'`, locale (`'it' | 'en'`), and comma-separated slot tokens.
   - Unknown/malformed locale falls back to `'it'` and flags partial recovery.
   - Deduplicates repeated card numbers, rejects unknown card numbers (`< 00` or `> 21` or non-2-digit), truncates past `MAX_SPREAD_CARDS` (5), and drops unknown modifier codes to `null` — marking the result as `partial` whenever any sanitization occurred.
   - If zero valid cards survive (or version/format is unrecognized), returns `{ kind: 'invalid', reason }`.
   - Never throws on any arbitrary string input (empty, unicode, oversized, malformed punctuation).
4. **Round-Trip Fidelity**:
   - For any valid reading with 1–5 unique cards, any combination of modifiers (`null` or valid `ModifierId`), any per-card `revealed` flags, and either locale (`'it' | 'en'`), `decodeShareHash(encodeShareHash(state))` MUST return `{ kind: 'ok', payload }` whose `locale`, `drawnCardIds`, `modifiers`, and `revealed` arrays exactly equal the input reading.
