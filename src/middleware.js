// src/middleware.js
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // Jika masuk ke area dashboard tapi belum diapprove admin
    if (path.startsWith("/dashboard") && path !== "/dashboard/access-limited") {
      if (!token?.isApproved) {
        return NextResponse.redirect(
          new URL("/dashboard/access-limited", req.url),
        );
      }
    }

    // Proteksi halaman admin
    if (path === "/dashboard/users" && token?.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  },
);

export const config = {
  matcher: ["/dashboard/:path*"],
};
