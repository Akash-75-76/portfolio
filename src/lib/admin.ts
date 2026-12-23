/**
 * The admin panel may run in two cases only:
 * - on your laptop (npm run dev), where it edits files on disk;
 * - online in GitHub mode, where people must sign in with GitHub and have write access to the repo.
 * Local mode has no login, so it must never be reachable in production.
 */
export const adminEnabled = process.env.NODE_ENV !== 'production' || Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO);
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');
