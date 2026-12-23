"use client";

import { usePathname } from "next/navigation";
import SignOutButton from "@/components/auth/SignOutButton";

export default function Header({
    menuOpen,
    onMenuToggle,
}: {
    menuOpen: boolean;
    onMenuToggle: () => void;
}) {
    const pathname = usePathname();
    const pageName = pathname.split("/")[1] || "dashboard";
    const title = pageName.charAt(0).toUpperCase() + pageName.slice(1);

    return (
        <header className="h-16 w-full bg-brand-beige text-brand-espresso border-b border-brand-beige px-6 gap-4 flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
                <button
                    type="button"
                    onClick={onMenuToggle}
                    aria-expanded={menuOpen}
                    aria-controls="workspace-navigation"
                    className="font-serif font-bold md:hidden border border-brand-beige rounded-lg px-3 py-2 text-lg"
                >
                    {menuOpen ? "Close" : "Menu"}
                </button>
                <h1 className="font-serif text-lg truncate font-bold">
                    {title}
                </h1>
            </div>
            <div>
                <SignOutButton />
            </div>
        </header>
    );
}