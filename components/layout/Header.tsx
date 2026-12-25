import { logout } from "@/app/dashboard/actions";
import Brandmark from "./Brandmark";

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-white/10 bg-[var(--panel)] px-4 py-3 lg:hidden">
      <Brandmark compact />

      <form action={logout}>
        <button
          type="submit"
          className="rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-stone-200 hover:bg-white/10"
        >
          Logout
        </button>
      </form>
    </header>
  );
}
