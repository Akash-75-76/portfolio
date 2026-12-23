/** Code seen from far away: coloured pills instead of words. Decoration only. */
const ROWS = [[0, 3, 5], [1, 2, 2], [1, 2, 6, 3], [2, 1, 3], [2, 3, 2, 4], [1, 2, 3, 5], [0, 2, 4], [0, 6], [1, 3], [2, 5, 4, 5], [3, 4, 2, 3], [2, 3, 5, 4], [1, 2, 2], [0, 3, 3, 5]];
const COLOURS = ['var(--violet)', 'var(--accent)', 'var(--spark)', 'var(--mint)', 'var(--sky)'];

export function Tokens({ className = '' }: { className?: string }) {
  return (
    <div className={`tokens ${className}`} aria-hidden="true" data-loop="">
      {ROWS.map(([indent, ...widths], r) => (
        <p key={r} style={{ '--in': indent, '--r': r } as React.CSSProperties}>
          {widths.map((w, k) => <i key={k} style={{ '--w': w, '--k': k, background: COLOURS[(r * 2 + k * 3) % 5] } as React.CSSProperties} />)}
        </p>
      ))}
    </div>
  );
}
