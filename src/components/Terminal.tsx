'use client';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import type { Site } from '@/lib/types';

type Entry = { id: number; command: string; answer: ReactNode };
const QUICK = ['whoami', 'projects', 'experience', 'skills', 'hire akash'];

/** A small terminal that answers from the same content as the page. */
export function Terminal({ site }: { site: Site }) {
  const { profile, projects, jobs, skills, lines, about } = site;
  const [entries, add] = useState<Entry[]>([]);
  const [text, type] = useState('');
  const screen = useRef<HTMLDivElement>(null);
  const n = useRef(0);
  const past = useRef<string[]>([]);
  const at = useRef(0);

  const list = (rows: [string, ReactNode][]) => <dl>{rows.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>;
  const mail = <a href={`mailto:${profile.email}`}>{profile.email}</a>;
  const answers: Record<string, () => ReactNode> = {
    help: () => list([['whoami', 'Who I am'], ['projects', 'What I have built'], ['experience', 'Where I have worked'], ['skills', 'What I work with'], ['certificates', 'What I have earned'], ['resume', 'Open my resume'], ['contact', 'How to reach me'], ['clear', 'Clean the screen']]),
    whoami: () => <>{profile.name}. {profile.intro} {profile.experience && `${profile.experience}.`} {profile.availability}</>,
    projects: () => list(projects.slice(0, 8).map((p) => [p.slug, p.featured ? <a href={`/work/${p.slug}`}>{p.title}</a> : p.title])),
    experience: () => list(jobs.map((j) => [`${j.start} to ${j.end === 'Present' ? 'now' : j.end}`, `${j.role}, ${j.company}`])),
    skills: () => list(lines.map((l) => [l.name, skills.filter((s) => s.lines.includes(l.slug)).map((s) => s.name).join(', ')])),
    certificates: () => list(about.certificates.map((c) => [c.name, c.detail])),
    contact: () => <>Email {mail}. It is the fastest way to reach me.</>,
    resume: () => profile.resume ? <><a href={profile.resume} target="_blank" rel="noopener">Open my resume</a> (PDF)</> : 'Ask me for it by email.',
    'hire akash': () => <>Good choice. Next step: {mail}</>,
  };
  const same: Record<string, string> = { ls: 'projects', 'ls work': 'projects', work: 'projects', about: 'whoami', email: 'contact', cv: 'resume', certs: 'certificates', 'git log': 'experience', '?': 'help', hire: 'hire akash', 'sudo hire akash': 'hire akash' };

  function run(raw: string) {
    const command = raw.trim();
    if (!command) return;
    past.current.push(command); at.current = past.current.length;
    const key = command.toLowerCase().replace(/\s+/g, ' ');
    if (key === 'clear') { add([]); return; }
    const answer = (answers[key] ?? answers[same[key]])?.() ?? <>I do not know {command}. Type help to see what I can answer.</>;
    add((e) => [...e, { id: n.current++, command, answer }].slice(-12));
  }
  const submit = (e: FormEvent) => { e.preventDefault(); run(text); type(''); };
  // Answers one question by itself when the visitor arrives, to show how it works.
  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); if (!past.current.length) run('whoami'); } }, { threshold: 0.4 });
    o.observe(el);
    return () => o.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { if (entries.length) screen.current?.scrollTo({ top: screen.current.scrollHeight }); }, [entries]);

  return (
    <div className="window terminal">
      <p className="window-bar" aria-hidden="true"><i /><i /><i /><span>contact.sh</span></p>
      <div className="terminal-screen" ref={screen} role="log" aria-label="Terminal output" tabIndex={0}>
        <p className="terminal-hello">Ask me anything here. Type a command, or press one below.</p>
        {entries.map((e) => <div key={e.id}><p className="terminal-ask">{e.command}</p><div className="terminal-answer">{e.answer}</div></div>)}
      </div>
      <form onSubmit={submit}>
        <label htmlFor="terminal-in" className="visually-hidden">Command</label>
        <input
          id="terminal-in" value={text} onChange={(e) => type(e.target.value)} placeholder="help" autoComplete="off" autoCapitalize="none" spellCheck={false}
          onKeyDown={(e) => {
            if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
            e.preventDefault();
            at.current = Math.min(past.current.length, Math.max(0, at.current + (e.key === 'ArrowUp' ? -1 : 1)));
            type(past.current[at.current] ?? '');
          }}
        />
      </form>
      <p className="terminal-quick">{QUICK.map((q) => <button key={q} type="button" onClick={() => run(q)}>{q}</button>)}</p>
    </div>
  );
}
