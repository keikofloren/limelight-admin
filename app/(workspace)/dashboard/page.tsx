import { requireUser } from "@/lib/auth/session";

export default async function DashboardPage() {
    await requireUser();
    return (
        <div className="space-y-4">
            
        </div>
    );
}