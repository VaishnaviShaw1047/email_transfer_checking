import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/transactions(.*)",
  "/accounts(.*)",
  "/categories(.*)",
  "/reports(.*)",
  "/export(.*)",
  "/settings(.*)",
  "/api/gmail(.*)",
  "/api/transactions(.*)",
  "/api/export(.*)"
]);

export default clerkMiddleware(async (auth, req) => {
  if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && isProtectedRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"]
};
