import "server-only";

import { requireUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function requireMember() {
    const { userId } = await requireUser();
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("members")
        .select("id, full_name, organisation_role")
        .eq("auth_user_id", userId)
        .eq("is_active", true)
        .maybeSingle();

    if (error) {
        throw new Error("Unable to retrieve member information");
    }

    if (!data) {
        redirect("/access-denied");
    }

    return data;
}

export async function requireExco() {
    const member = await requireMember();

    if (member.organisation_role !== "exco") {
        redirect("/forbidden");
    }

    return member;
}