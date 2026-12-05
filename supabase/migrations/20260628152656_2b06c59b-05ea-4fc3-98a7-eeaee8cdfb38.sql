
-- Roles
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users read own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

-- Categories
CREATE TABLE public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.categories TO anon, authenticated;
GRANT ALL ON public.categories TO service_role;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read categories" ON public.categories FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admin write categories" ON public.categories FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- Services
CREATE TABLE public.services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  price numeric(10,2),
  currency text NOT NULL DEFAULT 'KD',
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.services TO anon, authenticated;
GRANT ALL ON public.services TO service_role;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read services" ON public.services FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admin write services" ON public.services FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- Doctors
CREATE TABLE public.doctors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  working_hours jsonb NOT NULL DEFAULT '{}'::jsonb,
  photo_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.doctors TO anon, authenticated;
GRANT ALL ON public.doctors TO service_role;
ALTER TABLE public.doctors ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read doctors" ON public.doctors FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admin write doctors" ON public.doctors FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- Appointments
CREATE TABLE public.appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES public.categories(id),
  service_id uuid NOT NULL REFERENCES public.services(id),
  doctor_id uuid NOT NULL REFERENCES public.doctors(id),
  date date NOT NULL,
  "time" text NOT NULL,
  patient_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (doctor_id, date, "time")
);
GRANT SELECT ON public.appointments TO anon, authenticated;
GRANT INSERT ON public.appointments TO anon, authenticated;
GRANT ALL ON public.appointments TO service_role;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public create appointment" ON public.appointments FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "public check slot" ON public.appointments FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admin update appointments" ON public.appointments FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin delete appointments" ON public.appointments FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));

-- Seed categories
INSERT INTO public.categories (name, sort_order) VALUES
  ('Dentistry', 1),
  ('Dermatology and Cosmetics', 2),
  ('Gynecology Services', 3),
  ('Internal Medicine', 4);

-- Seed services
WITH c AS (SELECT id, name FROM public.categories)
INSERT INTO public.services (category_id, name, price, sort_order)
SELECT (SELECT id FROM c WHERE name='Dentistry'), s.name, s.price, s.ord FROM (VALUES
  ('Braces', 5.00, 1),
  ('General Dentistry', NULL::numeric, 2),
  ('Implants', NULL, 3),
  ('Oral Surgery', NULL, 4),
  ('Root Canal & Crowns', NULL, 5),
  ('Teeth Alignment', NULL, 6),
  ('Veneers and Crowns', NULL, 7)
) AS s(name, price, ord)
UNION ALL
SELECT (SELECT id FROM c WHERE name='Dermatology and Cosmetics'), s.name, NULL, s.ord FROM (VALUES
  ('Aesthetic Dermatology', 1),
  ('Botox', 2),
  ('Fillers', 3),
  ('Mesotherapy', 4),
  ('Peeling', 5),
  ('PRP', 6),
  ('Skin Booster', 7)
) AS s(name, ord)
UNION ALL
SELECT (SELECT id FROM c WHERE name='Gynecology Services'), s.name, NULL, s.ord FROM (VALUES
  ('ECG for Fetus', 1),
  ('Gynecology Consultation', 2),
  ('Intra Uterine Device', 3),
  ('PUT IUD', 4),
  ('Remove IUD', 5),
  ('Sonar', 6)
) AS s(name, ord)
UNION ALL
SELECT (SELECT id FROM c WHERE name='Internal Medicine'), s.name, NULL, s.ord FROM (VALUES
  ('Allergies', 1),('Anxiety', 2),('Arthritis', 3),('Asthma', 4),
  ('Benign Prostatic Hyperplasia', 5),('Chronic Bronchitis', 6),
  ('Congestive Heart Failure', 7),('Coronary Artery Disease', 8),
  ('Depression', 9),('Emphysema', 10),('Erectile Dysfunction', 11),
  ('Gastroesophageal Reflux', 12),('High Blood Pressure', 13),
  ('High Cholesterol', 14),('Infectious Diarrhea', 15),
  ('Joint & Bone Disorders & Injuries', 16),('Pharyngitis', 17),
  ('Sinusitis', 18),('Skin Disorders', 19),('Stomach Ulcers', 20),
  ('Urinary Tract Conditions', 21)
) AS s(name, ord);

-- Seed doctors with working hours (Sat-Thu 9am-9pm, 30-min slots)
WITH wh AS (
  SELECT jsonb_build_object(
    'sat', to_jsonb(ARRAY['09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30']),
    'sun', to_jsonb(ARRAY['09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30']),
    'mon', to_jsonb(ARRAY['09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30']),
    'tue', to_jsonb(ARRAY['09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30']),
    'wed', to_jsonb(ARRAY['09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30']),
    'thu', to_jsonb(ARRAY['09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30']),
    'fri', '[]'::jsonb
  ) AS hours
), cat AS (SELECT id, name FROM public.categories)
INSERT INTO public.doctors (name, category_id, working_hours)
SELECT d.name, (SELECT id FROM cat WHERE name = d.cat), (SELECT hours FROM wh)
FROM (VALUES
  ('Dr. Mona Alkandari', 'Dentistry'),
  ('Dr. Hussein Ayoub', 'Dentistry'),
  ('Dr. Sara Al-Mutawa', 'Dermatology and Cosmetics'),
  ('Dr. Layla Ibrahim', 'Gynecology Services'),
  ('Dr. Omar Khalifa', 'Internal Medicine')
) AS d(name, cat);
