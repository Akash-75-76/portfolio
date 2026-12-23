'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { layoutMap } from '@/lib/map';
import type { Line, Skill } from '@/lib/types';

function Evidence({ skill, lines }: { skill: Skill; lines: Line[] }) {
  return (
    <div className="evidence">
      {skill.icon && <span className="logo logo-lg"><img src={skill.icon} alt="" width={34} height={34} /></span>}
      <div>
        <h3>{skill.name}</h3>
        {skill.detail && <p className="evidence-detail">{skill.detail}</p>}
        {skill.proof && <p>{skill.proof}</p>}
        {skill.usedIn.length > 0 && (
          <p className="evidence-links">
            See it in{' '}
            {skill.usedIn.map((p, i) => (
              <span key={p.slug}>{i > 0 && ', '}<Link href={p.featured ? `/work/${p.slug}` : `/#${p.slug}`}>{p.title}</Link></span>
            ))}
          </p>
        )}
        <ul className="evidence-lines">
          {lines.filter((l) => skill.lines.includes(l.slug)).map((l) => <li key={l.slug} style={{ '--c': l.colour } as React.CSSProperties}>{l.name}</li>)}
        </ul>
      </div>
    </div>
  );
}

/** Every skill that is not on the map, by group. */
function Toolbox({ skills }: { skills: Skill[] }) {
  const groups = [...new Set(skills.map((s) => s.group))].sort((a, b) => GROUPS.indexOf(a) - GROUPS.indexOf(b));
  if (!skills.length) return null;
  return (
    <div className="toolbox">
      <h3>Also in my toolbox</h3>
      <dl>
        {groups.map((g) => (
          <div key={g} className="tools" data-see="">
            <dt>{g}</dt>
            <dd><ul>{skills.filter((s) => s.group === g).map((s, i) => (
              <li key={s.slug} style={{ '--i': i } as React.CSSProperties}>
                {s.icon && <span className="logo"><img src={s.icon} alt="" width={18} height={18} loading="lazy" /></span>}
                <span><strong>{s.name}</strong>{s.detail && <small>{s.detail}</small>}</span>
              </li>
            ))}</ul></dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
const GROUPS = ['Languages', 'Backend', 'Databases', 'AI', 'Frontend', 'Tools'];

export function SkillMap({ lines, skills, start }: { lines: Line[]; skills: Skill[]; start: string }) {
  const map = useMemo(() => layoutMap(lines, skills), [lines, skills]);
  const shown = skills.filter((s) => s.lines.length > 0);
  const [slug, pick] = useState(shown.some((s) => s.slug === start) ? start : shown[0]?.slug);
  const selected = shown.find((s) => s.slug === slug);
  if (!selected) return null;

  return (
    <>
      <div className={map.panel ? 'map-wide map-inset' : 'map-wide'}>
        <div className="scroll">
          <svg className="map" viewBox={`0 0 ${map.width} ${map.height}`} style={{ minWidth: map.width * 0.78 }} data-see="" data-loop="" role="group" aria-label="Map of my skills. Choose a station to see where I used it.">
            {map.lines.map(({ line, d }) => <path key={line.slug} d={d} pathLength={1} className="rail" style={{ stroke: line.colour }} />)}
            {map.lines.map(({ line, d }, i) => (
              <g key={line.slug} className="metro" style={{ offsetPath: `path('${d}')`, '--i': i } as React.CSSProperties}><rect x="-19" y="-9" width="38" height="18" rx="9" /><path d="M-11 0h5M-3 0h5M5 0h5" /></g>
            ))}
            {map.lines.map(({ line, y }) => {
              const w = line.name.length * 8.6 + 26;
              return (
                <g key={line.slug} transform={`translate(50 ${y - 72})`}>
                  <rect width={w} height="30" rx="15" fill={line.colour} />
                  <text x={w / 2} y="20.500" textAnchor="middle" className="line-name">{line.name}</text>
                </g>
              );
            })}
            {map.stations.map(({ skill, x, ys, colours }) => {
              const y = ys[0], far = ys[ys.length - 1], swap = ys.length > 1, on = skill.slug === slug;
              return (
                <g
                  key={skill.slug} className="station" style={{ '--x': Math.round((x / map.width) * 100) / 100 } as React.CSSProperties} data-on={on} role="button" tabIndex={0} aria-pressed={on} aria-label={skill.name}
                  onClick={() => pick(skill.slug)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(skill.slug); } }}
                >
                  {swap && <path d={`M${x} ${y}V${far}`} className="swap-edge" />}
                  {swap && <path d={`M${x} ${y}V${far}`} className="swap" />}
                  {swap && <circle cx={x} cy={far} r="7" fill={colours[colours.length - 1]} />}
                  <circle cx={x} cy={y} r="25" className="ring" style={{ stroke: swap ? undefined : colours[0] }} />
                  {skill.icon ? <image href={skill.icon} x={x - 14} y={y - 14} width="28" height="28" /> : <text x={x} y={y + 5} textAnchor="middle" className="initial">{skill.name[0]}</text>}
                  <text x={x} y={swap ? y - 36 : y + 46} textAnchor="middle" className="station-name">{skill.name}</text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="map-panel" aria-live="polite" style={map.panel ? { left: `${map.panel.left}%`, top: `${map.panel.top}%` } : undefined}>
          <Evidence skill={selected} lines={lines} />
        </div>
      </div>

      <div className="map-narrow">
        {map.lines.map(({ line }) => {
          const here = shown.filter((s) => s.lines.includes(line.slug));
          return (
            <section key={line.slug} className="strip" style={{ '--c': line.colour } as React.CSSProperties}>
              <h3>{line.name}</h3>
              <div className="strip-stops">
                {here.map((s) => (
                  <button key={s.slug} type="button" aria-pressed={s.slug === slug} onClick={() => pick(s.slug)}>
                    {s.icon && <img src={s.icon} alt="" width={22} height={22} />}{s.name}
                  </button>
                ))}
              </div>
              {selected.lines[0] === line.slug && <div aria-live="polite"><Evidence skill={selected} lines={lines} /></div>}
            </section>
          );
        })}
      </div>
      <Toolbox skills={skills.filter((s) => s.lines.length === 0)} />
    </>
  );
}
