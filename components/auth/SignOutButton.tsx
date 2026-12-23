"use client"

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function SignOutButton({
    className = "",
}: {
    className?: string;
}) {
    const [signingOut, setSigningOut] = useState(false);
    const router = useRouter();
    async function handleSignOut() {
        setSigningOut(true);
        try {
            const supabase = createClient(); 
            const response = await supabase.auth.signOut({
                scope: "local"
            });
            if (response.error) {
                console.warn("Error signing out:", response.error.message);
            }
            router.replace("/login");
        } catch {
            toast.error("Unable to sign out", {
                description: "Please try again."
            });
        } finally {
            setSigningOut(false);
        }
    }
    
    return (
        <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
             className={`bg-brand-gold text-foreground font-bold py-2 px-4
                    rounded-lg hover:bg-brand-gold/90 transition-colors
                    cursor-pointer disabled:opacity-50
                    disabled:cursor-not-allowed ${className}`}
        >
            {signingOut ? "Signing out..." : "Sign out"}
        </button>
    )
}