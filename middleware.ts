import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ROLES = {
  ADMIN: 1,
  GURU: 2,
  SISWA: 3,
} as const;

const ROUTE_PERMISSIONS = {
  "/dashboard/admin": [ROLES.ADMIN],
  "/dashboard/guru": [ROLES.ADMIN, ROLES.GURU],
  "/dashboard/siswa": [ROLES.ADMIN, ROLES.GURU, ROLES.SISWA],
  "/dashboard": [ROLES.ADMIN, ROLES.GURU, ROLES.SISWA],
} as const;

function decodeJWT(token: string) {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) throw new Error("Invalid JWT format");

    const payload = JSON.parse(Buffer.from(parts[1], "base64").toString());

    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now) {
      throw new Error("Token expired");
    }

    return payload;
  } catch (error) {
    throw new Error(
      `JWT decode failed: ${error instanceof Error ? error.message : "Unknown"}`
    );
  }
}

function isPublicRoute(pathname: string): boolean {
  const publicRoutes = [
    "/login",
    "/register",
    "/forgot-password",
    "/",
    "/about",
    "/contact",
  ];

  return (
    publicRoutes.some(
      (route) => pathname === route || pathname.startsWith(route + "/")
    ) ||
    pathname.includes("/_next/") ||
    pathname.includes("/favicon.ico") ||
    pathname.match(/\.(css|js|png|jpg|jpeg|gif|svg|ico|woff|woff2)$/)
  );
}

function extractUserRole(payload: any): number {
  const role = payload.RoleID || payload.role_id || payload.roleId;

  const roleNumber = parseInt(role, 10);

  if (isNaN(roleNumber) ||roleNumber < 1 || roleNumber > 3) {
    return ROLES.SISWA; // Default fallback
  }

  return roleNumber;
}

function checkRoutePermission(pathname: string, userRole: number): boolean {
  for (const [route, allowedRoles] of Object.entries(ROUTE_PERMISSIONS)) {
    if (pathname === route || pathname.startsWith(route + "/")) {
      return allowedRoles.includes(userRole);
    }
  }

  if (pathname === "/dashboard" || pathname === "/dashboard/") {
    return [ROLES.ADMIN, ROLES.GURU, ROLES.SISWA].includes(userRole);
  }

  if (pathname.startsWith("/dashboard/")) {
    return false;
  }

  return true;
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  if (!pathname.startsWith("/dashboard")) {
    return NextResponse.next();
  }


  try {
    const token = request.cookies.get("accessToken")?.value;

    if (!token) {
      return redirectToLogin(request, pathname);
    }

    const payload = decodeJWT(token);
    const userRole = extractUserRole(payload);


    if (!checkRoutePermission(pathname, userRole)) {
      return redirectToUnauthorized(request);
    }


    const response = NextResponse.next();
    response.headers.set("x-user-role", userRole.toString());
    response.headers.set("x-user-id", payload.UserID?.toString() || "");

    return response;
  } catch (error) {
    console.error(
      "❌ Auth error:",
      error instanceof Error ? error.message : error
    );
    return redirectToLogin(request, pathname);
  }
}

function redirectToLogin(request: NextRequest, pathname: string): NextResponse {
  const loginUrl = new URL("/login", request.url);

  if (pathname !== "/login") {
    loginUrl.searchParams.set("return", pathname);
  }

  return NextResponse.redirect(loginUrl);
}

function redirectToUnauthorized(request: NextRequest): NextResponse {
  const unauthorizedUrl = new URL("/dashboard/unauthorized", request.url);
  return NextResponse.redirect(unauthorizedUrl);
}

export const config = {
  matcher: [
    "/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
