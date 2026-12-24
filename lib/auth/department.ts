import "server-only";

import { requireProductionAccess } from "@/lib/auth/production";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function requireDepartmentAccess(
    productionId: string,
    departmentId: string
) {
    const access = await requireProductionAccess(productionId);
    const supabase = await createClient();

    const { data: department, error: departmentError } = await supabase
        .from("departments")
        .select("id, name, production_id")
        .eq("id", departmentId)
        .eq("production_id", productionId)
        .maybeSingle();

    if (departmentError) {
        throw new Error("Unable to retrieve department");
    }

    if (!department) {
        redirect("/forbidden");
    }

    if (access.canManage) {
        return {
            ...access,
            department,
            canManageRoster: true,
            canManageRoles: true
        };
    }

    const { data: membership, error: membershipError } = await supabase
        .from("department_members")
        .select("role")
        .eq("department_id", departmentId)
        .eq("production_id", productionId)
        .eq("member_id", access.member.id)
        .maybeSingle();

    if (membershipError) {
        throw new Error("Unable to retrieve department membership");
    }

    return {
        ...access,
        department,
        canManageRoster: membership?.role === "head",
        canManageRoles: false
    };
}

export async function requireDepartmentManager(
    productionId: string,
    departmentId: string
) {
    const access = await requireDepartmentAccess(
        productionId,
        departmentId
    );

    if (!access.canManageRoster) {
        redirect("/forbidden");
    }

    return access;
}

export async function requireDepartmentRoleManager(
    productionId: string,
    departmentId: string
) {
    const access = await requireDepartmentAccess(
        productionId,
        departmentId
    );

    if (!access.canManageRoles) {
        redirect("/forbidden");
    }

    return access;
}