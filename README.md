# Syed Muhammad Saleh — Developer Portfolio

Personal portfolio built with Next.js 16 (App Router) and TinaCMS.

## Stack

- **Framework**: Next.js 16 / React 19 / TypeScript
- **Styling**: Tailwind CSS v4
- **CMS**: TinaCMS (content stored as Markdown/MDX/JSON in `content/`, queried through Tina Cloud)
- **AI Assistant**: Vercel AI SDK + Groq (`/api/chat`)

## Content model

Content is managed in `content/` and edited through TinaCMS at `/admin/index.html`:

| Tina collection | Folder | Used by |
| --- | --- | --- |
| `work` (Works & Case Studies) | `content/works/*.mdx` | `/works`, `/works/[slug]` |
| `experience` (Experience & Roles) | `content/experience/*.md` | `/about` |
| `hobby` (Fun & Hobbies) | `content/fun/*.md` | `/fun` |
| `profile` (About & Profile) | `content/profile/main.json` | `/`, `/about`, `/api/chat` |

All pages fetch content through the generated Tina client (`tina/__generated__/client.ts`) via `src/lib/tina.ts`. Rich-text fields are rendered with `TinaMarkdown` through `src/components/TinaRichText.tsx`.

> `tina/tina-lock.json` must be committed and pushed to GitHub whenever `tina/config.ts` changes — Tina Cloud indexes the schema from that file. Run `npm run dev` (or `npx tinacms dev --no-server --noWatch`) locally to regenerate it.

## Environment variables

Copy `.env.example` to `.env.local` (values come from the Tina Cloud dashboard):

```bash
NEXT_PUBLIC_TINA_CLIENT_ID=   # Tina Cloud project client ID
TINA_TOKEN=                   # Tina Cloud read-only token
GITHUB_BRANCH=main            # Branch Tina Cloud reads content from
REVALIDATE_SECRET=            # Shared secret for /api/revalidate
```

Set the same variables in your hosting provider (e.g. Vercel).

## Revalidation

Content pages (`/`, `/about`, `/works`, `/works/[slug]`, `/fun`) use ISR with `revalidate = 60`, so changes in Tina Cloud are picked up within 60 seconds without a redeploy.

For immediate refresh, call the on-demand revalidation endpoint:

```bash
# Revalidate every content route
curl -X POST "https://your-domain.com/api/revalidate" \
  -H "x-revalidate-secret: $REVALIDATE_SECRET"

# Or a single path
curl -X POST "https://your-domain.com/api/revalidate?path=/works" \
  -H "x-revalidate-secret: $REVALIDATE_SECRET"
```

`GET` requests with `?secret=...` are also accepted.

## Development

```bash
npm install
npm run dev     # starts TinaCMS local GraphQL server + Next.js dev server
npm run build   # builds TinaCMS admin/client then the Next.js app
npm run lint
```

- Site: http://localhost:3000
- TinaCMS admin: http://localhost:3000/admin/index.html (local edits write directly to `content/`)

## Deployment notes

- Push to GitHub `main` so Tina Cloud re-indexes the schema/content.
- Vercel builds run `tinacms build && next build`, which validates the local schema against Tina Cloud; the pushed `tina/tina-lock.json` must match the Tina Cloud schema.
- Make sure `REVALIDATE_SECRET` is set in production if you want to use `/api/revalidate`.
