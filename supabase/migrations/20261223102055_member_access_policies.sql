ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;

REVOKE ALL PRIVILEGES ON TABLE public.members
FROM PUBLIC, anon, authenticated;

GRANT SELECT ON TABLE public.members
TO authenticated;

CREATE POLICY "Active members can view their own record"
ON public.members
FOR SELECT
TO authenticated
USING (
    auth_user_id = (SELECT auth.uid())
    AND is_active = TRUE
);