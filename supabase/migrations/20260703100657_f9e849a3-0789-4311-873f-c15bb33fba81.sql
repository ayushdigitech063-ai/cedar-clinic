REVOKE EXECUTE ON FUNCTION public.get_booked_times(uuid, date) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_booked_times(uuid, date) TO service_role;