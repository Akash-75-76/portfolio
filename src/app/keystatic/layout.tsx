import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { adminEnabled } from '@/lib/admin';
import KeystaticApp from './keystatic';

export const metadata: Metadata = { title: 'Edit site', robots: { index: false, follow: false } };

export default function Layout() {
  if (!adminEnabled) notFound();
  return <KeystaticApp />;
}
