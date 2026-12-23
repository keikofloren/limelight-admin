"use client";

import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function WorkspaceShell({
    children,
}: {
    children: React.ReactNode;
}) {
    const [menuOpen, setMenuOpen] = useState(false);

    function toggleMenu() {
        setMenuOpen((previous) => !previous);
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <div className="grid min-h-dvh grid-cols-1 grid-rows-[auto_auto_1fr] md:grid-cols-[16rem_minmax(0,1fr)] md:grid-rows-[auto_1fr]">

            <div className="row-start-1 md:col-start-2">
                <Header
                    menuOpen={menuOpen}
                    onMenuToggle={toggleMenu}
                />
            </div>

            <div
                id="workspace-navigation"
                className={`row-start-2 grid md:col-start-1 md:row-start-1 md:row-span-2
                    md:grid-rows-[1fr] md:visible md:transition-none
                    transition-[grid-template-rows,visibility] duration-300 ease-in-out
                    motion-reduce:transition-none ${
                        menuOpen
                            ? "grid-rows-[1fr] visible"
                            : "grid-rows-[0fr] invisible"
                    }`}
            >
                <div className="min-h-0 overflow-hidden">
                    <Sidebar onNavigate={closeMenu} />
                </div>
            </div>

            <main className="row-start-3 min-w-0 bg-background p-4 md:col-start-2 md:row-start-2 md:p-6">
                {children}
            </main>

        </div>
    );
}