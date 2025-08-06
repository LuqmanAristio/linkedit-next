import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { decodeJWT } from "./helper/decrypt";

export function middleware(request: NextRequest) {
    const token = request.cookies.get("authToken")?.value;
    const { pathname } = request.nextUrl;

    const isAuthPage = pathname.startsWith("/auth");

    if (!token && !isAuthPage) {
        return NextResponse.redirect(new URL("/auth/login", request.url));
    }

    if (token && isAuthPage) {
        const data = decodeJWT(token || "");
        if (data && data.role === `client`) {
            return NextResponse.redirect(new URL("/dashboard", request.url));
        } else if (data && data.role === `admin`) {
            return NextResponse.redirect(new URL("/admin", request.url));
        } else {
            return NextResponse.redirect(new URL("/auth/login", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/auth/login",
    ],
};