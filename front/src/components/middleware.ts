import { NextResponse, NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname, origin } = request.nextUrl;
  const token = request.cookies.get("token")?.value;

  if ((pathname === "/dashboard" || pathname === "/cart") && !token) {
    return NextResponse.redirect(`${origin}/login`);
  }

  if ((pathname === "/login" || pathname === "/register") && token) {
    return NextResponse.redirect(`${origin}/`);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard", "/cart", "/login", "/register"],
};
