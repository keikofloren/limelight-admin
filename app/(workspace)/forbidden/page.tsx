import { requireMember } from "@/lib/auth/member"
import Link from "next/link";

export default async function ForbiddenPage() {
    await requireMember();
    return (
        <section className="min-h-[60vh] flex items-center justify-center p-4">
            <div className="w-full max-w-lg rounded-2xl border border-brand-beige bg-background p-16 text-center space-y-4 shadow-xl">
                <h1 className="font-serif text-xl font-bold text-brand-espresso">Permission Denied</h1>
                <p className="text-sm text-brand-espresso/80">You do not have permission to access this feature.</p>
                <Link href="/dashboard" 
                    className="inline-block bg-brand-gold text-brand-espresso
                        font-bold py-2 px-4 mt-2 rounded-lg hover:bg-brand-gold/90
                        transition-colors">
                    Back to dashboard
                </Link>
            </div>
        </section>
    )
}