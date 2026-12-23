import WorkspaceShell from "@/components/layout/WorkspaceShell";
import { Toaster } from "sonner";

export default function WorkspaceLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <WorkspaceShell>
                {children}
            </WorkspaceShell>

            <Toaster
                position="bottom-right"
                theme="light"
                richColors
                closeButton
            />
        </>
    );
}