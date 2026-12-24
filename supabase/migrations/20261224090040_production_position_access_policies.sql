ALTER TABLE public.production_positions
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.production_position_assignments
ENABLE ROW LEVEL SECURITY;

REVOKE ALL PRIVILEGES ON TABLE
    public.production_positions,
    public.production_position_assignments
FROM PUBLIC, anon, authenticated;

GRANT SELECT ON TABLE
    public.production_positions,
    public.production_position_assignments
TO authenticated;

CREATE POLICY "Members can view their production positions"
ON public.production_positions
FOR SELECT
TO authenticated
USING (
    (SELECT private.is_exco())
    OR private.is_production_member(production_id)
);

CREATE POLICY "Members can view their production position assignments"
ON public.production_position_assignments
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
ON TABLE public.production_positions
TO authenticated;

CREATE POLICY "Exco and managers can create production positions"
ON public.production_positions
FOR INSERT
TO authenticated
WITH CHECK (
    (SELECT private.is_exco())
    OR private.is_production_manager(production_id)
);

GRANT UPDATE (name)
ON TABLE public.production_positions
TO authenticated;

CREATE POLICY "Exco and managers can update production positions"
ON public.production_positions
FOR UPDATE
TO authenticated
USING (
    (SELECT private.is_exco())
    OR private.is_production_manager(production_id)
);

GRANT INSERT (
    production_id,
    position_id,
    member_id
)
ON TABLE public.production_position_assignments
TO authenticated;

CREATE POLICY "Exco and managers can assign production positions"
ON public.production_position_assignments
FOR INSERT
TO authenticated
WITH CHECK (
    (SELECT private.is_exco())
    OR private.is_production_manager(production_id)
);

GRANT DELETE ON TABLE public.production_position_assignments
TO authenticated;

CREATE POLICY "Exco and managers can remove position assignments"
ON public.production_position_assignments
FOR DELETE
TO authenticated
USING (
    (SELECT private.is_exco())
    OR private.is_production_manager(production_id)
);