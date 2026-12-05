
-- Remove anonymous insert access to appointments; inserts now go through a server function
DROP POLICY IF EXISTS "public create appointment" ON public.appointments;

-- Rate limit tracking table (owned by service role; not exposed to anon/authenticated)
CREATE TABLE IF NOT EXISTS public.booking_rate_limits (
  id BIGSERIAL PRIMARY KEY,
  ip TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS booking_rate_limits_ip_created_at_idx
  ON public.booking_rate_limits (ip, created_at DESC);

GRANT ALL ON public.booking_rate_limits TO service_role;
GRANT USAGE, SELECT ON SEQUENCE public.booking_rate_limits_id_seq TO service_role;

ALTER TABLE public.booking_rate_limits ENABLE ROW LEVEL SECURITY;
-- No policies for anon/authenticated: only service_role (bypasses RLS) can read/write
