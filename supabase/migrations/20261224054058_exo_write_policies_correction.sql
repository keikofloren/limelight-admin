GRANT INSERT (full_name, email, organisation_role, is_active)
ON public.members TO authenticated;

GRANT UPDATE (full_name, email, organisation_role, is_active)
ON public.members TO authenticated;