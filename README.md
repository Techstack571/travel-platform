# TripGo

TripGo is a responsive travel discovery and booking-flow demo built with Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, and Supabase. Flight and hotel inventory is sample data; bookings are pending demo records only. The app does not reserve travel or take payments.

## Run locally

1. Install Node.js 22 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and provide your Supabase project URL and publishable key. Supabase is optional for browsing; authentication and saved demo bookings need it.
4. Follow [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) to set up the existing destinations read access and optional demo bookings table.
5. Run `npm run dev` and open http://localhost:3000.

## Commands

- `npm run dev` starts the development server.
- `npm run lint` runs ESLint.
- `npx tsc --noEmit` runs the TypeScript check.
- `npm run build` creates a production build.

## Features

- Responsive TripGo landing page, destination discovery, FAQ and company information.
- Supabase destinations integration with loading, error and empty states; sample inspiration appears if Supabase is not configured or temporarily unavailable.
- URL-driven flight and hotel search, demo result sets, sorting and price filters.
- Supabase passwordless email sign-in links, sign-up and sign-out when configured.
- Authenticated demo booking records with server-side item/price validation and owner-only RLS reads.
- Sitemap, robots rules, metadata and accessible form labels.

## Environment

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: publishable/anon key; safe for browser use under Supabase RLS.
- `NEXT_PUBLIC_SITE_URL`: canonical site origin for metadata and sitemap (use the deployed HTTPS URL in production).

Never put a Supabase service-role key in this app's browser environment. `.env.local` is ignored by Git.

## Deployment

Deploy with the Vercel Next.js preset. Add the environment variables above in the Vercel project settings, run the manual SQL in Supabase, and configure Supabase Auth Site URL and redirect URLs for localhost and the deployed HTTPS domain. Configure a real support address and replace the draft privacy/terms pages before public production use.

## Live travel providers and payments

No live provider integration is active. A production flight/hotel integration needs provider contracts and credentials, server-side search/booking endpoints, inventory and price revalidation, cancellation/refund handling, and provider-specific terms. A real payment integration needs server-created payment intents/orders, secret credentials stored server-side, signed webhook verification, idempotency, reconciliation, and sandbox-to-production rollout. TripGo does not collect card data and does not simulate successful payment.
