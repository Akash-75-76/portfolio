import Link from 'next/link';
import { Browser, Cloud, DownloadSimple, EnvelopeSimple, GitBranch, GithubLogo, LinkedinLogo, List, MagnifyingGlass, RocketLaunch, HardDrives, ShieldCheck, Sparkle } from '@phosphor-icons/react/dist/ssr';
import type { CSSProperties } from 'react';
import type { Line, OfferIcon, Profile, Step, Tech } from '@/lib/types';

export const colour = (line: Line) => ({ '--c': line.colour }) as CSSProperties;

const OFFER_ICONS = { rocket: RocketLaunch, server: HardDrives, search: MagnifyingGlass, spark: Sparkle, cloud: Cloud, shield: ShieldCheck, browser: Browser };
export function OfferGlyph({ icon }: { icon: OfferIcon }) {
  const Icon = OFFER_ICONS[icon];
  return <span className="roundel" aria-hidden="true"><Icon size={30} weight="fill" /></span>;
}

export function Stack({ items, label = 'Built with' }: { items: Tech[]; label?: string }) {
  if (!items.length) return null;
  return (
    <ul className="stack" aria-label={label}>
      {items.map((t) => (
        <li key={t.slug}>{t.icon && <span className="logo"><img src={t.icon} alt="" width={18} height={18} loading="lazy" /></span>}{t.name}</li>
      ))}
    </ul>
  );
}

/** A process drawn as connected steps. `short` hides the explanations. */
export function Route({ steps, short = false }: { steps: Step[]; short?: boolean }) {
  return (
    <ol className={short ? 'route route-short' : 'route'} style={{ '--n': steps.length } as CSSProperties}>
      {steps.map((s, i) => <li key={i} style={{ '--k': i } as CSSProperties}><strong>{s.label}</strong>{!short && <span>{s.detail}</span>}</li>)}
    </ol>
  );
}

/** Sections shown as open files. The word before the dot is what a visitor needs. */
const NAV = [['work', 'ts'], ['experience', 'log'], ['certificates', 'pdf'], ['skills', 'json'], ['about', 'md'], ['contact', 'sh']];
const Tabs = () => NAV.map(([name, end]) => <Link key={name} href={`/#${name}`} data-tab={name}>{name}<i>.{end}</i></Link>);

export function Header({ profile }: { profile: Profile }) {
  return (
    <header className="top">
      <div className="wrap top-row">
        <Link href="/" className="top-name">{profile.name}</Link>
        <nav className="top-nav" aria-label="Main"><Tabs /></nav>
        {profile.resume && <a className="btn btn-main btn-small" href={profile.resume} target="_blank" rel="noopener"><DownloadSimple size={18} weight="bold" aria-hidden />Resume</a>}
        <details className="menu">
          <summary aria-label="Menu"><List size={26} aria-hidden /></summary>
          <nav aria-label="Main"><Tabs /></nav>
        </details>
      </div>
    </header>
  );
}

export function SocialLinks({ profile }: { profile: Profile }) {
  return (
    <>
      {profile.github && <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener"><GithubLogo size={20} weight="fill" aria-hidden />GitHub</a>}
      {profile.linkedin && <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener"><LinkedinLogo size={20} weight="fill" aria-hidden />LinkedIn</a>}
    </>
  );
}

export function MailButton({ email }: { email: string }) {
  return <a className="btn btn-main" href={`mailto:${email}`}><EnvelopeSimple size={20} weight="fill" aria-hidden />Email me</a>;
}

/** Like the bar at the bottom of an editor: the open file, and how far down the page you are. */
export function StatusBar() {
  return (
    <div className="status-bar" aria-hidden="true"><GitBranch size={17} weight="bold" /><span>main</span><span data-file="">akash.ts</span><span data-percent="">0%</span></div>
  );
}
