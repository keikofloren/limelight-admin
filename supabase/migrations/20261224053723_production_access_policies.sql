CREATE FUNCTION private.is_production_member(p_production_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.members AS m
        JOIN public.production_members as pm
            ON m.id = pm.member_id
        WHERE m.auth_user_id = auth.uid()
            AND pm.production_id = p_production_id
            AND m.is_active = TRUE
            AND pm.is_active = TRUE
    );
$$;

REVOKE ALL ON FUNCTION private.is_production_member(UUID)
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION private.is_production_member(UUID)
TO authenticated;

ALTER TABLE public.productions ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.productions
FROM PUBLIC, anon, authenticated;

GRANT SELECT ON TABLE public.productions 
TO authenticated;

CREATE POLICY "Members can view their productions"
ON public.productions
FOR SELECT
TO authenticated
USING (
    (SELECT private.is_exco())
    OR private.is_production_member(id)
);
