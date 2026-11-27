# Supabase setup

Browsing and sample flight/hotel searches work without Supabase. Email authentication, destination records, and saved demo bookings use the existing Supabase project. The application uses the publishable key and user sessions; it does not need a service-role key.

## Local environment

1. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from **Project Settings → API Keys** (or the API settings page in the dashboard version you use).
2. Keep `.env.local` out of Git. Never paste credentials into chat or expose a service-role key to the browser.
3. No SQL changes are needed for email sign-in. Do not recreate existing tables or policies.

## Configure email sign-in links (default)

1. In Supabase Dashboard, open **Authentication → Sign In / Providers → Email** (some dashboard versions show this under **Authentication → Providers → Email**). Enable Email as a sign-in provider and allow new users to sign up if new TripGo users should be able to create accounts. Keep email confirmation enabled so a new address must prove access to its inbox.
2. The TripGo login page calls `supabase.auth.signInWithOtp({ email, options: { emailRedirectTo } })`. Despite the method name, Supabase uses the Magic Link template's content to choose what email it sends. The default template uses `{{ .ConfirmationURL }}`, which sends a clickable one-time link, not a numeric code. TripGo completes that link at `/auth/callback` and exchanges its PKCE code for the cookie-backed session.
3. Keep the Supabase **Authentication → Email Templates → Magic Link** template using `{{ .ConfirmationURL }}` for this app's current link-based flow. The default subject is `Your sign-in link`; you can customize the subject/body without changing the flow as long as the template retains that confirmation URL. There is no need to edit the template for the default flow.
4. In **Authentication → URL Configuration**, set **Site URL** to exactly `http://localhost:3000`. Add `http://localhost:3000/auth/callback` to **Redirect URLs**. The callback is passed as `emailRedirectTo`; add the deployed `https://your-domain/auth/callback` URL when deploying. The callback exchanges Supabase's PKCE code and only redirects to a same-origin path; external redirect values fall back to `/account`.

## TripGo account registration and recovery

- Registration uses Supabase Email Auth with a password, then requires email confirmation. Keep **Allow new users to sign up** and **Confirm email** enabled. Set the **Confirm signup** email template to use its standard `{{ .ConfirmationURL }}` and keep the callback URL in the allowed Redirect URLs above.
- The sign-in screen supports magic links and password sign-in through Supabase Email Auth. The project’s live provider setting could not be verified from this repository; password sign-in displays a generic failure if unavailable. Supabase Email Auth must allow password sign-in for the password form to work.
- Password recovery also returns through `/auth/callback` and then opens `/reset-password`. Keep the same local and deployed callback URLs allowed. The app uses generic recovery messages so the form does not confirm whether an email is registered.
- Account routes require an authenticated, email-confirmed user. The account pages read the signed-in user's profile through RLS and update only the profile columns granted in the migration.

### Optional profile migration

Review `supabase/migrations/202611270001_profiles.sql` against the live database before applying it manually. This repository contains no profile-table schema, but the connected Supabase database was not inspectable here. Apply only if `public.profiles` does not already exist or after adapting the SQL to its actual shape. The migration adds the profile table, owner-only RLS policies, a trigger to create profiles for new Auth users, and a backfill for existing users. It does not run automatically. Do not run it against production without reviewing the existing table and policies first.

Profile image upload is not enabled because this project has no configured Supabase Storage bucket or upload policy. The profile UI leaves that field unavailable. Saved travellers and recent searches are placeholders and do not display invented records.

### Numeric code option

Supabase can send a numeric code instead, but this is a separate template-driven flow. To switch, edit the Magic Link template to display `{{ .Token }}` rather than relying on `{{ .ConfirmationURL }}`, and change the TripGo form back to collect the code and call `verifyOtp({ email, token, type: "email" })`. Do not expect the current link-oriented UI to accept a number, or expect the default link template to send one. The app currently chooses the default link flow so it matches a fresh Supabase project without template changes.

## Test with Supabase's built-in email provider

The built-in provider is intended for testing. Supabase currently limits it to **2 emails per hour per project**, delivers only to pre-authorized addresses (the project organization's team/member email addresses), and does not guarantee delivery. Arbitrary visitor addresses will not receive mail from this provider. Identify an authorized test address under **Organization Settings → Team** (dashboard labels may vary), and sign in with that exact email. The built-in limit can make two requests consume the entire hourly allowance.

Run `npm run dev`, visit `http://localhost:3000/login`, request a sign-in link for an authorized address, and open it in the same browser that requested it. The same-browser step matters for Supabase's PKCE verifier. Supabase's default link expires after one hour and requests are limited to one per 60 seconds. If the link is expired, already used, opened in another browser, or callback configuration is wrong, return to `/login` and request another. The UI reports that Supabase accepted the request, not that live email delivery was confirmed.

## Public email delivery (optional future setup)

Public delivery to arbitrary addresses requires a custom SMTP provider configured in **Authentication → SMTP Settings** (host, port, credentials, sender name, and verified sender address; the provider may also require domain verification and SPF/DKIM records). A paid service is not required for local development. Provider free tiers, sender/domain requirements, recipient restrictions, quotas, and current pricing change; check the chosen provider's current terms before relying on it. Do not assume a free tier is suitable for public launch.

## Existing destinations and demo bookings

The existing public `destinations` table is expected to contain the fields used by the app. Do not recreate it. Ensure its RLS policy exposes only intended public destination data.

If demo bookings are not already installed, review [the existing migration](./supabase/migrations/202610230001_demo_bookings.sql) and run it manually in **SQL Editor** only after confirming it is appropriate for the project. The app never applies SQL. The migration creates the demo `bookings` table and scoped function; it does not modify authentication or destination tables. Verify the table has RLS enabled and that signed-in users can read only their own records at `/account/bookings`.

The added sample stays `stay-5` through `stay-8` can use the same existing demo-booking table and RLS. To save bookings for those additional stays, review [the optional allow-list update](./supabase/migrations/202610230002_expand_demo_stays.sql) and apply it manually in **SQL Editor**. It only updates the existing `create_demo_booking` function's server-side item/price allow-list and grants; it does not create a table or change policies. Until applied, keep browsing the new properties but demo booking attempts for them will be rejected by the database function. No migration is run automatically by TripGo.

Bus seat choices, train schedules and package itineraries are illustrative client-side demos. They do not create bookings or claim live inventory. The existing authenticated bookings integration remains available for flights and stays.

## Deployment

Set the same public environment variables in Vercel and set `NEXT_PUBLIC_SITE_URL` to the deployed HTTPS origin. Add the origin and required auth redirect paths to Supabase **Authentication → URL Configuration**. Never expose a service-role key in a browser bundle.
