CREATE FUNCTION private.get_member_directory()
RETURNS TABLE (
    member_id UUID,
    full_name TEXT,
    organisation_role public.organisation_role
)
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT
        target.id,
        target.full_name,
        target.organisation_role
    FROM public.members AS requester
    CROSS JOIN public.members AS target
    WHERE requester.auth_user_id = auth.uid()
        AND requester.is_active = TRUE
        AND target.is_active = TRUE
        AND (
            requester.id = target.id
            OR requester.organisation_role = 'exco'
            OR EXISTS (
                SELECT 1
                FROM public.production_members AS mine
                JOIN public.production_members AS theirs
                    ON mine.production_id = theirs.production_id
                WHERE mine.member_id = requester.id
                    AND theirs.member_id = target.id
                    AND mine.is_active = TRUE
                    AND theirs.is_active = TRUE
            )
        );
$$;

CREATE FUNCTION public.get_member_directory()
RETURNS TABLE (
    member_id UUID,
    full_name TEXT,
    organisation_role public.organisation_role
)
LANGUAGE SQL
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$
    SELECT
        d.member_id,
        d.full_name,
        d.organisation_role
    FROM private.get_member_directory() as d
$$;

REVOKE ALL ON FUNCTION private.get_member_directory()
FROM PUBLIC, anon, authenticated;

REVOKE ALL ON FUNCTION public.get_member_directory()
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION private.get_member_directory()
TO authenticated;

GRANT EXECUTE ON FUNCTION public.get_member_directory()
TO authenticated;