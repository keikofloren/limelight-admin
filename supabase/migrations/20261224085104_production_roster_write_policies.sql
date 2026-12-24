GRANT INSERT (
    production_id,
    member_id,
    access_role,
    is_active
)
ON TABLE public.production_members
TO authenticated;

CREATE POLICY "Managers can add production members"
ON public.production_members
FOR INSERT
TO authenticated
WITH CHECK (
    (SELECT private.is_exco())
    OR (
        private.is_production_manager(production_id)
        AND access_role = 'member'
    )
);

GRANT UPDATE (
    access_role,
    is_active
)
ON TABLE public.production_members
TO authenticated;

CREATE POLICY "Managers can update production members"
ON public.production_members
FOR UPDATE
TO authenticated
USING (
    (SELECT private.is_exco())
    OR (
        private.is_production_manager(production_id)
        AND access_role = 'member'
    )
);