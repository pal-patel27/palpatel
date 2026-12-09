# Pal Patel: personal site 🐧

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion. Deploy-ready for Vercel.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

**All text lives in [`data/content.ts`](data/content.ts).** Search the file for `TODO` to find every placeholder:

| What | Where in `content.ts` |
| --- | --- |
| Hackathon entries | `cs.hackathons`: fill the fields, then delete `placeholder: true` |
| Songs for each artist | `nowOnRepeat`: set `song`, optionally `spotifyUrl` (`https://open.spotify.com/track/...`) to show the official Spotify embed |
| Extra fun facts | `funFacts`: edit the two `placeholder: true` entries (or delete them) |
| Fun-fact backs | `funFacts[].back` |
| Skydiving jump log | `skydiving`: jump count, first jump, and the four log stats |
| Your live domain | `site.url` (used for SEO, sitemap and social previews) |

**Placeholders never show "TODO" on the live site.** In `npm run dev` they appear with a dashed "draft" outline so you can see where they go. In production builds, placeholder hackathons and fun facts are hidden, and TODO song titles show "Track TBA".

## Theme

Colours, fonts and shadows are Tailwind theme tokens in [`app/globals.css`](app/globals.css) (the `@theme` block). Change a hex there and every `bg-accent`, `text-plum` etc. updates.

| Token | Default | Used for |
| --- | --- | --- |
| `lavender` | `#F5F0FF` | page background |
| `lilac` | `#E9E0FF` | soft surfaces |
| `primary` | `#B79CFF` | soft purple |
| `accent` | `#6B4EE6` | headings, buttons |
| `plum` | `#2A1B4D` | text |

Penguin colours are in [`components/penguins/parts.tsx`](components/penguins/parts.tsx) (`P`). The beak and feet use a small warm peach so the face reads; set `beak` to `#B79CFF` for all-purple penguins. A gallery of every mascot is at `/mascots` (not linked, not indexed).

## Pages

| Route | What |
| --- | --- |
| `/` | Framed dashboard split by a centre line: CS ↔ Business, with LinkedIn, the "Get to know me" circle (Now Playing inside) and a skydiving "let's chat" penguin on the line. The line continues down the page into the skydive: jump log, fun facts at each altitude, touchdown at 0 ft |
| `/cs` | GitHub, education, projects, hackathons, skills |
| `/business` | Count-up stats, education, experience, leadership, skills |
| anything else | Penguin 404 |

## Deploy to Vercel

1. **Put the code on GitHub.** Create an empty repo (e.g. `pal-patel-site`) on github.com, then in this folder:
   ```bash
   git add -A
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/pal-patel-site.git
   git push -u origin main
   ```
2. **Import into Vercel.** Go to https://vercel.com/new, sign in with GitHub, pick the repo and click **Deploy**. Vercel detects Next.js automatically: no settings or environment variables are needed.
3. **Set your URL.** After the first deploy you get a URL like `pal-patel-site.vercel.app`. Put it (or your custom domain) in `site.url` in `data/content.ts`, commit and push. Vercel redeploys on every push to `main`.
4. **(Optional) Custom domain.** In the Vercel project → **Settings → Domains**, add your domain and follow the DNS instructions.
5. **Check social previews.** Paste your URL into https://www.opengraph.xyz to see the purple Open Graph card.

Every pull request / branch push also gets its own preview URL on Vercel.

## Scripts

- `npm run dev`: local dev server
- `npm run build`: production build (run this before pushing to catch errors)
- `npm run start`: serve the production build
- `npm run lint`: ESLint
