REVOKE ALL ON public.appointments FROM anon;
REVOKE ALL ON public.booking_rate_limits FROM anon;
REVOKE ALL ON public.booking_rate_limits FROM authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.appointments TO authenticated;
GRANT ALL ON public.appointments TO service_role;
GRANT ALL ON public.booking_rate_limits TO service_role;