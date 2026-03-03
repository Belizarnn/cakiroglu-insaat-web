import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/admin/login",
  },
});

export const config = {
  matcher: ["/admin", "/admin/projeler/:path*", "/admin/hizmetler/:path*", "/admin/mesajlar/:path*"],
};
