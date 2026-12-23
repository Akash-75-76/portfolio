'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

const CELLS = 16;

/** The split-flap row on the station board. It turns to the next line every few seconds. */
export function Flap({ words }: { words: string[] }) {
  const [at, turn] = useState(0);
  const hold = useRef(false);
  useEffect(() => {
    if (words.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => { if (!hold.current && !document.hidden && scrollY < innerHeight) turn((n) => (n + 1) % words.length); }, 3200);
    return () => clearInterval(t);
  }, [words.length]);
  if (!words.length) return null;

  const word = words[at].toUpperCase().slice(0, CELLS);
  const pad = Math.floor((CELLS - word.length) / 2);
  const cells = Array.from({ length: CELLS }, (_, i) => word[i - pad] ?? ' ');
  return (
    <span className="flap" onPointerEnter={() => { hold.current = true; }} onPointerLeave={() => { hold.current = false; }}>
      <span className="visually-hidden">{words.join(', ')}</span>
      {cells.map((c, i) => <span className="flap-cell" aria-hidden="true" key={i}><b key={at} style={{ '--i': i } as CSSProperties}>{c}</b></span>)}
    </span>
  );
}
