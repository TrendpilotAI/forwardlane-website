# ForwardLane.com

Official website for ForwardLane — AI-Powered Decision Intelligence.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript
- **Deployment:** Vercel

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — Hero, Products, Social Proof, About Nathan, CTA |
| `/products` | Detailed product cards for all 4 AI products |
| `/about` | Nathan's background, ForwardLane history, timeline, enterprise clients |
| `/contact` | Contact form with product interest selector |

## Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2: GitHub Integration
1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repository
4. Vercel auto-detects Next.js — click Deploy
5. Custom domain: Add `forwardlane.com` in Project Settings → Domains

### Environment Variables
None required for the base site. Add form handling (e.g., Resend, SendGrid) by setting:
- `CONTACT_EMAIL_API_KEY` — for contact form backend

### Custom Domain
In Vercel Dashboard → Project → Settings → Domains:
1. Add `forwardlane.com`
2. Add `www.forwardlane.com`
3. Update DNS: CNAME `www` → `cname.vercel-dns.com` and A record → `76.76.21.21`

## SEO

- Unique `<title>` and `<meta description>` per page
- JSON-LD Organization schema on all pages
- OpenGraph and Twitter Card meta tags
- Semantic HTML with proper heading hierarchy
- Canonical URL set to `https://forwardlane.com`

## Products

1. **Second-Opinion** — AI medical decision support
2. **FlipMyEra** — AI ebook creation platform
3. **Trendpilot** — Real-time trend aggregation
4. **NarrativeReactor** — AI content engine at scale
