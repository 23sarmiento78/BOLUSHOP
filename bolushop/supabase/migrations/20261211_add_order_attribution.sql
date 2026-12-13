-- Reversible, nullable attribution storage. Apply only to an isolated/test database
-- after review; production/shared preview DB migration is intentionally not automated.
ALTER TABLE public.orders
    ADD COLUMN IF NOT EXISTS attribution jsonb NULL;

-- Rollback (manual): ALTER TABLE public.orders DROP COLUMN IF EXISTS attribution;
