import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { getSite } from '@/lib/content';
import { siteUrl } from '@/lib/admin';

const display = localFont({ src: '../fonts/red-hat-display.woff2', variable: '--font-display', weight: '300 900', display: 'swap' });
const text = localFont({ src: '../fonts/red-hat-text.woff2', variable: '--font-text', weight: '300 700', display: 'swap' });
const mono = localFont({ src: '../fonts/red-hat-mono.woff2', variable: '--font-mono', weight: '300 700', display: 'swap' });

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getSite();
  const title = `${profile.name}: ${profile.roleLine}`;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s | ${profile.name}` },
    description: profile.seoDescription,
    openGraph: { type: 'website', title, description: profile.seoDescription, siteName: profile.name },
    twitter: { card: 'summary_large_image' },
  };
}

export const viewport: Viewport = { themeColor: '#15122E' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}><body>{children}</body></html>;
}
