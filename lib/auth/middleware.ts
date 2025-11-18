import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { auth } from './auth.config';

export async function authMiddleware(req: NextRequest) {
  const session = await auth();

  // Public routes
  const publicRoutes = ['/login', '/register', '/forgot-password'];
  const isPublicRoute = publicRoutes.some((route) => req.nextUrl.pathname.startsWith(route));

  // If not authenticated and trying to access protected route
  if (!session && !isPublicRoute) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // If authenticated and trying to access public route
  if (session && isPublicRoute) {
    return NextResponse.redirect(new URL('/', req.url));
  }

  return NextResponse.next();
}

// Helper function to check user role
export function hasRole(userRole: string, requiredRole: string): boolean {
  const roleHierarchy = ['viewer', 'sales', 'purchaser', 'warehouse_manager', 'admin', 'super_admin'];

  const userRoleIndex = roleHierarchy.indexOf(userRole);
  const requiredRoleIndex = roleHierarchy.indexOf(requiredRole);

  return userRoleIndex >= requiredRoleIndex;
}

// Helper to get session from API route
export async function getServerSession() {
  return await auth();
}
