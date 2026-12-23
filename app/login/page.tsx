"use client";

import { createClient } from "@/lib/supabase/client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const images = [
        "/images/login-background-1.jpg",
        "/images/login-background-2.jpg",
        "/images/login-background-3.jpg",
        "/images/login-background-4.jpg",
        "/images/login-background-5.jpg"
    ];

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const [error, setError] = useState("");
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
            const interval = setInterval(() => {
                setCurrentImage((previous) => 
                    (previous + 1) % images.length
                );
            }, 10000);

            return () => clearInterval(interval);
        }, []);

    async function handleSubmit(
        e: React.SubmitEvent<HTMLFormElement>
    ) {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const supabase = createClient();
            const response = await supabase.auth.signInWithPassword({
                email: email,
                password: password
            });
            if (response.error) {
                setError("Invalid email or password");
                return
            }
            router.replace("/dashboard");
            console.log("Authentication successful");
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-dvh w-full grid grid-cols-1 md:grid-cols-[3fr_2fr]">
            <div className="relative hidden md:block bg-brand-brown">
                {images.map((src, index) => (
                    <Image
                        key={src}
                        src={src}
                        alt=""
                        fill
                        sizes="60vw"
                        className={`object-cover transition-opacity duration-2000 ease-in-out motion-reduce:transition-none ${
                            currentImage === index
                                ? "opacity-100"
                                : "opacity-0"
                        }`}
                    />
                ))}
            </div>
            <div className="w-full h-full grid grid-cols-1 md:grid-rows-[2fr_3fr]">
                <section className="bg-brand-brown text-brand-ivory flex flex-col items-center justify-center p-6 md:p-12">
                    <Image
                        src="/images/limelight-logo.png"
                        alt="Limelight Musicals"
                        width={192}
                        height={48}
                        className="mx-auto w-3/4 max-w-82 h-auto"
                    />
                    <h2 className="font-serif text-lg text-background mt-2">
                        Production Management
                    </h2>
                </section>
                <section className="bg-brand-ivory text-foreground p-6 md:p-10">
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-sm mb-2">Email</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="username"
                                required
                                className="w-full bg-background text-foreground border border-zinc-700 rounded-lg px-3 py-2"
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
                                className="w-full bg-background text-foreground border border-zinc-700 rounded-lg px-3 py-2"
                            />
                        </div>
                        { error && (
                            <p role="alert" className="text-red-500 text-sm">
                                {error}
                            </p>
                        )}
                        <button
                            type="submit" 
                            disabled={loading} 
                            className="w-full bg-brand-gold text-brand-brown font-bold py-3 rounded-lg hover:bg-brand-gold/90 hover:text-foreground transition-colors cursor-pointer
                                    disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Signing in..." : "Sign in"}
                        </button>
                    </form>
                </section>
            </div>
        </main>
    );
}