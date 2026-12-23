# NeighborHelp

NeighborHelp helps people in Katy and Cinco Ranch, Texas, discover local volunteer opportunities, plan shifts, and share community listings.

## Publish with GitHub Pages

This is a static site and does not require a build step, Node.js, or npm.

1. Push the site files to the root of a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the default branch and `/(root)`, then save.
4. Wait for GitHub Pages to provide the public HTTPS address. It will usually look like `https://<account>.github.io/<repository>/`.
5. In the authentication settings, set the Site URL to the published address and allow `https://<account>.github.io/<repository>/**` as a redirect URL. Add any custom domain and local development address separately.

The relative asset references work on both a GitHub Pages project site and a custom domain.

## Run locally

For local development, open the project through an HTTP server such as VS Code Live Server. For example, use `http://127.0.0.1:5500/` consistently. Do not open `index.html` as a `file:///` URL; browser authentication requires an HTTP(S) origin.

## Maintainer setup

The live site uses Supabase for the public opportunity list, email sign-in, and community submissions. The browser key in `app.js` is a publishable key; never put a secret or service-role key in browser code.

### Database

The exact table name is `public."Oppurtunities"` (including the existing spelling). The app requires these existing columns:

- `id` with a database-generated default
- `created_at` with a database default such as `now()`
- `title`, `description`, `event_date`, `category`, and `is_approoved`

The app also writes organization, hour, location, age, and website details. Run this in **Supabase → SQL Editor**:

```sql
alter table public."Oppurtunities"
  add column if not exists organization text,
  add column if not exists organization_type text,
  add column if not exists hours numeric,
  add column if not exists commitment text,
  add column if not exists location text,
  add column if not exists zip text,
  add column if not exists age_requirements text,
  add column if not exists details text,
  add column if not exists website text;

alter table public."Oppurtunities"
  alter column event_date drop not null,
  enable row level security;

grant usage on schema public to anon, authenticated;
grant select on table public."Oppurtunities" to anon, authenticated;
revoke insert on table public."Oppurtunities" from anon, public;
grant insert on table public."Oppurtunities" to authenticated;

drop policy if exists "Anyone can read approved opportunities"
  on public."Oppurtunities";
create policy "Anyone can read approved opportunities"
  on public."Oppurtunities"
  for select
  to anon, authenticated
  using (is_approoved = true);

drop policy if exists "Public can submit pending opportunities"
  on public."Oppurtunities";
drop policy if exists "Authenticated users can submit pending opportunities"
  on public."Oppurtunities";
create policy "Authenticated users can submit pending opportunities"
  on public."Oppurtunities"
  for insert
  to authenticated
  with check (is_approoved = false);
```

Check **Database → Policies** for any other `INSERT` policy on this table. Remove policies that allow `anon` or `public` to insert. Authenticated users can submit only rows with `is_approoved = false`. Review submissions before changing the flag to `true` to publish them.

To check the table's columns and defaults, run:

```sql
select column_name, data_type, is_nullable, column_default
from information_schema.columns
where table_schema = 'public'
  and table_name = 'Oppurtunities'
order by ordinal_position;
```

The `id` and `created_at` columns need defaults because the browser insert omits them.

### Email sign-in

1. Enable Email and email OTP/magic links in **Authentication → Sign In / Providers**.
2. In **Authentication → URL Configuration**, set the Site URL to the deployed HTTPS address and add that address plus `/**` to Redirect URLs. Add the local Live Server URL separately for development.
3. Keep the Magic Link email template using `{{ .ConfirmationURL }}`.
4. Configure a custom SMTP provider for reliable delivery. Keep SMTP credentials in the provider settings, never in this app.

### Data and privacy

- Discover reads only rows where `is_approoved = true`. Submissions are inserted with `is_approoved = false` and do not appear publicly until reviewed and published.
- The public site shows friendly error messages; detailed diagnostics are written to the browser console.
- The public client can read approved rows and submit authenticated, unapproved rows only. Pending submissions are not publicly readable.
