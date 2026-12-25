import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireAdmin() {
  const supabase = await createClient();

  // Verify the authenticated identity
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/login");
  }

  // Verify administrator membership
  const { data: admin, error: adminError } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", data.claims.sub)
    .maybeSingle();

  if (adminError) {
    throw new Error("Unable to verify administrator access.");
  }

  if (!admin) {
    redirect("/login?error=access");
  }

  return {
    supabase,
    userId: data.claims.sub,
  };
}