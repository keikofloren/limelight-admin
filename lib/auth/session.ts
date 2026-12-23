import "server-only";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function requireUser() {
    const supabase = await createClient();
    const result = await supabase.auth.getClaims();

    const claims = result.data?.claims;

    if (result.error || !claims?.sub) {
        redirect("/login");
    }

    return {
        userId: claims.sub
    };
}