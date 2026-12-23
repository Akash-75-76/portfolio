export type Line = { slug: string; name: string; colour: string; order: number };
export type Tech = { slug: string; name: string; icon: string | null };
export type Skill = Tech & { group: string; detail: string; proof: string; lines: string[]; order: number; usedIn: { slug: string; title: string; featured: boolean }[] };
export type PictureName = 'none' | 'release' | 'commits' | 'chat';
export type Step = { label: string; detail: string };
export type Project = {
  slug: string; title: string; featured: boolean; line: Line; summary: string; role: string; period: string; status: string;
  demoUrl: string | null; codeUrl: string | null; stack: Tech[]; cover: string | null; coverAlt: string;
  picture: PictureName; routeTitle: string; route: Step[]; problem: string; built: string[]; decisions: { choice: string; why: string }[];
  hardTitle: string; hardText: string; next: string; gallery: { image: string; caption: string }[];
};
export type Job = {
  slug: string; company: string; role: string; about: string; place: string; start: string; end: string; url: string | null;
  line: Line; bullets: string[]; storyTitle: string; storyText: string; stack: Tech[];
};
export type Profile = {
  name: string; roleLine: string; headline: string; intro: string; experience: string; availability: string; email: string;
  github: string | null; linkedin: string | null; resume: string | null; contactTitle: string; contactText: string; seoDescription: string;
};
export type StageIcon = 'commit' | 'test' | 'build' | 'deploy' | 'check' | 'live';
export type Pipeline = {
  title: string; codeFile: string; code: string; rollbackLine: string;
  stages: { name: string; status: string; icon: StageIcon; codeLine: string }[]; failStage: number; startVersion: number;
};
export type OfferIcon = 'rocket' | 'server' | 'search' | 'spark' | 'cloud' | 'shield' | 'browser';
export type Offers = { title: string; items: { title: string; text: string; proof: string; line: Line; icon: OfferIcon }[] };
export type StickerColour = 'white' | 'yellow' | 'teal' | 'purple' | 'orange';
export type About = {
  title: string; text: string;
  education: { course: string; place: string; result: string; year: string }[];
  papersTitle: string; certificates: { name: string; detail: string; image: string | null; file: string | null; url: string | null }[];
  stickers: { text: string; tech: Tech | null; colour: StickerColour }[];
};
export type Site = { profile: Profile; pipeline: Pipeline; offers: Offers; about: About; lines: Line[]; skills: Skill[]; projects: Project[]; jobs: Job[] };
