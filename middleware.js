// middleware.js - DISABLE DULU
import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;
  
  console.log(`Middleware: Accessing ${pathname}`);
  
  // TAMPILKAN PESAN TAPI BIARKAN LEWAT
  if (pathname.startsWith('/admin')) {
    console.log('Middleware: Admin route detected');
  }
  
  if (pathname.startsWith('/user')) {
    console.log('Middleware: User route detected');
  }
  
  // SELALU BIARKAN REQUEST LEWAT
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/user/:path*', '/login']
};