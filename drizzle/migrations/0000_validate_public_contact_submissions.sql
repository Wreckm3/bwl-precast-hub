DROP POLICY IF EXISTS "Anyone can submit contact forms" ON public.contact_submissions;
CREATE POLICY "Anyone can submit valid contact forms"
  ON public.contact_submissions
  FOR INSERT
  TO public
  WITH CHECK (
    char_length(btrim(name)) BETWEEN 1 AND 100
    AND char_length(btrim(email)) BETWEEN 3 AND 255
    AND email ~* '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
    AND (phone IS NULL OR char_length(btrim(phone)) <= 20)
    AND char_length(btrim(message)) BETWEEN 1 AND 1000
    AND is_read = false
  );