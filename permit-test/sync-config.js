/* Saving across devices. Leave everything blank to keep progress on each device only.

   GitHub (used when "github" is filled in): progress is one file in a separate, private data repository.
     repo:  "owner/name" of that data repository. Do not use this site's own repository.
     path:  file name to save to.
     token: the text produced by setup.html. It is a GitHub token encrypted with the sign-in code,
            never the token itself. Give the token access to the data repository only (Contents: read and write).

   Supabase (used when url and key are filled in and "github" is not): see the table definition below.
     create table permit_progress (id text primary key, data jsonb not null, updated_at timestamptz default now());
     alter table permit_progress enable row level security;
     create policy "open read and write" on permit_progress for all to anon using (true) with check (true);
*/
window.PERMIT_SYNC = {
  github: { repo: "mxpx333/permit-progress", path: "brianna.json", token: "ffPMeYSCCw8HaTOaKhMp9+AAkmw21R00KzoaLR7Qv2Xo4XjrGsUsTCb8BosofDnl13wSdvF3wnXhi8HvMLjvqIuYnlWrV5UfMghl3WFxsG7d9MBauoovSBTAGy75FUe5NJdNOohV4CaAV2IBcZ2XVzl4TBUoakXMjxA2v5cnR4lpv2aQ5U1/H0A=" },
  url: "", key: ""
};
