'use client';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Flask, GitCommit, Heartbeat, Package, Pulse, RocketLaunch } from '@phosphor-icons/react';
import { highlight } from '@/lib/highlight';
import type { Pipeline as Data, StageIcon } from '@/lib/types';

const ICONS: Record<StageIcon, typeof Flask> = { commit: GitCommit, test: Flask, build: Package, deploy: RocketLaunch, check: Heartbeat, live: Pulse };
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type State = { at: number; phase: 'live' | 'running' | 'failed' | 'back'; version: number; live: number };
type Log = { id: number; kind: 'run' | 'ok' | 'bad' | 'info'; text: string };

/** The hero: a workflow file, a terminal, and the pipeline they describe. All three follow the same release. */
export function Pipeline({ data, children }: { data: Data; children: ReactNode }) {
  const { stages, failStage, startVersion } = data;
  const last = stages.length - 1;
  const failAt = Math.min(Math.max(failStage - 1, 0), last);
  const [s, set] = useState<State>({ at: last, phase: 'live', version: startVersion, live: startVersion });
  const [logs, setLogs] = useState<Log[]>([{ id: 0, kind: 'ok', text: `Release ${startVersion} is live` }]);
  const [message, say] = useState('');
  const run = useRef(0);
  const live = useRef(startVersion);
  const version = useRef(startVersion);
  const lines = useRef(1);

  const log = (kind: Log['kind'], text: string) => setLogs((l) => [...l, { id: lines.current++, kind, text }].slice(-6));

  async function send(broken: boolean) {
    const id = ++run.current;
    const stop = () => run.current !== id;
    const step = calm() ? 0 : 950;
    const v = ++version.current;
    const old = live.current;
    const fill = (t: string) => t.replaceAll('{v}', String(v)).replaceAll('{old}', String(old));

    setLogs([]);
    log('run', `git push origin main`);
    set({ at: -1, phase: 'live', version: v, live: old });
    await wait(60);
    for (let i = 0; i <= (broken ? failAt : last); i++) {
      if (stop()) return;
      if (i === last) live.current = v;
      set({ at: i, phase: i === last ? 'live' : 'running', version: v, live: live.current });
      await wait(step * 0.75);
      if (stop()) return;
      if (!(broken && i === failAt)) log('ok', fill(stages[i].status));
      await wait(step * 0.25);
    }
    if (!broken) { say(`Release ${v} is live.`); return; }
    if (stop()) return;
    set({ at: failAt, phase: 'failed', version: v, live: old });
    log('bad', `${stages[failAt].name} failed`);
    await wait(step * 1.6);
    if (stop()) return;
    set({ at: -1, phase: 'back', version: v, live: old });
    log('info', `Rolled back to release ${old}`);
    log('info', 'Nobody had to wake up');
    say(`Release ${v} failed its ${stages[failAt].name.toLowerCase()}, so the server went back to release ${old} by itself.`);
  }

  useEffect(() => {
    if (calm()) return;
    const t = setTimeout(() => send(false), 2600);
    return () => { clearTimeout(t); run.current++; };
    // Runs once: one good release on page load, then the visitor is in control.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const failed = s.phase === 'failed', back = s.phase === 'back';
  const now = back ? data.rollbackLine : s.phase === 'running' || failed ? stages[s.at]?.codeLine : '';
  return (
    <>
      <div className="wrap hero-grid">
        {children}
        <div className="desk" aria-hidden="true">
          <div className="window editor">
            <p className="window-bar"><i /><i /><i /><span>{data.codeFile}</span></p>
            <pre>{data.code.trimEnd().split('\n').map((line, i) => (
              <span key={i} className="code-line" data-now={Boolean(now) && line.includes(now) ? (failed || back ? 'bad' : 'ok') : undefined} style={{ '--i': i } as CSSProperties}>
                {highlight(line).map((t, k) => <b key={k} className={`t-${t.kind}`}>{t.text}</b>)}{'\n'}
              </span>
            ))}</pre>
          </div>
          <div className="window shell">
            <ul>{logs.map((l) => <li key={l.id} data-kind={l.kind}>{l.text}</li>)}<li className="caret" /></ul>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="jobs-card">
          <div className="jobs-head">
            <h2>{data.title}</h2>
            <div className="jobs-buttons">
              <button type="button" className="btn btn-light" onClick={() => send(false)}>Ship a good release</button>
              <button type="button" className="btn btn-break" onClick={() => send(true)}>Ship a broken one</button>
            </div>
          </div>
          <div className="wire" data-phase={s.phase} style={{ '--n': stages.length, '--at': s.at } as CSSProperties}>
            <span className="wire-fill" aria-hidden="true" />
            <span className="packet-dot" aria-hidden="true">{s.version}</span>
            <ol>
              {stages.map((stage, i) => {
                const Icon = ICONS[stage.icon];
                const state = back && i === last ? 'done' : failed && i === s.at ? 'failed' : s.phase === 'running' && i === s.at ? 'now' : i <= s.at ? 'done' : 'todo';
                return (
                  <li key={i} data-state={state}>
                    <span className="node"><Icon size={27} weight="bold" aria-hidden /></span>
                    <span className="node-name">{stage.name}</span>
                    {i === last && <span className="tag">Release {s.live}</span>}
                  </li>
                );
              })}
            </ol>
          </div>
          <p className="visually-hidden" role="status">{message}</p>
        </div>
      </div>
    </>
  );
}
