CREATE FUNCTION private.is_department_head(p_department_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.members AS m
        JOIN public.production_members AS pm
            ON m.id = pm.member_id
        JOIN public.department_members AS dm
            ON pm.member_id = dm.member_id
            AND pm.production_id = dm.production_id
        WHERE m.auth_user_id = auth.uid()
            AND dm.department_id = p_department_id
            AND dm.role = 'head'
            AND m.is_active = TRUE
            AND pm.is_active = TRUE
    );
$$;

REVOKE ALL ON FUNCTION private.is_department_head(UUID)
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION private.is_department_head(UUID)
TO authenticated;

ALTER TABLE public.departments
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.department_members
ENABLE ROW LEVEL SECURITY;

REVOKE ALL PRIVILEGES ON TABLE
    public.departments,
    public.department_members
FROM PUBLIC, anon, authenticated;

GRANT SELECT ON TABLE
    public.departments,
    public.department_members
TO authenticated;

CREATE POLICY "Members can view their production departments"
ON public.departments
FOR SELECT
TO authenticated
USING (
    (SELECT private.is_exco())
    OR private.is_production_member(production_id)
);

CREATE POLICY "Members can view their production department rosters"
ON public.department_members
FOR SELECT
TO authenticated
USING (
    (SELECT private.is_exco())
    OR private.is_production_member(production_id)
);

GRANT INSERT (
    production_id,
    name
)
ON TABLE public.departments
TO authenticated;

CREATE POLICY "Exco and managers can create departments"
ON public.departments
FOR INSERT
TO authenticated
WITH CHECK (
    (SELECT private.is_exco())
    OR private.is_production_manager(production_id)
);

GRANT UPDATE (name)
ON TABLE public.departments
TO authenticated;

CREATE POLICY "Exco and managers can update departments"
ON public.departments
FOR UPDATE
TO authenticated
USING (
    (SELECT private.is_exco())
    OR private.is_production_manager(production_id)
);

GRANT INSERT (
    department_id,
    production_id,
    member_id,
    role
)
ON TABLE public.department_members
TO authenticated;

CREATE POLICY "Exco managers and heads can add department members"
ON public.department_members
FOR INSERT
TO authenticated
WITH CHECK (
    (SELECT private.is_exco())
    OR private.is_production_manager(production_id)
    OR (
        private.is_department_head(department_id)
        AND role = 'member'
    )
);

GRANT UPDATE (role)
ON TABLE public.department_members
TO authenticated;

CREATE POLICY "Exco and managers can update department roles"
ON public.department_members
FOR UPDATE
TO authenticated
USING (
    (SELECT private.is_exco())
    OR private.is_production_manager(production_id)
);

GRANT DELETE ON TABLE public.department_members
TO authenticated;

CREATE POLICY "Exco managers and heads can remove department members"
ON public.department_members
FOR DELETE
TO authenticated
USING (
    (SELECT private.is_exco())
    OR private.is_production_manager(production_id)
    OR (
        private.is_department_head(department_id)
        AND role = 'member'
    )
);