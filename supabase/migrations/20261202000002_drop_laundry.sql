-- The laundry service was removed from the website and staff portal.
-- Dropping the table also removes its row-level-security policies, grants and updated_at trigger.
drop table if exists public.laundry_services cascade;
