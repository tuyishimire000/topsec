import { type NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/utils/supabase/middleware";

export async function middleware(request: NextRequest) {
    const { user, response } = await updateSession(request);

    // Check if the user is authenticated
    const isAuth = !!user;

    // Check path
    const path = request.nextUrl.pathname;
    const isLoginPage = path === '/login';
    const isPublicAsset = path.startsWith('/assets') || path.startsWith('/_next') || path.includes('fav');

    if (isPublicAsset) {
        return response;
    }

    // 1. Unauthenticated User trying to access protected routes -> Redirect to Login
    if (!isAuth && !isLoginPage) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    // 2. Authenticated User trying to access Login -> Redirect to Dashboard
    if (isAuth && isLoginPage) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    return response;
}

export const config = {
    matcher: [
        /*
         * Match all request paths except:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - images, assets, api (if applicable)
         */
        '/((?!_next/static|_next/image|favicon.ico|assets|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
};
