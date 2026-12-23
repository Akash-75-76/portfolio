import Link from 'next/link';
import Image from 'next/image';
import type { Project } from '@/lib/types';
import { colour, Route, Stack } from './parts';
import { Picture } from './Picture';
import { ProjectLinks } from './HomePage';

export function ProjectPage({ project: p, following }: { project: Project; following: Project | null }) {
  return (
    <main id="main" style={colour(p.line)}>
      <section className="case-head">
        <div className={p.picture !== 'none' ? 'wrap case-top' : 'wrap'}><div>
          <Link className="back" href="/#work">All work</Link>
          <h1>{p.title}</h1>
          <p className="case-summary">{p.summary}</p>
          <dl className="case-facts">
            {p.role && <div><dt>My part</dt><dd>{p.role}</dd></div>}
            {p.period && <div><dt>When</dt><dd>{p.period}</dd></div>}
            {p.status && <div><dt>Status</dt><dd>{p.status}</dd></div>}
          </dl>
          <p className="case-links"><ProjectLinks project={p} /></p>
        </div>{p.picture !== 'none' && <Picture name={p.picture} />}</div>
      </section>
      {p.route.length > 0 && (
        <section className="case-route" data-see=""><div className="wrap"><h2>{p.routeTitle}</h2><Route steps={p.route} /></div></section>
      )}
      <div className="wrap case-body">
        {p.problem && <section><h2>The problem</h2><div><p>{p.problem}</p></div></section>}
        {p.built.length > 0 && <section><h2>What I built</h2><div><ul className="job-points">{p.built.map((b, i) => <li key={i}>{b}</li>)}</ul><Stack items={p.stack} /></div></section>}
        {p.cover && <figure className="shot"><Image src={p.cover} alt={p.coverAlt} width={1520} height={820} sizes="(max-width: 1200px) 100vw, 1160px" /></figure>}
        {p.decisions.length > 0 && <section><h2>Decisions, and why</h2><dl className="decisions">{p.decisions.map((d) => <div key={d.choice}><dt>{d.choice}</dt><dd>{d.why}</dd></div>)}</dl></section>}
        {p.hardText && <section><h2>The hard part</h2><div className="story"><h3>{p.hardTitle}</h3><p>{p.hardText}</p></div></section>}
        {p.gallery.map((g) => <figure className="shot" key={g.image}><Image src={g.image} alt={g.caption} width={1520} height={1080} sizes="(max-width: 1200px) 100vw, 1160px" /><figcaption>{g.caption}</figcaption></figure>)}
        {p.next && <section><h2>What I would improve next</h2><div><p>{p.next}</p></div></section>}
      </div>
      {following && (
        <Link className="following" href={`/work/${following.slug}`} style={colour(following.line)}>
          <span className="wrap"><span>Next project</span><strong>{following.title}</strong></span>
        </Link>
      )}
    </main>
  );
}
