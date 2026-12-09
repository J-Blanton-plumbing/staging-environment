'use client';

import type { ReactNode } from 'react';
import { ADMIN_COLORS } from '@/lib/admin/theme';

/**
 * Brief 233 — small shared admin primitives for the Guide (P2) and Straight Answers field groups.
 * Same look as ArticleV2Fields (labels, inputs, cards, ▲/▼/Remove controls).
 */
export const FONT_BODY = 'var(--font-nunito), system-ui, sans-serif';

export const LABEL: React.CSSProperties = {
  display: 'block',
  fontFamily: FONT_BODY,
  fontSize: '13px',
  fontWeight: 600,
  color: ADMIN_COLORS.onSurface,
  marginBottom: '0.25rem',
};

export const HELP: React.CSSProperties = {
  fontFamily: FONT_BODY,
  fontSize: '12px',
  color: ADMIN_COLORS.onSurfaceVariant,
  margin: '0.35rem 0 0',
  lineHeight: 1.45,
};

export const INPUT: React.CSSProperties = {
  display: 'block',
  width: '100%',
  padding: '0.5rem',
  border: `1px solid ${ADMIN_COLORS.outlineVariant}66`,
  borderRadius: '0.5rem',
  fontFamily: FONT_BODY,
  fontSize: '0.9rem',
  color: ADMIN_COLORS.onSurface,
  background: ADMIN_COLORS.surfaceContainerLow,
  boxSizing: 'border-box',
};

export const FIELD: React.CSSProperties = { marginBottom: '1.25rem' };

export const CARD: React.CSSProperties = {
  border: `1px solid ${ADMIN_COLORS.outlineVariant}44`,
  borderRadius: '0.75rem',
  padding: '0.9rem',
  marginBottom: '0.75rem',
  background: ADMIN_COLORS.surfaceContainerLowest,
};

export const ADD_BTN: React.CSSProperties = {
  background: 'transparent',
  border: `1px dashed ${ADMIN_COLORS.outlineVariant}`,
  borderRadius: '0.5rem',
  padding: '0.4rem 0.9rem',
  cursor: 'pointer',
  fontFamily: FONT_BODY,
  fontSize: '13px',
  fontWeight: 600,
  color: ADMIN_COLORS.cerulean,
};

export const WARN: React.CSSProperties = {
  fontFamily: FONT_BODY,
  fontSize: '13px',
  lineHeight: 1.45,
  color: ADMIN_COLORS.error,
  background: `${ADMIN_COLORS.error}12`,
  border: `1px solid ${ADMIN_COLORS.error}44`,
  borderRadius: '0.5rem',
  padding: '0.6rem 0.8rem',
  margin: '0 0 1.25rem',
};

const ctl = (disabled: boolean): React.CSSProperties => ({
  background: 'transparent',
  border: `1px solid ${ADMIN_COLORS.outlineVariant}66`,
  borderRadius: '0.4rem',
  padding: '0.15rem 0.45rem',
  cursor: disabled ? 'not-allowed' : 'pointer',
  opacity: disabled ? 0.35 : 1,
  fontSize: '11px',
  color: ADMIN_COLORS.onSurface,
});

export function move<T>(list: T[], i: number, dir: -1 | 1): T[] {
  const j = i + dir;
  if (j < 0 || j >= list.length) return list;
  const next = list.slice();
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

export function RowControls({ i, count, noun, onMove, onRemove }: { i: number; count: number; noun: string; onMove: (d: -1 | 1) => void; onRemove: () => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
      <button type="button" onClick={() => onMove(-1)} disabled={i === 0} aria-label={`Move ${noun} ${i + 1} up`} style={ctl(i === 0)}>▲</button>
      <button type="button" onClick={() => onMove(1)} disabled={i === count - 1} aria-label={`Move ${noun} ${i + 1} down`} style={ctl(i === count - 1)}>▼</button>
      <button type="button" onClick={onRemove} aria-label={`Remove ${noun} ${i + 1}`} style={{ ...ctl(false), color: ADMIN_COLORS.error }}>
        Remove
      </button>
    </div>
  );
}

/** A titled, reorderable list of cards; `render` draws one row's inputs. */
export function ListEditor<T>({
  label,
  noun,
  items,
  max,
  empty,
  onChange,
  render,
  help,
}: {
  label: string;
  noun: string;
  items: T[];
  max: number;
  empty: () => T;
  onChange: (next: T[]) => void;
  render: (item: T, set: (patch: Partial<T>) => void, i: number) => ReactNode;
  help?: ReactNode;
}) {
  return (
    <div style={FIELD}>
      <label style={LABEL}>{label}</label>
      {items.map((it, i) => (
        <div key={i} style={CARD}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontFamily: FONT_BODY, fontSize: '12px', fontWeight: 700, color: ADMIN_COLORS.onSurfaceVariant }}>
              {noun.charAt(0).toUpperCase() + noun.slice(1)} {i + 1}
            </span>
            <RowControls
              i={i}
              count={items.length}
              noun={noun}
              onMove={(d) => onChange(move(items, i, d))}
              onRemove={() => onChange(items.filter((_, n) => n !== i))}
            />
          </div>
          {render(it, (patch) => onChange(items.map((x, n) => (n === i ? { ...x, ...patch } : x))), i)}
        </div>
      ))}
      {items.length < max && (
        <button type="button" onClick={() => onChange([...items, empty()])} style={ADD_BTN}>
          + Add {noun}
        </button>
      )}
      {help && <p style={HELP}>{help}</p>}
    </div>
  );
}

export function TextInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  help,
  type = 'text',
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  help?: ReactNode;
  type?: string;
}) {
  return (
    <div style={FIELD}>
      <label style={LABEL} htmlFor={id}>
        {label}
      </label>
      <input id={id} className="field" type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} style={INPUT} />
      {help && <p style={HELP}>{help}</p>}
    </div>
  );
}
