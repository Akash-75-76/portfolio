import Link from 'next/link';
import Image from 'next/image';
import { Certificate, Code, Play } from '@phosphor-icons/react/dist/ssr';
import type { Project, Site } from '@/lib/types';
import { Board, colour, MailButton, OfferGlyph, Route, SocialLinks, Stack } from './parts';
import { CopyEmail } from './CopyEmail';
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
    <article className="feature" style={colour(project.line)}>
      <div className="feature-text">
        <h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3>
        <p className="feature-summary">{project.summary}</p>
        <Stack items={project.stack} />
        <p className="feature-links">
          <Link className="link link-main" href={`/work/${project.slug}`}>Read how it works</Link>
          <ProjectLinks project={project} />
        </p>
      </div>
      <div className={project.cover ? 'feature-visual has-cover' : 'feature-visual'}>
        {project.cover
          ? <Image src={project.cover} alt={project.coverAlt} width={1520} height={820} sizes="(max-width: 900px) 100vw, 680px" />
          : <Route steps={project.route} />}
      </div>
    </article>
  );
}

export function HomePage({ site }: { site: Site }) {
  const { profile, pipeline, offers, about, lines, skills, projects, jobs } = site;
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);
  return (
    <main id="main">
      <section className="hero">
        <svg className="hills" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
          <path className="hill-far" d="M0 150L120 96L190 104L262 58L420 54L470 92L610 130L760 70L930 66L990 100L1130 48L1210 52L1290 96L1440 60V260H0Z" />
          <path className="hill-near" d="M0 214L160 168L300 196L470 142L650 138L720 176L900 206L1080 150L1270 146L1340 180L1440 164V260H0Z" />
        </svg>
        <Scene pipeline={pipeline}>
          <div className="hero-text">
            <h1>{profile.headline}</h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="actions"><MailButton email={profile.email} /><SocialLinks profile={profile} /></div>
            {profile.availability && <p className="available"><span className="available-dot" aria-hidden="true" />{profile.availability}</p>}
          </div>
          <Board profile={profile} />
        </Scene>
      </section>

      <section className="band" id="offers">
        <div className="wrap">
          <h2>{offers.title}</h2>
          <div className="offers">
            {offers.items.map((o) => (
              <article key={o.title} style={colour(o.line)}>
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
            {jobs.map((j) => (
              <li key={j.slug} style={colour(j.line)}>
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
            {about.certificates.map((c) => (
              <p className="cert" key={c.name}>
                <Certificate size={34} weight="fill" aria-hidden />
                <span><strong>{c.url ? <a href={c.url} target="_blank" rel="noopener">{c.name}</a> : c.name}</strong>{c.detail}</span>
              </p>
            ))}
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
        <div className="platform" aria-hidden="true" />
      </section>
    </main>
  );
}
