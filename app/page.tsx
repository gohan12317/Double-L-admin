import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--panel)] px-4 text-white">
      <section className="w-full max-w-lg rounded-xl border border-white/10 bg-[#1d1916] p-8 md:p-10">
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo.jpg"
            alt="Double L Builders logo"
            width={48}
            height={48}
            className="h-12 w-12 object-cover"
            preload
          />
          <div>
            <p className="text-lg font-black tracking-[0.16em]">DOUBLE L</p>
            <p className="text-[10px] uppercase tracking-[0.28em] text-stone-400">
              Builders Inc.
            </p>
          </div>
        </div>

        <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--accent-soft)]">
          Website admin
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
          Edit the public website from one place. G Na
        </h1>
        <p className="mt-3 text-sm leading-6 text-stone-400">
          This dashboard is for updating Double L Builders content such as
          projects, services, company details, and contact information.
        </p>

        <Link
          href="/login"
          className="mt-8 inline-flex rounded-md bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
        >
          Sign in to dashboard
        </Link>
      </section>
    </main>
  );
}
