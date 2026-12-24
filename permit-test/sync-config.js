/* Sync across devices. Leave both blank to keep progress on each device only.
   url: the Supabase project URL, e.g. "https://abcd1234.supabase.co"
   key: that project's public ("anon" / "publishable") key. It is meant to be public; never put a secret key here.
   The project needs this table (run once in Supabase's SQL editor):

     create table permit_progress (id text primary key, data jsonb not null, updated_at timestamptz default now());
     alter table permit_progress enable row level security;
     create policy "open read and write" on permit_progress for all to anon using (true) with check (true);
*/
window.PERMIT_SYNC = { url: "", key: "" };
