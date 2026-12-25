import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth/require-admin";

type Project = {
  id: string | number;
  title: string | null;
  location: string | null;
  category: string | null;
  status: string | null;
};

export default function ProjectsAdminPage() {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-[var(--muted)]">Loading projects…</p>
      }
    >
      <ProjectsTable />
    </Suspense>
  );
}

async function ProjectsTable() {
  const { supabase } = await requireAdmin();

  const { data, error } = await supabase
    .from("projects")
    .select("id, title, location, category, status")
    .order("id", { ascending: true });

  const projects = (data ?? []) as Project[];

  return (
    <div className="mx-auto max-w-5xl">
      <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--accent)]">
        Projects
      </p>
      <h1 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
        Completed builds
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)] md:text-base">
        These records already come from the same database used by the public
        website. Editing tools will be added here next.
      </p>

      {error ? (
        <p className="mt-8 rounded-xl border border-red-200 bg-white p-5 text-sm text-red-700">
          Unable to load projects right now.
        </p>
      ) : projects.length === 0 ? (
        <p className="mt-8 rounded-xl border border-black/10 bg-white p-5 text-sm text-stone-600">
          No projects found in the database yet.
        </p>
      ) : (
        <div className="mt-8 overflow-hidden rounded-xl border border-black/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-black/10 bg-[var(--dirty-white)] text-[11px] uppercase tracking-[0.16em] text-stone-500">
              <tr>
                <th className="px-4 py-3 font-bold">Title</th>
                <th className="px-4 py-3 font-bold">Location</th>
                <th className="hidden px-4 py-3 font-bold md:table-cell">
                  Category
                </th>
                <th className="px-4 py-3 font-bold">Status</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr
                  key={project.id}
                  className="border-b border-black/5 last:border-0"
                >
                  <td className="px-4 py-3 font-semibold">
                    {project.title ?? "Untitled"}
                  </td>
                  <td className="px-4 py-3 text-stone-600">
                    {project.location ?? "—"}
                  </td>
                  <td className="hidden px-4 py-3 text-stone-600 md:table-cell">
                    {project.category ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-stone-600">
                    {project.status ?? "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
