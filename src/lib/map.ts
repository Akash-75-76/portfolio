import type { Line, Skill } from './types';

export type Station = { skill: Skill; x: number; ys: number[]; colours: string[] };
export type MapLine = { line: Line; d: string; y: number };

const GAP = 116, LEFT = 74, TOP = 66, ROW = 152;
/** Where each line bends, so it reads as a map and not a table. */
const BENDS = [{ at: 2, dy: -22 }, { at: 5, dy: 20 }, { at: 2, dy: 24 }, { at: 1, dy: -18 }];

/**
 * Places every skill on the map from its lines and order alone, so new skills need no layout work.
 * A skill on two lines sits in the same column on both and becomes an interchange.
 */
export function layoutMap(lines: Line[], skills: Skill[]) {
  const shown = skills.filter((s) => s.lines.length > 0).sort((a, b) => a.order - b.order);
  const used = lines.filter((l) => shown.some((s) => s.lines.includes(l.slug)));
  const next = new Map(used.map((l) => [l.slug, 0]));
  const col = new Map<string, number>();
  for (const s of shown) {
    const on = s.lines.filter((l) => next.has(l));
    const c = Math.max(...on.map((l) => next.get(l)!));
    col.set(s.slug, c);
    on.forEach((l) => next.set(l, c + 1));
  }
  const xAt = (c: number) => LEFT + c * GAP;
  const bend = (row: number) => BENDS[row % BENDS.length];
  const yAt = (row: number, c: number) => TOP + 40 + row * ROW + (c > bend(row).at ? bend(row).dy : 0);

  const mapLines: MapLine[] = used.map((line, row) => {
    const end = next.get(line.slug)! - 1;
    const { at, dy } = bend(row);
    const y0 = yAt(row, 0), y1 = y0 + dy, mid = xAt(at) + GAP / 2, h = Math.abs(dy) / 2;
    const d = end > at ? `M${xAt(0)} ${y0}H${mid - h}L${mid + h} ${y1}H${xAt(end)}` : `M${xAt(0)} ${y0}H${xAt(end)}`;
    return { line, d, y: y0 };
  });
  const stations: Station[] = shown.map((skill) => {
    const c = col.get(skill.slug)!;
    const rows = used.map((l, i) => (skill.lines.includes(l.slug) ? i : -1)).filter((i) => i >= 0);
    return { skill, x: xAt(c), ys: rows.map((r) => yAt(r, c)), colours: rows.map((r) => used[r].colour) };
  });
  const cols = Math.max(...next.values());
  const width = LEFT * 2 + (cols - 1) * GAP, height = TOP + (used.length - 1) * ROW + 108;
  // If the bottom two lines are short, the details panel fits in the space they leave.
  const tail = Math.max(0, ...used.slice(-2).map((l) => next.get(l.slug)!));
  const room = used.length > 2 && cols - tail >= 4;
  const panel = room ? { left: ((xAt(tail) - GAP / 2 + 10) / width) * 100, top: ((yAt(used.length - 2, 0) - 62) / height) * 100 } : null;
  return { width, height, lines: mapLines, stations, panel };
}
