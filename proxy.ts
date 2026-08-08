import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const proxy = (request: NextRequest) => {
    console.log("เข้า proxy", request.nextUrl);

    const token = request.cookies.get("token")?.value;
    if (!token) {
        return NextResponse.redirect(new URL("/login", request.url));
    }
    return NextResponse.rewrite(new URL("/", request.url));
}
export const config = {
    matcher: "/about/:path*",
};