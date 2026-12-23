import { collection, config, fields, singleton } from '@keystatic/core';

/**
 * Everything on the site is edited here, at /keystatic.
 * - On your laptop: saves straight to the files in /content.
 * - Online: set the NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO variables (see README) and each
 *   save becomes a commit in your GitHub repo, which redeploys the site.
 */
const repo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO as `${string}/${string}` | undefined;

const lineField = (label: string) =>
  fields.relationship({ label, collection: 'lines', validation: { isRequired: true } });

const stackField = fields.multiRelationship({
  label: 'Technologies used',
  description: 'Pick from Skills. The logos come from there.',
  collection: 'skills',
});

const paragraph = (label: string, description?: string) =>
  fields.text({ label, description, multiline: true });

export default config({
  storage: repo ? { kind: 'github', repo } : { kind: 'local' },
  ui: {
    brand: { name: 'Akash portfolio' },
    navigation: {
      'Your work': ['projects', 'experience', 'skills'],
      'Home page': ['profile', 'pipeline', 'offers', 'about'],
      Setup: ['lines'],
    },
  },
  singletons: {
    profile: singleton({
      label: 'Profile and contact',
      path: 'content/profile',
      format: 'yaml',
      schema: {
        name: fields.text({ label: 'Name', validation: { isRequired: true } }),
        roleLine: fields.text({ label: 'What you do, in one line', description: 'Used in the browser tab, Google and link previews.' }),
        headline: fields.text({ label: 'Headline', description: 'The first sentence a recruiter reads.' }),
        intro: paragraph('Introduction'),
        experience: fields.text({ label: 'Years of experience', description: 'Shown on the first screen and above your jobs. Leave empty to hide.' }),
        availability: fields.text({ label: 'Availability', description: 'Leave empty to hide once you have a job.' }),
        email: fields.text({ label: 'Email' }),
        github: fields.url({ label: 'GitHub link' }),
        linkedin: fields.url({ label: 'LinkedIn link' }),
        resume: fields.file({ label: 'Resume (PDF)', directory: 'public/files', publicPath: '/files/' }),
        contactTitle: fields.text({ label: 'Contact section title' }),
        contactText: paragraph('Contact section text'),
        seoDescription: paragraph('Description for Google and link previews'),
      },
    }),
    pipeline: singleton({
      label: 'Release pipeline (top of page)',
      path: 'content/pipeline',
      format: 'yaml',
      schema: {
        title: fields.text({ label: 'Title' }),
        codeFile: fields.text({ label: 'File name in the editor' }),
        code: fields.text({ label: 'Code in the editor', multiline: true }),
        rollbackLine: fields.text({ label: 'Code to light up on a rollback' }),
        stages: fields.array(fields.object({
          name: fields.text({ label: 'Stage' }),
          status: fields.text({ label: 'Line in the terminal' }),
          icon: fields.select({
            label: 'Icon',
            options: [
              { label: 'Commit', value: 'commit' },
              { label: 'Test tube', value: 'test' },
              { label: 'Package', value: 'build' },
              { label: 'Rocket', value: 'deploy' },
              { label: 'Heartbeat', value: 'check' },
              { label: 'Pulse', value: 'live' },
            ],
            defaultValue: 'commit',
          }),
          codeLine: fields.text({ label: 'Code to light up', description: 'Part of the line in the file above. Can be empty.' }),
        }), {
          label: 'Stages, in order',
          itemLabel: (p) => p.fields.name.value,
        }),
        failStage: fields.integer({ label: 'Stage number where a broken release fails', defaultValue: 5 }),
        startVersion: fields.integer({ label: 'Release number that is live at the start', defaultValue: 24 }),
      },
    }),
    offers: singleton({
      label: 'What I can do for a team',
      path: 'content/offers',
      format: 'yaml',
      schema: {
        title: fields.text({ label: 'Section title' }),
        items: fields.array(
          fields.object({
            title: fields.text({ label: 'What you do' }),
            text: paragraph('Explain it simply'),
            proof: paragraph('Proof: where you have done it'),
            line: lineField('Colour'),
            icon: fields.select({
              label: 'Icon',
              options: [
                { label: 'Rocket', value: 'rocket' },
                { label: 'Server', value: 'server' },
                { label: 'Magnifying glass', value: 'search' },
                { label: 'Spark (AI)', value: 'spark' },
                { label: 'Cloud', value: 'cloud' },
                { label: 'Shield', value: 'shield' },
                { label: 'Browser', value: 'browser' },
              ],
              defaultValue: 'rocket',
            }),
          }),
          { label: 'Items', itemLabel: (p) => p.fields.title.value },
        ),
      },
    }),
    about: singleton({
      label: 'About, education, certificates, stickers',
      path: 'content/about',
      format: 'yaml',
      schema: {
        title: fields.text({ label: 'Section title' }),
        text: paragraph('About you'),
        education: fields.array(
          fields.object({
            course: fields.text({ label: 'Course' }),
            place: fields.text({ label: 'College or school' }),
            result: fields.text({ label: 'Result' }),
            year: fields.text({ label: 'Year' }),
          }),
          { label: 'Education', itemLabel: (p) => p.fields.course.value },
        ),
        papersTitle: fields.text({ label: 'Certificates section title' }),
        certificates: fields.array(
          fields.object({
            name: fields.text({ label: 'Name' }),
            detail: fields.text({ label: 'Who gave it, and when' }),
            image: fields.image({ label: 'Picture of it', description: 'Shown on the page. Leave empty to show only the name.', directory: 'public/images/about', publicPath: '/images/about/' }),
            file: fields.file({ label: 'PDF', directory: 'public/files', publicPath: '/files/' }),
            url: fields.url({ label: 'Verification link' }),
          }),
          { label: 'Certificates and letters', itemLabel: (p) => p.fields.name.value },
        ),
        stickers: fields.array(
          fields.object({
            text: fields.text({ label: 'Text (leave empty for a logo only)' }),
            skill: fields.relationship({ label: 'Logo', collection: 'skills' }),
            colour: fields.select({
              label: 'Colour',
              options: [
                { label: 'White', value: 'white' },
                { label: 'Yellow', value: 'yellow' },
                { label: 'Teal', value: 'teal' },
                { label: 'Purple', value: 'purple' },
                { label: 'Orange', value: 'orange' },
              ],
              defaultValue: 'white',
            }),
          }),
          { label: 'Laptop stickers', itemLabel: (p) => p.fields.text.value || p.fields.skill.value || 'Sticker' },
        ),
      },
    }),
  },
  collections: {
    projects: collection({
      label: 'Projects',
      path: 'content/projects/*',
      slugField: 'title',
      format: 'yaml',
      columns: ['title', 'order'],
      schema: {
        title: fields.slug({ name: { label: 'Project name' } }),
        published: fields.checkbox({ label: 'Show on the site', defaultValue: true }),
        featured: fields.checkbox({ label: 'Featured (large, with its own page)', defaultValue: false }),
        order: fields.integer({ label: 'Order (1 comes first)', defaultValue: 10 }),
        line: lineField('Main area (sets the colour)'),
        summary: paragraph('Summary', 'One or two sentences anyone can understand.'),
        role: fields.text({ label: 'Your part' }),
        period: fields.text({ label: 'When' }),
        status: fields.text({ label: 'Status note', description: 'For example "Demo coming soon". Leave empty to hide.' }),
        demoUrl: fields.url({ label: 'Live demo link', description: 'Add this once it is deployed. The button appears by itself.' }),
        codeUrl: fields.url({ label: 'Code link' }),
        stack: stackField,
        cover: fields.image({ label: 'Main screenshot', directory: 'public/images/projects', publicPath: '/images/projects/' }),
        coverAlt: fields.text({ label: 'Describe the screenshot' }),
        picture: fields.select({
          label: 'Moving picture',
          description: 'Used when there is no screenshot.',
          options: [
            { label: 'None (show the steps)', value: 'none' },
            { label: 'Release going to a server', value: 'release' },
            { label: 'Commits going to storage', value: 'commits' },
            { label: 'Chat between two phones', value: 'chat' },
          ],
          defaultValue: 'none',
        }),
        routeTitle: fields.text({ label: 'Diagram title' }),
        route: fields.array(fields.object({ label: fields.text({ label: 'Step' }), detail: fields.text({ label: 'What happens' }) }), {
          label: 'Diagram: how it works, step by step',
          itemLabel: (p) => p.fields.label.value,
        }),
        problem: paragraph('The problem'),
        built: fields.array(fields.text({ label: 'Point', multiline: true }), { label: 'What I built', itemLabel: (p) => p.value }),
        decisions: fields.array(fields.object({ choice: fields.text({ label: 'Decision' }), why: paragraph('Why') }), {
          label: 'Decisions and why',
          itemLabel: (p) => p.fields.choice.value,
        }),
        hardTitle: fields.text({ label: 'Hard part: title' }),
        hardText: paragraph('Hard part: what broke and how you fixed it'),
        next: paragraph('What I would improve next'),
        gallery: fields.array(
          fields.object({
            image: fields.image({ label: 'Image', directory: 'public/images/projects', publicPath: '/images/projects/' }),
            caption: fields.text({ label: 'Caption' }),
          }),
          { label: 'More screenshots', itemLabel: (p) => p.fields.caption.value },
        ),
      },
    }),
    experience: collection({
      label: 'Experience',
      path: 'content/experience/*',
      slugField: 'company',
      format: 'yaml',
      columns: ['company', 'order'],
      schema: {
        company: fields.slug({ name: { label: 'Company' } }),
        order: fields.integer({ label: 'Order (1 comes first)', defaultValue: 1 }),
        role: fields.text({ label: 'Job title' }),
        about: fields.text({ label: 'What the company does' }),
        place: fields.text({ label: 'Place' }),
        start: fields.text({ label: 'Started' }),
        end: fields.text({ label: 'Ended (or Present)' }),
        url: fields.url({ label: 'Company website' }),
        line: lineField('Colour'),
        bullets: fields.array(fields.text({ label: 'Point', multiline: true }), { label: 'What you did', itemLabel: (p) => p.value }),
        storyTitle: fields.text({ label: 'Story: title', description: 'One problem you solved there.' }),
        storyText: paragraph('Story: what happened'),
        stack: stackField,
      },
    }),
    skills: collection({
      label: 'Skills (map and toolbox)',
      path: 'content/skills/*',
      slugField: 'name',
      format: 'yaml',
      columns: ['name', 'order'],
      schema: {
        name: fields.slug({ name: { label: 'Skill' } }),
        icon: fields.image({ label: 'Logo (SVG or PNG)', directory: 'public/images/skills', publicPath: '/images/skills/' }),
        detail: fields.text({ label: 'What exactly', description: 'For example "EC2, Lambda, S3"' }),
        proof: paragraph('Where you have used it'),
        lines: fields.multiRelationship({ label: 'Lines on the map', description: 'A skill can be on two lines. With none, it goes to the toolbox.', collection: 'lines' }),
        group: fields.select({
          label: 'Toolbox group',
          description: 'For skills that are not on the map.',
          options: ['Languages', 'Frontend', 'Backend', 'Databases', 'AI', 'Tools'].map((g) => ({ label: g, value: g })),
          defaultValue: 'Tools',
        }),
        order: fields.integer({ label: 'Position', defaultValue: 50 }),
      },
    }),
    lines: collection({
      label: 'Skill areas (map lines)',
      path: 'content/lines/*',
      slugField: 'name',
      format: 'yaml',
      schema: {
        name: fields.slug({ name: { label: 'Area' } }),
        colour: fields.text({ label: 'Colour (like #6A2C91)', validation: { pattern: { regex: /^#[0-9a-fA-F]{6}$/, message: 'Use a colour like #6A2C91' } } }),
        order: fields.integer({ label: 'Order (top line first)', defaultValue: 1 }),
      },
    }),
  },
});
