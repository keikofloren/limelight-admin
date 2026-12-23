"use client";

import { useState } from "react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <main className="min-h-screen flex items-center justify-center bg-zinc-950 text-white p-4">
            <div className="w-full max-w-sm bg-zinc-900 rounded-2xl border border-zinc-800 p-8">
                <div className="mb-4 text-center">
                    <h1 className="text-3xl font-bold tracking-tight">Limelight</h1>
                    <h2 className="text-sm text-zinc-400">Sign in</h2>
                </div>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div>
                        <label htmlFor="email" className="block text-sm mb-2">Email</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="username"
                            required
                            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm mb-2">Password</label>

                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                            required
                            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2"
                        />
                    </div>
                    <button type="submit" className="w-full bg-yellow-400 text-zinc-950 font-semibold py-3 rounded-lg hover:bg-yellow-300 transition-colors cursor-pointer">Sign in</button>
                </form>
            </div>
        </main>
    );
}