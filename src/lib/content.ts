import 'server-only';
import { cache } from 'react';
import { createReader } from '@keystatic/core/reader';
import config from '../../keystatic.config';
import type { Line, Project, Site, Skill, Tech } from './types';

const reader = createReader(process.cwd(), config);

/** Reads /content once per build and joins it into one typed object for the pages. */
export const getSite = cache(async (): Promise<Site> => {
  const [profile, pipeline, offers, about, linesRaw, skillsRaw, projectsRaw, jobsRaw] = await Promise.all([
    reader.singletons.profile.readOrThrow(),
    reader.singletons.pipeline.readOrThrow(),
    reader.singletons.offers.readOrThrow(),
    reader.singletons.about.readOrThrow(),
    reader.collections.lines.all(),
    reader.collections.skills.all(),
    reader.collections.projects.all(),
    reader.collections.experience.all(),
  ]);

  const lines: Line[] = linesRaw
    .map(({ slug, entry }) => ({ slug, name: entry.name, colour: entry.colour, order: entry.order ?? 99 }))
    .sort((a, b) => a.order - b.order);
  const line = (slug: string | null) => lines.find((l) => l.slug === slug) ?? lines[0];

  const tech = new Map<string, Tech>(skillsRaw.map(({ slug, entry }) => [slug, { slug, name: entry.name, icon: entry.icon }]));
  const stack = (slugs: readonly (string | null)[]) => slugs.flatMap((s) => (s && tech.get(s)) || []);

  const projects: Project[] = projectsRaw
    .filter(({ entry }) => entry.published)
    .sort((a, b) => (a.entry.order ?? 99) - (b.entry.order ?? 99))
    .map(({ slug, entry: { published: _p, order: _o, ...e } }) => ({
      ...e,
      slug,
      line: line(e.line),
      stack: stack(e.stack),
      route: [...e.route],
      built: e.built.filter(Boolean),
      decisions: [...e.decisions],
      gallery: e.gallery.flatMap((g) => (g.image ? [{ image: g.image, caption: g.caption }] : [])),
    }));

  const skills: Skill[] = skillsRaw
    .map(({ slug, entry }) => ({
      slug,
      name: entry.name,
      icon: entry.icon,
      group: entry.group,
      detail: entry.detail,
      proof: entry.proof,
      lines: entry.lines.filter((l): l is string => Boolean(l)),
      order: entry.order ?? 99,
      usedIn: projects.filter((p) => p.stack.some((t) => t.slug === slug)).map((p) => ({ slug: p.slug, title: p.title, featured: p.featured })),
    }))
    .sort((a, b) => a.order - b.order);

  return {
    profile,
    pipeline: { title: pipeline.title, codeFile: pipeline.codeFile, code: pipeline.code, rollbackLine: pipeline.rollbackLine, stages: [...pipeline.stages], failStage: pipeline.failStage ?? pipeline.stages.length - 1, startVersion: pipeline.startVersion ?? 1 },
    offers: { title: offers.title, items: offers.items.map((i) => ({ ...i, line: line(i.line) })) },
    about: {
      title: about.title,
      text: about.text,
      education: [...about.education],
      papersTitle: about.papersTitle,
      certificates: [...about.certificates],
      stickers: about.stickers.map((s) => ({ text: s.text, colour: s.colour, tech: (s.skill && tech.get(s.skill)) || null })),
    },
    lines,
    skills,
    projects,
    jobs: jobsRaw
      .sort((a, b) => (a.entry.order ?? 99) - (b.entry.order ?? 99))
      .map(({ slug, entry: { order: _o, ...e } }) => ({ ...e, slug, line: line(e.line), bullets: e.bullets.filter(Boolean), stack: stack(e.stack) })),
  };
});
