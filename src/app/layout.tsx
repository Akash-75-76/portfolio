import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { getSite } from '@/lib/content';
import { siteUrl } from '@/lib/admin';

const latin = localFont({ src: '../fonts/anek-latin.woff2', variable: '--font-latin', weight: '100 800', declarations: [{ prop: 'font-stretch', value: '75% 125%' }], display: 'swap' });

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getSite();
  const title = `${profile.name}: ${profile.boardLine}`;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s | ${profile.name}` },
    description: profile.seoDescription,
    openGraph: { type: 'website', title, description: profile.seoDescription, siteName: profile.name },
    twitter: { card: 'summary_large_image' },
  };
}

export const viewport: Viewport = { themeColor: '#07424D' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={latin.variable}><body>{children}</body></html>;
}
