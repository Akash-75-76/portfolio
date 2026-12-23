'use client';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { Pipeline } from '@/lib/types';
import { Sky } from './Sky';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type State = { at: number; phase: 'live' | 'running' | 'failed' | 'back'; version: number; live: number };

/** Station scene: the board, the signal, and a release that travels through the pipeline. */
export function Scene({ pipeline, children }: { pipeline: Pipeline; children: ReactNode }) {
  const { stages, failStage, startVersion } = pipeline;
  const last = stages.length - 1;
  const failAt = Math.min(Math.max(failStage - 1, 0), last);
  const [s, set] = useState<State>({ at: last, phase: 'live', version: startVersion, live: startVersion });
  const [message, say] = useState(`Release ${startVersion} is live. Send the next one.`);
  const run = useRef(0);
  const live = useRef(startVersion);
  const version = useRef(startVersion);

  async function send(broken: boolean) {
    const id = ++run.current;
    const stop = () => run.current !== id;
    const step = calm() ? 0 : 900;
    const v = ++version.current;
    const old = live.current;
    const fill = (t: string) => t.replaceAll('{v}', String(v)).replaceAll('{old}', String(old));

    set({ at: -1, phase: 'live', version: v, live: old });
    await wait(60);
    for (let i = 0; i <= (broken ? failAt : last); i++) {
      if (stop()) return;
      if (i === last) live.current = v;
      set({ at: i, phase: i === last ? 'live' : 'running', version: v, live: live.current });
      say(fill(stages[i].status));
      await wait(step);
    }
    if (!broken || stop()) return;
    set({ at: failAt, phase: 'failed', version: v, live: old });
    say(`Release ${v} failed its ${stages[failAt].name.toLowerCase()}. Going back.`);
    await wait(step * 1.6);
    if (stop()) return;
    set({ at: -1, phase: 'back', version: v, live: old });
    say(`Release ${v} failed, so the server went back to release ${old} by itself. Nobody had to wake up.`);
  }

  useEffect(() => {
    if (calm()) return;
    const t = setTimeout(() => send(false), 1400);
    return () => { clearTimeout(t); run.current++; };
    // Runs once: one good release on page load, then the visitor is in control.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const red = s.phase === 'failed';
  return (
    <>
      <div className="view">
        <Sky />
        <div className="wrap hero-grid">{children}</div>
      </div>
      <div className="platform" aria-hidden="true" />
      <div className="yard">
        <div className="wrap">
          <div className="yard-head">
            <h2>{pipeline.title}</h2>
            <div className="yard-buttons">
              <button type="button" className="btn btn-light" onClick={() => send(false)}>Send a good release</button>
              <button type="button" className="btn btn-break" onClick={() => send(true)}>Send a broken one</button>
            </div>
          </div>
          <div className="track" data-phase={s.phase} style={{ '--n': stages.length, '--i': s.at } as CSSProperties}>
            <ol className="stops">
              {stages.map((stage, i) => (
                <li key={i} data-state={red && i === s.at ? 'failed' : i <= s.at ? 'done' : 'todo'}>
                  <span className="dot" />
                  <span className="stop-name">{stage.name}</span>
                  {i === last && <span className="tag">Release {s.live}</span>}
                </li>
              ))}
            </ol>
            <svg className="signal" viewBox="0 0 26 84" aria-hidden="true">
              <path d="M13 44V84" stroke="currentColor" strokeWidth="4" />
              <rect x="1" y="1" width="24" height="46" rx="12" fill="#0B1F24" />
              <circle cx="13" cy="13.5" r="7" className={red ? 'lamp-red' : 'lamp-off'} />
              <circle cx="13" cy="34" r="7" className={red ? 'lamp-off' : 'lamp-green'} />
            </svg>
            <div className="train" aria-hidden="true">
              <svg viewBox="0 0 104 44">
                <path className="train-body" d="M6 4H74C90 4 101 18 101 30V34H3V7A3 3 0 0 1 6 4Z" />
                <path d="M3 26H100.500L101 31H3Z" fill="#FFC91F" />
                <path d="M77 9C86 10.500 92 15.500 95.500 21H77Z" fill="#BFE6EC" />
                <rect x="10" y="10" width="13" height="11" rx="2" fill="#BFE6EC" />
                <rect x="27" y="10" width="13" height="11" rx="2" fill="#BFE6EC" />
                <circle cx="20" cy="37" r="5" fill="#0B1F24" /><circle cx="34" cy="37" r="5" fill="#0B1F24" />
                <circle cx="72" cy="37" r="5" fill="#0B1F24" /><circle cx="86" cy="37" r="5" fill="#0B1F24" />
                <text x="58.500" y="21" textAnchor="middle" className="train-no">{s.version}</text>
              </svg>
            </div>
          </div>
          <p className="yard-status" data-phase={s.phase} role="status">{message}</p>
        </div>
      </div>
    </>
  );
}
