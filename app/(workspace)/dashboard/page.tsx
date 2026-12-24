import Link from "next/link";
import { requireMember } from "@/lib/auth/member";

export default async function DashboardPage() {
    const member = await requireMember();
    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold">Welcome, {member.full_name}!</h1>
            <Link href="/dashboard" className="">
                Back to dashboard
            </Link>
        </div>
    );
}