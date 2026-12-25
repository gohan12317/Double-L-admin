import { Suspense } from "react";
import Image from "next/image";
import { login } from "./actions";

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <Suspense fallback={<LoginShell />}>
      <LoginForm searchParams={searchParams} />
    </Suspense>
  );
}

async function LoginForm({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  const messages: Record<string, string> = {
    invalid: "Incorrect email or password.",
    missing: "Please complete all fields.",
    access: "This account does not have admin access.",
  };

  return (
    <LoginShell
      errorMessage={error ? messages[error] : undefined}
    />
  );
}

function LoginShell({ errorMessage }: { errorMessage?: string }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--panel)] px-4 text-white">
      <form
        action={login}
        className="w-full max-w-sm space-y-5 rounded-xl border border-white/10 bg-[#1d1916] p-8"
      >
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo.jpg"
            alt="Double L Builders logo"
            width={44}
            height={44}
            className="h-11 w-11 object-cover"
            preload
          />
          <div>
            <h1 className="text-lg font-black tracking-[0.16em]">DOUBLE L</h1>
            <p className="text-[10px] uppercase tracking-[0.28em] text-stone-400">
              Admin
            </p>
          </div>
        </div>

        <p className="text-sm text-stone-400">
          Sign in to edit Double L Builders website information.
        </p>

        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            required
            className="w-full rounded-md border border-white/10 bg-[#141210] px-3 py-2 outline-none focus:border-[var(--accent)]"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="block text-sm">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="w-full rounded-md border border-white/10 bg-[#141210] px-3 py-2 outline-none focus:border-[var(--accent)]"
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-stone-300">
          <input
            id="remember"
            name="remember"
            type="checkbox"
            value="1"
            className="h-4 w-4 rounded border-white/20 bg-[#141210] accent-[var(--accent)]"
          />
          Remember me
        </label>

        {errorMessage ? (
          <p role="alert" className="text-sm text-red-400">
            {errorMessage}
          </p>
        ) : null}

        <button
          type="submit"
          className="w-full rounded-md bg-[var(--accent)] px-4 py-2 font-semibold text-white hover:bg-[var(--accent-hover)]"
        >
          Sign In
        </button>
      </form>
    </main>
  );
}
