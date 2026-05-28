import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return (
      <main className="grid min-h-screen place-items-center bg-graphite-50 p-6 text-center">
        <div>
          <h1 className="text-2xl font-semibold">Clerk is not configured</h1>
          <p className="mt-3 text-graphite-600">Add Clerk envs from `env/ENV_SETUP.md` to enable sign in.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="grid min-h-screen place-items-center bg-graphite-50 p-6">
      <SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" fallbackRedirectUrl="/dashboard" />
    </main>
  );
}
