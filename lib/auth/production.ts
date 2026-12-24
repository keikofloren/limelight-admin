import "server-only";

import { requireMember } from "@/lib/auth/member";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function requireProductionAccess(productionId: string) {
    const member = await requireMember();
    const supabase = await createClient();

    const { data: production, error: productionError } = await supabase
        .from("productions")
        .select("id, name, status")
        .eq("id", productionId)
        .maybeSingle();

    if (productionError) {
        throw new Error("Unable to retrieve production");
    }

    if (!production) {
        redirect("/forbidden");
    }

    if (member.organisation_role === "exco") {
        return {
            member,
            production,
            canManage: true
        };
    }

    const { data: membership, error: membershipError } = await supabase
        .from("production_members")
        .select("access_role")
        .eq("production_id", productionId)
        .eq("member_id", member.id)
        .eq("is_active", true)
        .maybeSingle();

    if (membershipError) {
        throw new Error("Unable to retrieve production membership");
    }

    if (!membership) {
        redirect("/forbidden");
    }

    return {
        member,
        production,
        canManage: membership.access_role === "manager"
    };
}

export async function requireProductionManager(productionId: string) {
    const access = await requireProductionAccess(productionId);

    if (!access.canManage) {
        redirect("/forbidden");
    }

    return access;
}