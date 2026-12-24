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

The post form continues to submit only to the exact existing table `public."Oppurtunities"` (including the existing spelling). Discover reads approved rows from that table and from `public.big_name_opps`; it does not submit to `big_name_opps`.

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

Discover also reads `public.big_name_opps`, which must have `id`, `organization`, `cause`, `what_they_usually_do`, `age_requirements`, `location`, `zip_code`, `website`, and an `approved` boolean. Allow public reads only for approved rows:

```sql
alter table public.big_name_opps enable row level security;
grant select on table public.big_name_opps to anon, authenticated;

drop policy if exists "Anyone can read approved big-name opportunities"
  on public.big_name_opps;
create policy "Anyone can read approved big-name opportunities"
  on public.big_name_opps
  for select
  to anon, authenticated
  using (approved = true);
```

Because Supabase combines permissive policies, check that no other `SELECT` policy on `big_name_opps` allows public or authenticated users to read unapproved rows.

For `public."Oppurtunities"`, check **Database → Policies** for any other `INSERT` policy on that table. Remove policies that allow `anon` or `public` to insert. Authenticated users can submit only rows with `is_approoved = false`. Review submissions before changing the flag to `true` to publish them.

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

- Discover reads rows where `is_approoved = true` from `public."Oppurtunities"` and rows where `approved = true` from `public.big_name_opps`. Submissions are inserted only into `public."Oppurtunities"` with `is_approoved = false` and do not appear publicly until reviewed and published.
- The public site shows friendly error messages; detailed diagnostics are written to the browser console.
- The public client can read approved rows and submit authenticated, unapproved rows only. Pending submissions are not publicly readable.

### AI Volunteer Helper

The helper calls the `volunteer-ai` Edge Function. It checks `ai_search_cache` first (a SHA-256 key of normalized age, location, and request, valid for seven days), then searches the approved rows from both opportunity sources. Tavily is called only when there are no internal matches; Groq formats the recommendations. Groq's active model list is checked when needed, and the successful model ID is cached in the Edge Function instance; retired model IDs are skipped in favor of another chat model. The function uses `https://api.tavily.com/search`, `https://api.groq.com/openai/v1/models`, and `https://api.groq.com/openai/v1/chat/completions`.

The current community table is still spelled `public."Oppurtunities"` and its approval column is `is_approoved`; the function uses these existing names rather than changing the Post form or schema. The `big_name_opps` query uses `approved = true`. The cache migration enables RLS and grants access only to `service_role`; never expose the service-role key, Groq key, or Tavily key in browser code.

From PowerShell at the project root, link the Supabase project, apply the cache migration, set provider secrets, and deploy:

```powershell
npx supabase login
npx supabase link --project-ref vnrzppweralcskcmaxcp
npx supabase db push --linked

$env:GROQ_API_KEY = [System.Net.NetworkCredential]::new("", (Read-Host -Prompt "Groq API key" -AsSecureString)).Password
$env:TAVILY_API_KEY = [System.Net.NetworkCredential]::new("", (Read-Host -Prompt "Tavily API key" -AsSecureString)).Password
npx supabase secrets set "GROQ_API_KEY=$env:GROQ_API_KEY" "TAVILY_API_KEY=$env:TAVILY_API_KEY" --project-ref vnrzppweralcskcmaxcp
Remove-Item Env:GROQ_API_KEY
Remove-Item Env:TAVILY_API_KEY

npx supabase functions deploy volunteer-ai --project-ref vnrzppweralcskcmaxcp
```

Supabase provides `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` inside the Edge Function runtime. The helper is callable by site visitors without signing in (`verify_jwt = false`); provider keys and the service-role key remain server-side only.
