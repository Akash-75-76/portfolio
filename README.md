# Akash Deshmukh: portfolio

My portfolio, with its own admin panel. Built with Next.js, TypeScript and Keystatic.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

- Site: http://localhost:3000
- Admin panel: http://127.0.0.1:3000/keystatic

## Change the content

Open the admin panel, edit, and press **Save**. You do not need to touch the code.

| I want to | Go to |
|---|---|
| Add a demo link after deploying a project | Projects, open the project, **Live demo link**. The button appears by itself. Clear the "Demo coming soon" note too. |
| Add a new project | Projects, **Add**. Tick **Featured** to give it its own page. |
| Hide a project | Projects, untick **Show on the site** |
| Add a skill | Skills (map and toolbox). Choose its lines and it gets a place on the map. With no line, it goes to the toolbox. |
| Add a job | Experience, **Add** |
| Add a certificate or letter | About, **Certificates and letters**. Add a picture and the PDF. |
| Change the code file or pipeline in the hero | Release pipeline (top of page) |
| Give a project a moving picture | Projects, open the project, **Moving picture** |
| Change the resume | Profile and contact, **Resume (PDF)** |
| Change headline, years of experience, email or availability | Profile and contact |

Then put it online:

```bash
git add .
git commit -m "Update content"
git push
```

## Put it online (Vercel)

1. Push this folder to a new GitHub repository.
2. On vercel.com choose **Add New, Project** and import the repository. No settings are needed.
3. Every push to `main` now updates the site.

If you use your own domain, add it in Vercel and set `NEXT_PUBLIC_SITE_URL` to it.

## Edit from anywhere (optional)

The online admin panel is off by default, because the laptop version has no login. In GitHub mode, only people who can write to the repository can sign in, and every save becomes a commit.

1. Create a file named `.env` with `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO=Akash-75-76/<repository name>`.
2. Run `npm run dev`, open http://127.0.0.1:3000/keystatic and follow the steps to create the GitHub App. When it asks for the deployed URL, enter your live address. The other values are written to `.env` for you.
3. Install the app on this repository only.
4. Copy all the values from `.env` to Vercel, **Settings, Environment Variables**, and redeploy.
5. Open `/keystatic` on your live site and sign in with GitHub.

Never commit `.env`. It is already in `.gitignore`.

## How it is organised

```
content/              all text, as small YAML files (written by the admin panel)
public/               images, skill logos, resume
keystatic.config.ts   the fields shown in the admin panel
src/lib/content.ts    reads /content into one typed object
src/components/       the page parts (pipeline, skill map, terminal, stickers)
src/app/              routes, styles, share image, sitemap, health check
.github/workflows/    builds, checks types and runs a health check on every push
```
