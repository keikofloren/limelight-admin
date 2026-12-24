ALTER TABLE public.production_members ENABLE ROW LEVEL SECURITY;

REVOKE ALL PRIVILEGES ON TABLE public.production_members
FROM PUBLIC, anon, authenticated;

GRANT SELECT ON TABLE public.production_members
TO authenticated;

CREATE POLICY "Members can view their production rosters"
ON public.production_members
FOR SELECT
TO authenticated
USING (
    (SELECT private.is_exco())
    OR private.is_production_member(production_id)
);