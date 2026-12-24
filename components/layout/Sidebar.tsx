"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";

import Link from "next/link";

export default function Sidebar({
    onNavigate,
}: {
    onNavigate: () => void;
}) {
    const organisationLinks = [
        { label: "Dashboard", href: "/dashboard" },
        { label: "Productions", href: "/productions" },
        { label: "Members", href: "/members" },
        { label: "Rehearsals", href: "/rehearsals" },
        { label: "Attendance", href: "/attendance" }
    ];
    const pathname = usePathname();

    return (
        <aside className="w-full md:w-64 md:min-h-dvh bg-brand-brown text-brand-ivory flex flex-col pt-4">
            <Image
                src="/images/limelight-logo.png"
                alt="Limelight Musicals"
                width={192}
                height={48}
                className="mx-auto w-3/4 max-w-82 h-auto m-5"
            />
            <h2 className="font-serif text-sm text-background text-center mb-8">
                Production Management
            </h2>
            <nav>
                <ul className="list-none space-y-1">
                    {organisationLinks.map((link) => (
                        <li key={link.label}>
                            <Link
                                href={link.href}
                                onClick={onNavigate}
                                className={`block px-3 py-2 rounded-lg transition-colors ${
                                    pathname === link.href
                                        ? "bg-background text-brand-brown font-semibold"
                                        : "text-brand-ivory hover:bg-white/10"
                                }`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}