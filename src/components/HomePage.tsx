import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Certificate, Code, Play } from '@phosphor-icons/react/dist/ssr';
import { Fragment, type CSSProperties } from 'react';
import type { Project, Site } from '@/lib/types';
import { Board, colour, MailButton, OfferGlyph, Route, SocialLinks, Stack } from './parts';
import { CopyEmail } from './CopyEmail';
import { Papers } from './Papers';
import { Picture } from './Picture';
import { Scene } from './Scene';
import { SkillMap } from './SkillMap';
import { Stickers } from './Stickers';

export function ProjectLinks({ project }: { project: Project }) {
  if (!project.demoUrl && !project.codeUrl) return null;
  return (
    <>
      {project.demoUrl && <a className="link" href={project.demoUrl} target="_blank" rel="noopener"><Play size={18} weight="fill" aria-hidden />Live demo</a>}
      {project.codeUrl && <a className="link" href={project.codeUrl} target="_blank" rel="noopener"><Code size={18} weight="bold" aria-hidden />Code</a>}
    </>
  );
}

function Featured({ project }: { project: Project }) {
  return (
    <article className="feature" style={colour(project.line)} data-see="">
      <div className="feature-text">
        <h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3>
        <p className="feature-summary">{project.summary}</p>
        <Stack items={project.stack} />
        <p className="feature-links">
          <Link className="btn btn-line btn-small" href={`/work/${project.slug}`}>Read how it works<ArrowRight size={18} weight="bold" aria-hidden /></Link>
          <ProjectLinks project={project} />
        </p>
      </div>
      <div className={project.cover ? 'feature-visual has-cover' : 'feature-visual'}>
        {project.cover
          ? <Image src={project.cover} alt={project.coverAlt} width={1520} height={820} sizes="(max-width: 900px) 100vw, 680px" />
          : project.picture !== 'none' ? <Picture name={project.picture} /> : <Route steps={project.route} />}
      </div>
    </article>
  );
}

export function HomePage({ site }: { site: Site }) {
  const { profile, pipeline, offers, about, lines, skills, projects, jobs } = site;
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);
  const papers = about.certificates.filter((c) => c.image);
  const courses = about.certificates.filter((c) => !c.image);
  return (
    <main id="main">
      <section className="hero">
        <Scene pipeline={pipeline}>
          <div className="hero-text">
            <h1>{profile.headline.split(' ').map((w, i) => <Fragment key={i}>{' '}<span className="rise"><span style={{ '--i': i } as CSSProperties}>{w}</span></span></Fragment>)}</h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="actions"><MailButton email={profile.email} /><SocialLinks profile={profile} /></div>
            {profile.availability && <p className="available"><span className="available-dot" aria-hidden="true" />{profile.availability}</p>}
          </div>
          <Board profile={profile} words={profile.boardWords} />
        </Scene>
      </section>

      <section className="band" id="offers">
        <div className="wrap">
          <h2>{offers.title}</h2>
          <div className="offers" data-see="">
            {offers.items.map((o) => (
              <article key={o.title} className={`offer offer-${o.icon}`} style={colour(o.line)}>
                <OfferGlyph icon={o.icon} />
                <div>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                  <p className="proof">{o.proof}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-tint" id="work">
        <div className="wrap">
          <h2>Work</h2>
          <div className="features">{featured.map((p) => <Featured key={p.slug} project={p} />)}</div>
          {more.length > 0 && (
            <>
              <h3 className="more-title">More projects</h3>
              <ul className="more">
                {more.map((p) => (
                  <li key={p.slug} id={p.slug} style={colour(p.line)}>
                    <h4>{p.title}</h4>
                    <p>{p.summary}</p>
                    <Stack items={p.stack} />
                    <p className="more-foot">{p.status && <span className="status">{p.status}</span>}<ProjectLinks project={p} /></p>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      <section className="band" id="experience">
        <div className="wrap">
          <h2>Experience</h2>
          <ol className="jobs">
            <li className="jobs-train" aria-hidden="true"><svg viewBox="0 0 40 74"><rect x="3" y="2" width="34" height="70" rx="15" fill="#F4F7F7" stroke="#0B1F24" strokeWidth="3" /><rect x="9" y="10" width="22" height="12" rx="5" fill="#07424D" /><rect x="9" y="28" width="22" height="12" rx="5" fill="#07424D" /><path d="M4.500 46h31v8h-31z" fill="#FFC91F" /><circle cx="12" cy="62" r="3.500" fill="#FFC91F" /><circle cx="28" cy="62" r="3.500" fill="#FFC91F" /></svg></li>
            {jobs.map((j) => (
              <li className="job" key={j.slug} style={colour(j.line)}>
                <div className="job-when"><p>{j.start} to {j.end === 'Present' ? 'now' : j.end}</p><p>{j.place}</p></div>
                <div className="job-body">
                  <h3>{j.role}</h3>
                  <p className="job-company">{j.url ? <a href={j.url} target="_blank" rel="noopener">{j.company}</a> : j.company}{j.about && `, ${j.about.charAt(0).toLowerCase()}${j.about.slice(1)}`}</p>
                  <ul className="job-points">{j.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
                  {j.storyText && <div className="story"><h4>{j.storyTitle}</h4><p>{j.storyText}</p></div>}
                  <Stack items={j.stack} label={`Technologies used at ${j.company}`} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {about.certificates.length > 0 && (
        <section className="band wall" id="certificates">
          <div className="wrap">
            <h2>{about.papersTitle}</h2>
            <Papers papers={papers} />
            {courses.map((c) => (
              <p className="cert" key={c.name}>
                <Certificate size={34} weight="fill" aria-hidden />
                <span><strong>{c.url ? <a href={c.url} target="_blank" rel="noopener">{c.name}</a> : c.name}</strong>{c.detail}</span>
              </p>
            ))}
          </div>
        </section>
      )}

      <section className="band band-tint" id="skills">
        <div className="wrap">
          <h2>Skills, and where I used them</h2>
          <p className="lead">Choose a station. A station on two lines is a skill I use in both.</p>
          <SkillMap lines={lines} skills={skills} start="github-actions" />
        </div>
      </section>

      <section className="band" id="about">
        <div className="wrap about">
          <div className="about-text">
            <h2>{about.title}</h2>
            {about.text.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
            <dl className="education">
              {about.education.map((e) => (
                <div key={e.course}><dt>{e.course}</dt><dd>{e.place}</dd><dd className="result"><strong>{e.result}</strong> {e.year}</dd></div>
              ))}
            </dl>
          </div>
          {about.stickers.length > 0 && <Stickers stickers={about.stickers} />}
        </div>
      </section>

      <section className="hero contact" id="contact">
        <div className="wrap contact-row">
          <div>
            <h2>{profile.contactTitle}</h2>
            <p className="hero-intro">{profile.contactText}</p>
            <p className="contact-mail"><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <div className="actions"><MailButton email={profile.email} /><CopyEmail email={profile.email} /><SocialLinks profile={profile} /></div>
          </div>
          <Board profile={{ name: 'Your team', boardLine: 'Akash gets on here' }} />
        </div>
        <div className="arrival" aria-hidden="true" data-see="">
          <svg viewBox="0 0 420 72">
            {[0, 124].map((x) => <g key={x}><rect x={x + 2} y="6" width="118" height="50" rx="14" fill="#F4F7F7" /><rect x={x + 2} y="38" width="118" height="9" fill="#FFC91F" />{[14, 44, 74].map((w) => <rect key={w} x={x + w} y="15" width="24" height="16" rx="6" fill="#0A505D" />)}<circle cx={x + 28} cy="60" r="9" fill="#0B1F24" /><circle cx={x + 94} cy="60" r="9" fill="#0B1F24" /></g>)}
            <path d="M262 6H346C388 6 414 32 416 56H250V18A12 12 0 0 1 262 6Z" fill="#F4F7F7" /><path d="M250 38H408L413 47H250Z" fill="#FFC91F" />
            <path d="M346 14C366 15 382 23 392 32H346Z" fill="#0A505D" /><rect x="262" y="15" width="24" height="16" rx="6" fill="#0A505D" /><rect className="door" x="300" y="13" width="28" height="42" rx="7" fill="#0A505D" />
            <circle cx="278" cy="60" r="9" fill="#0B1F24" /><circle cx="376" cy="60" r="9" fill="#0B1F24" />
          </svg>
        </div>
        <div className="platform" aria-hidden="true" />
      </section>
    </main>
  );
}
