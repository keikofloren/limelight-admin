CREATE FUNCTION private.is_production_manager(p_production_id UUID)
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
            AND pm.access_role = 'manager'
            AND m.is_active = TRUE
            AND pm.is_active = TRUE
    );
$$;

REVOKE ALL ON FUNCTION private.is_production_manager(UUID)
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION private.is_production_manager(UUID)
TO authenticated;

GRANT INSERT (
    name,
    description,
    status,
    start_date,
    end_date
)
ON TABLE public.productions
TO authenticated;

CREATE POLICY "Exco can create productions"
ON public.productions
FOR INSERT
TO authenticated
WITH CHECK (
    (SELECT private.is_exco())
);

GRANT UPDATE (
    name,
    description,
    start_date,
    end_date
)
ON TABLE public.productions
TO authenticated;

CREATE POLICY "Managers can update productions"
ON public.productions
FOR UPDATE
TO authenticated
USING (
    (SELECT private.is_exco())
    OR private.is_production_manager(id)
);