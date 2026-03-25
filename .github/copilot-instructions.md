# Project Overview

This project is a SaaS platform called SocialPulse AI.

Purpose:
An AI-powered social media automation platform that discovers trending topics, generates AI posts, and schedules them to social media platforms.

Tech stack:

- Next.js 14 (App Router)
- TypeScript
- TailwindCSS
- shadcn/ui components
- React Server Components when possible

UI style:

- Modern SaaS dashboard
- Similar to Linear / Notion / Stripe dashboards
- Clean spacing and minimal UI
- Dark mode default

Component rules:

- Split UI into reusable components
- Use functional React components
- Use Tailwind for styling
- Avoid inline CSS

Structure:

/app
/dashboard
/trends
/generator
/scheduler
/analytics
/settings

/components
/ui
/dashboard
/charts
/cards

Best practices:

- Use TypeScript types
- Keep components under 200 lines
- Extract reusable UI components
- Use server actions where possible