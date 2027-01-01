ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public application submissions"
ON public.applications
FOR INSERT
TO anon
WITH CHECK (true);

CREATE POLICY "Allow authenticated admins to view applications"
ON public.applications
FOR SELECT
TO authenticated
USING (true);
