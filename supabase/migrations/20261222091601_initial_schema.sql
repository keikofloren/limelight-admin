CREATE TYPE public.organisation_role AS ENUM (
    'member',
    'exco'
);

CREATE TYPE public.production_access_role AS ENUM (
    'member',
    'manager'
);

CREATE TYPE public.department_role AS ENUM (
    'member',
    'head'
);

CREATE TYPE public.production_status AS ENUM (
    'planning',
    'active',
    'completed',
    'archived'
);

CREATE TABLE public.members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auth_user_id UUID UNIQUE
        REFERENCES auth.users(id) ON DELETE SET NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    organisation_role public.organisation_role
        NOT NULL DEFAULT 'member',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX members_email_unique
    ON public.members (LOWER(email));

CREATE TABLE public.productions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    status public.production_status 
        NOT NULL DEFAULT 'planning',
    start_date DATE,
    end_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (
        start_date is NULL
        OR end_date is NULL
        OR start_date <= end_date
    )
);

CREATE TABLE public.production_positions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    production_id UUID NOT NULL
        REFERENCES public.productions(id),
    name TEXT NOT NULL,
    UNIQUE (production_id, name),
    UNIQUE (production_id, id)
);

CREATE TABLE public.production_members (
    production_id UUID NOT NULL
        REFERENCES public.productions(id),
    member_id UUID NOT NULL
        REFERENCES public.members(id),
    access_role public.production_access_role 
        NOT NULL DEFAULT 'member',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (production_id, member_id)
);

CREATE TABLE public.production_position_assignments (
    production_id UUID NOT NULL
        REFERENCES public.productions(id),
    position_id UUID NOT NULL
        REFERENCES public.production_positions(id),
    member_id UUID NOT NULL
        REFERENCES public.members(id),
    PRIMARY KEY (position_id, member_id),
    FOREIGN KEY (production_id, position_id)
        REFERENCES public.production_positions(production_id, id),
    FOREIGN KEY (production_id, member_id)
        REFERENCES public.production_members(production_id, member_id)
);

CREATE TABLE public.departments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    production_id UUID NOT NULL
        REFERENCES public.productions(id),
    UNIQUE (production_id, name),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (production_id, id)
);

CREATE TABLE public.department_members (
    department_id UUID NOT NULL
        REFERENCES public.departments(id),
    production_id UUID NOT NULL
        REFERENCES public.productions(id),
    member_id UUID NOT NULL
        REFERENCES public.members(id),
    role public.department_role
        NOT NULL DEFAULT 'member',
    PRIMARY KEY (department_id, member_id),
    FOREIGN KEY (production_id, department_id)
        REFERENCES public.departments(production_id, id),
    FOREIGN KEY (production_id, member_id)
        REFERENCES public.production_members(production_id, member_id),
    joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);