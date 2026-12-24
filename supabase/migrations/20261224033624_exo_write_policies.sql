CREATE POLICY "Exco can register members"
ON public.members
FOR INSERT
TO authenticated
WITH CHECK (
    (SELECT private.is_exco())
    AND auth_user_id IS NULL
);

CREATE POLICY "Exco can update other members"
ON public.members
FOR UPDATE
TO authenticated
USING (
    (SELECT private.is_exco())
    AND auth_user_id IS DISTINCT FROM (SELECT auth.uid())
);