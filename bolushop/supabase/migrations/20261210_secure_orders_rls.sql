-- BoluShop: orders are server-owned data. Public access is removed;
-- server code uses the Supabase service role, which bypasses RLS.
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Acceso total órdenes" ON public.orders;
DROP POLICY IF EXISTS "Permitir inserción pública" ON public.orders;
DROP POLICY IF EXISTS "Permitir lectura pública" ON public.orders;

REVOKE ALL ON TABLE public.orders FROM anon, authenticated;
GRANT ALL ON TABLE public.orders TO service_role;
