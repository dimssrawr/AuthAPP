import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;
  
  const token = request.cookies.get('auth-token');
  const userRole = request.cookies.get('user-role')?.value;
  
  console.log('[Middleware] Path:', pathname, '| Token:', !!token, '| Role:', userRole);
  
  // 1. Jika sudah login tapi akses /login
  if (pathname === '/login' && token) {
    console.log('[Middleware] Redirect ke dashboard sesuai role');
    const redirectUrl = userRole === 'admin' 
      ? '/admin/dashboard' 
      : '/user/dashboard';
    return NextResponse.redirect(new URL(redirectUrl, request.url));
  }
  
  // 2. Jika akses /admin/* tanpa token
  if (pathname.startsWith('/admin') && !token) {
    console.log('[Middleware] No token for /admin/*, redirect to login');
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('unauthorized', 'true');
    return NextResponse.redirect(loginUrl);
  }
  
  // 3. Jika user biasa akses /admin/*
  if (pathname.startsWith('/admin') && userRole !== 'admin') {
    console.log('[Middleware] User biasa akses admin - FORBIDDEN');
    // Biarkan akses, nanti React yang handle forbidden screen
    return NextResponse.next();
  }
  
  // 4. Jika admin akses /user/*
  if (pathname.startsWith('/user') && userRole === 'admin') {
    console.log('[Middleware] Admin akses user page, redirect ke admin');
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }
  
  // 5. Jika akses /user/* tanpa token
  if (pathname.startsWith('/user') && !token) {
    console.log('[Middleware] No token for /user/*, redirect to login');
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('unauthorized', 'true');
    return NextResponse.redirect(loginUrl);
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/user/:path*',
    '/login'
  ]
};