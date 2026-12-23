"use client";

import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useState } from "react";
import { toast } from "sonner";

export default function Header() {
    const pathname = usePathname();
    const pageName = pathname.split("/")[1] || "dashboard";
    const title = pageName.charAt(0).toUpperCase() + pageName.slice(1);
    const router = useRouter();
    const [signingOut, setSigningOut] = useState(false);

    async function handleSignOut() {
        setSigningOut(true);
        try {
            const supabase = createClient(); 
            const response = await supabase.auth.signOut({
                scope: "local"
            });
            router.replace("/login");
            if (response.error) {
                console.error("Error signing out:", response.error.message);
                return;
            }
        } catch {
            toast.error("Unable to sign out", {
                description: "Please try again."
            });
        } finally {
            setSigningOut(false);
        }
    }

    return (
        <header className="h-16 w-full bg-brand-beige text-brand-espresso border-b border-brand-beige px-6 gap-4 flex items-center justify-between">
            <div>
                <h1 className="font-serif text-lg text-brand-espresso font-bold">
                    {title}
                </h1>
            </div>
            <div>
                <button
                    type="button"
                    onClick={handleSignOut}
                    disabled={signingOut}
                    className="bg-brand-gold text-foreground font-bold py-2 px-4 rounded-lg hover:bg-brand-gold/90 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {signingOut ? "Signing out..." : "Sign out"}
                </button>
            </div>
        </header>
    );
}