import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
    let response = NextResponse.next({ request });
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (!url || !key) {
        throw new Error("Missing Supabase environment variables");
    }

    const supabase = createServerClient(url, key, {
        cookies: {
            getAll() {
                return request.cookies.getAll();
            },
            setAll(cookiesToSet, headers) {
                for (const cookie of cookiesToSet) {
                    request.cookies.set(cookie.name, cookie.value);
                }

                response = NextResponse.next({ request });

                for (const cookie of cookiesToSet) {
                    response.cookies.set(
                        cookie.name,
                        cookie.value,
                        cookie.options
                    );
                }

                for (const [name, value] of Object.entries(headers)) {
                    response.headers.set(name, value);
                }
            }
        }
    });

    const result = await supabase.auth.getClaims();
    const isAuthenticated = !result.error && Boolean(result.data?.claims?.sub);
    const pathname = request.nextUrl.pathname;

    let redirectPath: string | null = null;

    if (!isAuthenticated && pathname !== "/login") {
        redirectPath = "/login";
    } else if (isAuthenticated && pathname === "/login" || pathname === "/") {
        redirectPath = "/dashboard";
    }

    if (redirectPath !== null) {
        const destination = new URL(redirectPath, request.url);
        const redirectResponse = NextResponse.redirect(destination);

        for (const cookie of response.cookies.getAll()) {
            redirectResponse.cookies.set(cookie);
        }

        for (const name of ["cache-control", "expires", "pragma"]) {
            const value = response.headers.get(name);

            if (value !== null) {
                redirectResponse.headers.set(name, value);
            }
        }

        redirectResponse.headers.set("Cache-Control", "private, no-store");

        return redirectResponse;
    }

    return response;
}

export const config = {
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico|images/).*)"
    ]
};