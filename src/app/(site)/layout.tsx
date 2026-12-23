import '../site.css';
import '../scenes.css';
import '../mobile.css';
import { getSite } from '@/lib/content';
import { siteUrl } from '@/lib/admin';
import { Header, StatusBar } from '@/components/parts';
import { Motion } from '@/components/Motion';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { profile, jobs, skills } = await getSite();
  const person = {
    '@context': 'https://schema.org', '@type': 'Person', name: profile.name, url: siteUrl, email: `mailto:${profile.email}`,
    jobTitle: jobs[0]?.role, worksFor: jobs[0] && { '@type': 'Organization', name: jobs[0].company },
    sameAs: [profile.github, profile.linkedin].filter(Boolean), knowsAbout: skills.map((s) => s.name),
  };
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header profile={profile} />
      {children}
      <StatusBar />
      <Motion />
      <footer className="foot"><div className="wrap"><p>{profile.name}, Pune, India</p><p>Built with Next.js. The content lives in Git and is edited through its own admin panel.</p></div></footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
    </>
  );
}
