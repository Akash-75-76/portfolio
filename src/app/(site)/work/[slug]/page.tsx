import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getSite } from '@/lib/content';
import { ProjectPage } from '@/components/ProjectPage';

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };

const featured = async () => (await getSite()).projects.filter((p) => p.featured);

export async function generateStaticParams() {
  return (await featured()).map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = (await featured()).find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary, openGraph: { title: p.title, description: p.summary } } : {};
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const all = await featured();
  const i = all.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  return <ProjectPage project={all[i]} following={all.length > 1 ? all[(i + 1) % all.length] : null} />;
}
