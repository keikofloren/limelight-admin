import SignOutButton from "@/components/auth/SignOutButton";

export default function AccessDeniedPage() {
    return (
        <main className="min-h-dvh flex items-center justify-center bg-brand-ivory p-4">
            <div className="w-full max-w-md rounded-2xl border border-brand-beige bg-background p-8 text-center space-y-4 shadow-xl">
                <h1 className="font-serif text-xl font-bold text-brand-espresso">Access Denied</h1>
                <p className="text-sm text-brand-espresso/80">Your account is not associated with an active Limelight Membership.</p>
                <p className="text-sm text-brand-espresso/80">Please contact the Limelight Exco if you believe this is a mistake.</p>
                <SignOutButton className="w-full" />
            </div>
        </main>
    )
}