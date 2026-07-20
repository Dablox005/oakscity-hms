import { withAuth } from "next-auth/middleware";

export default withAuth({
  callbacks: {
    // Simply check if a JWT session token exists without loading backend libraries
    authorized: ({ token }) => !!token,
  },
});

export const config = {
  matcher: ['/users/:path*'],
};