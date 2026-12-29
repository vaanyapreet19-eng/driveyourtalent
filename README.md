# DriveYourTalent

**Discover. Develop. Drive your talent.**

DriveYourTalent is a React learning platform prototype with a production-oriented foundation. Learners can explore structured courses, open lessons, complete practice activities and track their lesson progress. Authentication and private learner data are powered by Supabase.

## Stack

- React 19 + TypeScript + Vite 7
- Supabase Auth
- Supabase PostgreSQL with Row Level Security (RLS)
- Lucide icons
- Plain CSS with responsive layouts

## Current learning library

- Technology — Coding Foundations; Digital Citizenship and AI
- English Language — English Communication
- Communication — Public Speaking Essentials
- Creative Skills — Creative Design Basics
- Business — Business and Entrepreneurship

Each course has four modules and two short lessons per module. Lessons include a learning objective, explanations, a practical activity and a reflection prompt.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
cp .env.example .env.local
```

Create a Supabase project, then put its Project URL and anon/publishable key in `.env.local`:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY
```

In the Supabase dashboard, open **SQL Editor**, paste and run `supabase/schema.sql`. Then configure Authentication:

1. Enable Email authentication.
2. Keep email confirmation enabled for real accounts.
3. For local testing, use the Supabase local development stack and its email capture tool. For hosted sign-ups to people outside your project team, arrange a custom SMTP provider with an adult project owner: Supabase’s default hosted email service is limited to pre-authorized team addresses and currently has a very low sending limit. See [Supabase custom SMTP documentation](https://supabase.com/docs/guides/auth/auth-smtp).
4. Set the local development URL and the deployed website URL in the Auth URL configuration / redirect allow list.
5. Set a suitable password policy and rate limits in Supabase Auth settings.

Start the app:

```bash
npm run dev
```

Build and type-check:

```bash
npm run typecheck
npm run build
```

## Security notes

- The browser uses only the Supabase anon/publishable key. This key is designed to be public and is not an admin credential.
- **Never** put a Supabase `service_role` key, database password or other secret in a `VITE_` variable or browser code.
- RLS is enabled for `profiles` and `lesson_progress`; policies scope access to `auth.uid()`.
- The database trigger creates a minimal profile row at registration.
- Passwords are handled by Supabase Auth; this app does not store or log raw passwords.
- Course content is bundled as public, read-only app data. Learner progress and profile rows are private.
- The app does not currently include public profiles, messaging, user-generated public content, payments or AI chat.

## Important launch checklist

This is a foundation, not a claim of completed production certification. Before inviting real users:

- Configure Supabase Auth, email confirmation, redirect URLs, custom SMTP for external users, rate limits and abuse monitoring.
- Test registration, confirmation, login, logout, session expiry, password recovery and account deletion.
- Review RLS policies with negative tests using two separate test accounts.
- Add privacy policy, terms, support contact, data export and account deletion flows.
- Complete age-appropriate privacy and consent review for the intended audience and jurisdictions. Do not collect birth dates or unnecessary personal details. If the service is offered to children, obtain qualified legal/privacy guidance on applicable consent requirements before launch.
- Add automated unit, integration and end-to-end tests, dependency scanning and accessibility checks.
- Add backups/restore procedures and error monitoring before relying on learner records.
- Do not add AI features until requests can be proxied through a server-side function with rate limits and content-safety controls. Never expose an AI API key in the client.

## Suggested next milestones

1. Automated tests for auth, navigation and progress persistence.
2. Password reset and account deletion.
3. Course editor / content management for maintainers.
4. Quiz engine and scored assessments.
5. Project submissions and Skills Passport.
6. Server-side Talent Bot tutor with age-appropriate guardrails.

## Deployment

The project can be deployed to a static hosting provider such as Vercel, Netlify or Cloudflare Pages. Add the same two `VITE_` environment variables to the hosting provider and add the production URL to Supabase's allowed redirect URLs. Do not commit `.env.local`.

## License

No license has been selected yet. Add an explicit license before accepting outside contributions or presenting the repository as open source.
