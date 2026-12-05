
CREATE SCHEMA IF NOT EXISTS private;
GRANT USAGE ON SCHEMA private TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION private.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role) $$;

REVOKE ALL ON FUNCTION private.has_role(uuid, public.app_role) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION private.has_role(uuid, public.app_role) TO anon, authenticated, service_role;

DROP POLICY IF EXISTS "admin delete appointments" ON public.appointments;
DROP POLICY IF EXISTS "admin update appointments" ON public.appointments;
DROP POLICY IF EXISTS "public check slot" ON public.appointments;
DROP POLICY IF EXISTS "public create appointment" ON public.appointments;
DROP POLICY IF EXISTS "admin write categories" ON public.categories;
DROP POLICY IF EXISTS "admin write services" ON public.services;
DROP POLICY IF EXISTS "admin write doctors" ON public.doctors;

CREATE POLICY "admin read appointments" ON public.appointments
  FOR SELECT TO authenticated USING (private.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "admin update appointments" ON public.appointments
  FOR UPDATE TO authenticated
  USING (private.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (private.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "admin delete appointments" ON public.appointments
  FOR DELETE TO authenticated USING (private.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "public create appointment" ON public.appointments
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    char_length(btrim(patient_name)) BETWEEN 1 AND 200
    AND char_length(btrim(email)) BETWEEN 3 AND 320
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND char_length(btrim(phone)) BETWEEN 3 AND 50
    AND char_length(btrim(time)) BETWEEN 1 AND 20
    AND date >= CURRENT_DATE
    AND status = 'pending'
  );

CREATE POLICY "admin write categories" ON public.categories
  FOR ALL TO authenticated
  USING (private.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (private.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "admin write services" ON public.services
  FOR ALL TO authenticated
  USING (private.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (private.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "admin write doctors" ON public.doctors
  FOR ALL TO authenticated
  USING (private.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (private.has_role(auth.uid(), 'admin'::public.app_role));

DROP FUNCTION IF EXISTS public.has_role(uuid, public.app_role);

CREATE OR REPLACE FUNCTION public.get_booked_times(_doctor_id uuid, _date date)
RETURNS TABLE(slot_time text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT a.time FROM public.appointments a
  WHERE a.doctor_id = _doctor_id AND a.date = _date AND a.status <> 'cancelled'
$$;

REVOKE ALL ON FUNCTION public.get_booked_times(uuid, date) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_booked_times(uuid, date) TO anon, authenticated, service_role;
