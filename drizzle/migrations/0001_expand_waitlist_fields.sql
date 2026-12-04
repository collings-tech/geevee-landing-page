ALTER TABLE public.early_access_signups
  ADD COLUMN IF NOT EXISTS role text,
  ADD COLUMN IF NOT EXISTS current_crm text,
  ADD COLUMN IF NOT EXISTS agency_size text,
  ADD COLUMN IF NOT EXISTS accepted_terms boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS marketing_consent boolean NOT NULL DEFAULT false;

DROP POLICY IF EXISTS "Anyone can apply for early access" ON public.early_access_signups;

CREATE POLICY "Anyone can apply for early access"
ON public.early_access_signups
FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(TRIM(BOTH FROM name)) >= 1 AND char_length(TRIM(BOTH FROM name)) <= 100
  AND char_length(TRIM(BOTH FROM email)) >= 3 AND char_length(TRIM(BOTH FROM email)) <= 255
  AND (TRIM(BOTH FROM phone) = '' OR (char_length(TRIM(BOTH FROM phone)) >= 6 AND char_length(TRIM(BOTH FROM phone)) <= 30))
  AND char_length(TRIM(BOTH FROM agency_name)) >= 1 AND char_length(TRIM(BOTH FROM agency_name)) <= 150
  AND role IS NOT NULL AND char_length(TRIM(BOTH FROM role)) >= 1 AND char_length(TRIM(BOTH FROM role)) <= 100
  AND (current_crm IS NULL OR char_length(TRIM(BOTH FROM current_crm)) <= 100)
  AND (agency_size IS NULL OR char_length(TRIM(BOTH FROM agency_size)) <= 50)
  AND accepted_terms = true
);