import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/require-admin";

const sections = [
  {
    href: "/dashboard/homepage",
    label: "Homepage",
    detail: "Hero text, stats, and featured work.",
  },
  {
    href: "/dashboard/projects",
    label: "Projects",
    detail: "Completed builds shown on the public site.",
  },
  {
    href: "/dashboard/properties",
    label: "Properties",
    detail: "Listings for sale or lease.",
  },
  {
    href: "/dashboard/services",
    label: "Services",
    detail: "Design, construction, real estate, and management.",
  },
  {
    href: "/dashboard/about",
    label: "About",
    detail: "Company story, mission, and values.",
  },
  {
    href: "/dashboard/contact",
    label: "Contact",
    detail: "Office details, hours, and inquiry info.",
  },
];

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-[var(--muted)]">Loading website overview…</p>
      }
    >
      <DashboardOverview />
    </Suspense>
  );
}

async function DashboardOverview() {
  const { supabase } = await requireAdmin();

  const { count, error } = await supabase
    .from("projects")
    .select("id", { count: "exact", head: true });

  return (
    <div className="mx-auto max-w-5xl">
      <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--accent)]">
        Double L Builders
      </p>
      <h1 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
        Website dashboard
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)] md:text-base">
        This is the admin home for the public Double L website. Use the sections
        below to manage the information visitors see.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-black/10 bg-white p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">
            Projects in database
          </p>
          <p className="mt-3 text-3xl font-black">
            {error ? "—" : (count ?? 0)}
          </p>
        </div>
        <div className="rounded-xl border border-black/10 bg-white p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">
            Public site pages
          </p>
          <p className="mt-3 text-3xl font-black">6</p>
        </div>
        <div className="rounded-xl border border-black/10 bg-white p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">
            Status
          </p>
          <p className="mt-3 text-lg font-bold text-[var(--accent)]">
            Ready to edit
          </p>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-black">Website sections</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="rounded-xl border border-black/10 bg-white p-5 transition hover:border-[var(--accent)]"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                Edit
              </p>
              <h3 className="mt-2 text-xl font-black">{section.label}</h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {section.detail}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
