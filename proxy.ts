import { auth } from '@/lib/auth/server';

export default auth.middleware({
  loginUrl: '/login',
});

export const config = {
  matcher: ['/dashboard/:path*', '/listings/create/:path*', '/account/:path*'],
};