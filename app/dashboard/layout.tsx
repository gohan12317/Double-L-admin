import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth/require-admin";
import { logout } from "./actions";
import Brandmark from "@/components/layout/Brandmark";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";

export const instant = false;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="hidden border-r border-white/10 bg-[var(--panel)] text-white lg:flex lg:min-h-screen lg:flex-col">
        <div className="border-b border-white/10 px-5 py-5">
          <Brandmark />
        </div>

        <Suspense
          fallback={
            <div className="px-3 py-6 text-sm text-stone-400">Loading menu…</div>
          }
        >
          <Sidebar />
        </Suspense>

        <div className="mt-auto border-t border-white/10 p-4">
          <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-stone-500">
            Website editor
          </p>
          <form action={logout}>
            <button
              type="submit"
              className="w-full rounded-md border border-white/15 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-stone-200 hover:bg-white/10"
            >
              Logout
            </button>
          </form>
        </div>
      </aside>

      <div className="flex min-h-screen flex-col">
        <Header />
        <div className="border-b border-white/10 bg-[var(--panel)] lg:hidden">
          <Suspense
            fallback={
              <div className="px-4 py-3 text-sm text-stone-400">
                Loading menu…
              </div>
            }
          >
            <Sidebar />
          </Suspense>
        </div>
        <main className="flex-1 px-5 py-8 md:px-8">{children}</main>
      </div>
    </div>
  );
}
