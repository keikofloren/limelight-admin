CREATE SCHEMA IF NOT EXISTS private;

REVOKE ALL ON SCHEMA private
FROM PUBLIC, anon, authenticated;

GRANT USAGE ON SCHEMA private
TO authenticated;

CREATE FUNCTION private.is_exco()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.members AS m
        WHERE m.auth_user_id = auth.uid()
            AND m.organisation_role = 'exco'
            AND m.is_active = TRUE
    );
$$;

REVOKE ALL ON FUNCTION private.is_exco()
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION private.is_exco()
TO authenticated;

CREATE POLICY "Exco can view all member records"
ON public.members
FOR SELECT TO authenticated
USING ((SELECT private.is_exco()));