import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";

export default function DatabaseTest() {
  return (
    <Suspense fallback={<h1>Checking database connection…</h1>}>
      <DatabaseTestResult />
    </Suspense>
  );
}

async function DatabaseTestResult() {
  const supabase = await createClient();

  const { error } = await supabase
    .from("projects")
    .select("id", { head: true });

  if (error) {
    console.error("Supabase test failed:", error);

    return <h1>Database query failed. Check terminal.</h1>;
  }

  return <h1>Supabase connection successful!</h1>;
}
