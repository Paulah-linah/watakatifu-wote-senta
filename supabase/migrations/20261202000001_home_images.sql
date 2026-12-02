-- Home page photos that staff can upload, replace or remove from the staff portal.
-- Shape: { "<slot key>": "<image url>" }. A missing key shows the built-in default photo;
-- an empty string means staff removed the photo. Existing RLS (primary admin updates site_settings) applies.

alter table public.site_settings
  add column if not exists home_images jsonb not null default '{}'::jsonb;
