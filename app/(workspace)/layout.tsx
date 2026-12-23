import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import { Toaster } from "sonner";

export default function WorkspaceLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-dvh">
            <Sidebar />
            <div className="flex-1 flex min-w-0 flex-col">
                <Header />
                <main>
                    {children}
                </main>
            </div>
            <Toaster
                position="bottom-right"
                theme="light"
                richColors
                closeButton
            />
        </div>
    )
}