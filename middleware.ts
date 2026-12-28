
import { NextResponse, type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

export async function middleware(request: NextRequest) {
    // Get hostname (e.g., admin.infiskies.com or admin.localhost:3000)
    const hostname = request.headers.get('host')
    const subdomain = hostname?.split('.')[0] // 'admin', 'www', or 'localhost'

    // 1. Handle Admin Subdomain logic (admin.localhost or admin.infiskies.com)
    // Note: In local dev, 'localhost' might be the hostname. We need to check if it STARTS with admin.

    if (hostname?.startsWith('admin.') || hostname?.startsWith('www.admin.')) {
        // Security Check: Enforce Admin Login
        const isLoginRoute = request.nextUrl.pathname === '/login';
        const isAuthCallback = request.nextUrl.pathname.startsWith('/auth/callback');
        const isStudioRoute = request.nextUrl.pathname.startsWith('/studio');
        const isSentinelApi = request.nextUrl.pathname === '/api/v1/licenses/validate';
        const isGenerateApi = request.nextUrl.pathname === '/api/v1/admin/generate-proposal';
        const hasAdminSession = request.cookies.has('admin_session');
        
        if (!hasAdminSession && !isLoginRoute && !isStudioRoute && !isAuthCallback && !isSentinelApi && !isGenerateApi) {
            const loginUrl = request.nextUrl.clone();
            loginUrl.pathname = '/login';
            return NextResponse.redirect(loginUrl);
        }

        if (request.nextUrl.pathname.startsWith('/studio') || isAuthCallback) {
            return NextResponse.next()
        }

        // Rewrite all other requests to /admin-portal internal folder
        // e.g., admin.com/ -> /admin-portal/
        // e.g., admin.com/users -> /admin-portal/users
        const url = request.nextUrl.clone()
        url.pathname = `/admin-portal${request.nextUrl.pathname}`
        return NextResponse.rewrite(url)
    }

    // 2. Handle Client Subdomain logic (client.localhost or client.infiskies.com)
    if (hostname?.startsWith('client.') || hostname?.startsWith('www.client.')) {
        // Update session (for auth cookies)
        const response = await updateSession(request)

        // If updateSession triggers a redirect (e.g. protection), honor it
        if (response.headers.get('location')) {
            return response
        }

        const url = request.nextUrl.clone()
        // Handle root path -> login
        if (url.pathname === '/') {
            url.pathname = '/portal/login'
        } else {
            // Rewrite other paths to /portal/...
            url.pathname = `/portal${request.nextUrl.pathname}`
        }

        const rewrite = NextResponse.rewrite(url)
        // Transfer cookies from updateSession response to rewrite response
        response.cookies.getAll().forEach((cookie) => {
            rewrite.cookies.set(cookie)
        })

        return rewrite
    }

    // 3. Standard Portal Protection (for non-admin domains)

    try {
        return await updateSession(request)
    } catch (error) {
        console.error('Middleware error in updateSession:', error)
        // In case of error, we can choose to fail open (allow access) or redirect to an error page.
        // For now, let's allow it to proceed but log the error so the site doesn't crash.
        return NextResponse.next()
    }
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
}
