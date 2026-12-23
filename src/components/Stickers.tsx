'use client';
import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import type { About } from '@/lib/types';

/** Resting places on the laptop lid: left %, top %, tilt. More stickers than places start again with a small shift. */
const SPOTS = [[4, 9, -6], [57, 7, 8], [69, 12, 5], [46, 37, -10], [5, 42, 5], [84, 66, -6], [65, 40, 8], [29, 69, 7], [8, 71, -8], [46, 74, -4], [82, 68, 6], [30, 8, -9]];

export function Stickers({ stickers }: { stickers: About['stickers'] }) {
  const [moved, setMoved] = useState<Record<number, { x: number; y: number }>>({});
  const [top, setTop] = useState<number[]>([]);
  const drag = useRef<{ i: number; x: number; y: number } | null>(null);

  const down = (i: number) => (e: PointerEvent<HTMLLIElement>) => {
    const m = moved[i] ?? { x: 0, y: 0 };
    drag.current = { i, x: e.clientX - m.x, y: e.clientY - m.y };
    e.currentTarget.setPointerCapture(e.pointerId);
    setTop((t) => [...t.filter((n) => n !== i), i]);
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (d) setMoved((m) => ({ ...m, [d.i]: { x: e.clientX - d.x, y: e.clientY - d.y } }));
  };
  const up = () => { drag.current = null; };

  return (
    <figure className="laptop" data-see="">
      <ul className="lid">
        {stickers.map((s, i) => {
          const [left, y, tilt] = SPOTS[i % SPOTS.length];
          const shift = Math.floor(i / SPOTS.length) * 6;
          const m = moved[i] ?? { x: 0, y: 0 };
          return (
            <li
              key={i} className={`sticker sticker-${s.colour}${s.text ? '' : ' sticker-logo'}`} title={s.text || s.tech?.name}
              onPointerDown={down(i)} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
              style={{ left: `${left + shift}%`, top: `${y + shift}%`, zIndex: top.indexOf(i) + 1, '--i': i, transform: `translate(${m.x}px, ${m.y}px) rotate(${tilt}deg)` } as CSSProperties}
            >
              {s.tech?.icon && <img src={s.tech.icon} alt={s.text ? '' : s.tech.name} width={34} height={34} draggable={false} />}
              {s.text && <span>{s.text}</span>}
            </li>
          );
        })}
      </ul>
      <div className="hinge" aria-hidden="true" />
      <figcaption>Go on, move the stickers.</figcaption>
    </figure>
  );
}
