import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return (
      <main className="grid min-h-screen place-items-center bg-graphite-50 p-6 text-center">
        <div>
          <h1 className="text-2xl font-semibold">Clerk is not configured</h1>
          <p className="mt-3 text-graphite-600">Add Clerk envs from `env/ENV_SETUP.md` to enable sign up.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="grid min-h-screen place-items-center bg-graphite-50 p-6">
      <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" fallbackRedirectUrl="/dashboard" />
    </main>
  );
}
