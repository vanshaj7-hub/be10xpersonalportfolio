# Deployment Guide

This portfolio is configured for [Vercel](https://vercel.com) deployment.

## Prerequisites

1. A [GitHub](https://github.com) account with this repo pushed
2. A [Vercel](https://vercel.com) account
3. A [Formspree](https://formspree.io) account (free tier) for the contact form

## Step 1: Push to GitHub

```bash
cd portfolio
git add .
git commit -m "feat: implement personal portfolio website"
git push origin main
```

## Step 2: Import to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Set the **Root Directory** to `portfolio` if the repo root is `CursorAI-Be10x`
4. Framework Preset: **Next.js** (auto-detected)

## Step 3: Environment Variables

Add these in Vercel Project Settings → Environment Variables:

| Variable | Value | Required |
|----------|-------|----------|
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.vercel.app` | Yes |
| `NEXT_PUBLIC_FORMSPREE_ID` | Your Formspree form ID | Yes (for contact form) |

## Step 4: Deploy

Click **Deploy**. Vercel will build and deploy automatically.

## Step 5: Custom Domain (Optional)

1. Vercel Project → Settings → Domains
2. Add your domain (e.g. `johndoe.dev`)
3. Update DNS records as instructed by Vercel
4. Update `NEXT_PUBLIC_SITE_URL` to your custom domain

## Verify Production Checklist

- [ ] All pages load: `/`, `/about`, `/projects`, `/skills`, `/contact`, `/resume`
- [ ] Project case studies load: `/projects/ecotrack-sustainability-dashboard`, etc.
- [ ] Contact form submits successfully
- [ ] HTTPS is active
- [ ] Run Lighthouse audit (target: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 90)

## CLI Deploy (Alternative)

```bash
npm i -g vercel
cd portfolio
vercel login
vercel --prod
```

Set environment variables via `vercel env add` or the Vercel dashboard.
